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

export function getMeKey() {
  return ['me'] as const
}

export function getProjectKey() {
  return ['project'] as const
}

export function getProjectsKey() {
  return ['projects'] as const
}

export function getRecentBuildsKey() {
  return ['recent-builds'] as const
}

export function getUserKey() {
  return ['user'] as const
}

export function getMeQueryKey() {
  return ['me', '/me'] as const
}

export function getMeQueryOptions(options?: Parameters<typeof client.me.get>[0]) {
  return {
    queryKey: getMeQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.me.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMe<
  TData = Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
          ReturnType<typeof getMeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMeQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.me.get({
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

export function getProjectUsernameProjectQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.project>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.project>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.project>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'project',
    '/project/{username}/{project}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getProjectUsernameProjectQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.project>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.project>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.project>>['get']>[0],
) {
  return {
    queryKey: computed(() => getProjectUsernameProjectQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .project(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useProjectUsernameProject<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.project>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.project>>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.project>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.project>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.project>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.project>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectUsernameProjectQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.project>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getProjectUsernameProjectQueryKey(params, params2, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .project(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostProjectUsernameProjectMutationKey() {
  return ['project', '/project/{username}/{project}', 'POST'] as const
}

export function getPostProjectUsernameProjectMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.project>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.project>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.project>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.project>>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.project>>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.project>>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectUsernameProjectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .project(toValue(params))(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectUsernameProject<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.project>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.project>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.project>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.project>>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.project>>['post']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.project>>['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProjectUsernameProjectMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteProjectUsernameProjectBuildCacheMutationKey() {
  return ['project', '/project/{username}/{project}/build-cache', 'DELETE'] as const
}

export function getDeleteProjectUsernameProjectBuildCacheMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.project>>['build-cache']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.project>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.project>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.project>>['build-cache']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.project>>['build-cache']['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.project>>['build-cache']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteProjectUsernameProjectBuildCacheMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .project(toValue(params))(toValue(params2))
        ['build-cache'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteProjectUsernameProjectBuildCache<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.project>>['build-cache']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.project>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.project>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.project>>['build-cache']['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.project>>['build-cache']['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.project>>['build-cache']['delete']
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
  const mutationDefaults = getDeleteProjectUsernameProjectBuildCacheMutationOptions<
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

export function getProjectUsernameProjectCheckoutKeyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.project>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.project>>[0]>,
) {
  return [
    'project',
    '/project/{username}/{project}/checkout-key',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getProjectUsernameProjectCheckoutKeyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.project>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.project>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.project>>['checkout-key']['get']>[0],
) {
  return {
    queryKey: computed(() => getProjectUsernameProjectCheckoutKeyQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .project(toValue(params))(toValue(params2))
        ['checkout-key'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useProjectUsernameProjectCheckoutKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.project>>['checkout-key']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.project>>['checkout-key']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.project>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.project>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.project>>['checkout-key']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.project>>['checkout-key']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectUsernameProjectCheckoutKeyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.project>>['checkout-key']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getProjectUsernameProjectCheckoutKeyQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .project(toValue(params))(toValue(params2))
          ['checkout-key'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostProjectUsernameProjectCheckoutKeyMutationKey() {
  return ['project', '/project/{username}/{project}/checkout-key', 'POST'] as const
}

export function getPostProjectUsernameProjectCheckoutKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.project>>['checkout-key']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.project>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.project>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.project>>['checkout-key']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.project>>['checkout-key']['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.project>>['checkout-key']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectUsernameProjectCheckoutKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .project(toValue(params))(toValue(params2))
        ['checkout-key'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectUsernameProjectCheckoutKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.project>>['checkout-key']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.project>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.project>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.project>>['checkout-key']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.project>>['checkout-key']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.project>>['checkout-key']['post']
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
  const mutationDefaults = getPostProjectUsernameProjectCheckoutKeyMutationOptions<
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

export function getProjectUsernameProjectCheckoutKeyFingerprintQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.project>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.project>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.project>>['checkout-key']>[0]
  >,
) {
  return [
    'project',
    '/project/{username}/{project}/checkout-key/{fingerprint}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getProjectUsernameProjectCheckoutKeyFingerprintQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.project>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.project>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.project>>['checkout-key']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.project>>['checkout-key']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getProjectUsernameProjectCheckoutKeyFingerprintQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .project(toValue(params))(toValue(params2))
        ['checkout-key'](toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useProjectUsernameProjectCheckoutKeyFingerprint<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.project>>['checkout-key']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.project>>['checkout-key']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.project>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.project>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.project>>['checkout-key']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.project>>['checkout-key']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.project>>['checkout-key']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectUsernameProjectCheckoutKeyFingerprintQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.project>>['checkout-key']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getProjectUsernameProjectCheckoutKeyFingerprintQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .project(toValue(params))(toValue(params2))
          ['checkout-key'](toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteProjectUsernameProjectCheckoutKeyFingerprintMutationKey() {
  return ['project', '/project/{username}/{project}/checkout-key/{fingerprint}', 'DELETE'] as const
}

export function getDeleteProjectUsernameProjectCheckoutKeyFingerprintMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.project>>['checkout-key']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.project>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.project>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.project>>['checkout-key']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.project>>['checkout-key']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.project>>['checkout-key']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.project>>['checkout-key']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteProjectUsernameProjectCheckoutKeyFingerprintMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .project(toValue(params))(toValue(params2))
        ['checkout-key'](toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteProjectUsernameProjectCheckoutKeyFingerprint<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.project>>['checkout-key']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.project>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.project>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.project>>['checkout-key']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.project>>['checkout-key']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.project>>['checkout-key']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.project>>['checkout-key']>['delete']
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
  const mutationDefaults = getDeleteProjectUsernameProjectCheckoutKeyFingerprintMutationOptions<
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

export function getProjectUsernameProjectEnvvarQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.project>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.project>>[0]>,
) {
  return [
    'project',
    '/project/{username}/{project}/envvar',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getProjectUsernameProjectEnvvarQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.project>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.project>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.project>>['envvar']['get']>[0],
) {
  return {
    queryKey: computed(() => getProjectUsernameProjectEnvvarQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .project(toValue(params))(toValue(params2))
        .envvar.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useProjectUsernameProjectEnvvar<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.project>>['envvar']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.project>>['envvar']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.project>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.project>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.project>>['envvar']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.project>>['envvar']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectUsernameProjectEnvvarQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.project>>['envvar']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getProjectUsernameProjectEnvvarQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .project(toValue(params))(toValue(params2))
          .envvar.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostProjectUsernameProjectEnvvarMutationKey() {
  return ['project', '/project/{username}/{project}/envvar', 'POST'] as const
}

export function getPostProjectUsernameProjectEnvvarMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.project>>['envvar']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.project>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.project>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.project>>['envvar']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.project>>['envvar']['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.project>>['envvar']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectUsernameProjectEnvvarMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .project(toValue(params))(toValue(params2))
        .envvar.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectUsernameProjectEnvvar<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.project>>['envvar']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.project>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.project>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.project>>['envvar']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.project>>['envvar']['post']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.project>>['envvar']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProjectUsernameProjectEnvvarMutationOptions<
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

export function getProjectUsernameProjectEnvvarNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.project>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.project>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.project>>['envvar']>[0]>,
) {
  return [
    'project',
    '/project/{username}/{project}/envvar/{name}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getProjectUsernameProjectEnvvarNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.project>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.project>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.project>>['envvar']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.project>>['envvar']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getProjectUsernameProjectEnvvarNameQueryKey(params, params2, params3)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .project(toValue(params))(toValue(params2))
        .envvar(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useProjectUsernameProjectEnvvarName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.project>>['envvar']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.project>>['envvar']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.project>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.project>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.project>>['envvar']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.project>>['envvar']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.project>>['envvar']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectUsernameProjectEnvvarNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.project>>['envvar']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getProjectUsernameProjectEnvvarNameQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .project(toValue(params))(toValue(params2))
          .envvar(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteProjectUsernameProjectEnvvarNameMutationKey() {
  return ['project', '/project/{username}/{project}/envvar/{name}', 'DELETE'] as const
}

export function getDeleteProjectUsernameProjectEnvvarNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.project>>['envvar']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.project>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.project>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.project>>['envvar']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.project>>['envvar']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.project>>['envvar']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.project>>['envvar']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteProjectUsernameProjectEnvvarNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .project(toValue(params))(toValue(params2))
        .envvar(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteProjectUsernameProjectEnvvarName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.project>>['envvar']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.project>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.project>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.project>>['envvar']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.project>>['envvar']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.project>>['envvar']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.project>>['envvar']>['delete']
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
  const mutationDefaults = getDeleteProjectUsernameProjectEnvvarNameMutationOptions<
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

export function getPostProjectUsernameProjectSshKeyMutationKey() {
  return ['project', '/project/{username}/{project}/ssh-key', 'POST'] as const
}

export function getPostProjectUsernameProjectSshKeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.project>>['ssh-key']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.project>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.project>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.project>>['ssh-key']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.project>>['ssh-key']['post']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client.project>>['ssh-key']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectUsernameProjectSshKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .project(toValue(params))(toValue(params2))
        ['ssh-key'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectUsernameProjectSshKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.project>>['ssh-key']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.project>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.project>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.project>>['ssh-key']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.project>>['ssh-key']['post']>[0]
            options: Parameters<ReturnType<ReturnType<typeof client.project>>['ssh-key']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProjectUsernameProjectSshKeyMutationOptions<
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

export function getPostProjectUsernameProjectTreeBranchMutationKey() {
  return ['project', '/project/{username}/{project}/tree/{branch}', 'POST'] as const
}

export function getPostProjectUsernameProjectTreeBranchMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.project>>['tree']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.project>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.project>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.project>>['tree']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.project>>['tree']>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<ReturnType<typeof client.project>>['tree']>['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.project>>['tree']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectUsernameProjectTreeBranchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .project(toValue(params))(toValue(params2))
        .tree(toValue(params3))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectUsernameProjectTreeBranch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.project>>['tree']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.project>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.project>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.project>>['tree']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.project>>['tree']>['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.project>>['tree']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.project>>['tree']>['post']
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
  const mutationDefaults = getPostProjectUsernameProjectTreeBranchMutationOptions<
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

export function getProjectUsernameProjectBuildNumQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.project>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.project>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.project>>>[0]>,
) {
  return [
    'project',
    '/project/{username}/{project}/{build_num}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getProjectUsernameProjectBuildNumQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.project>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.project>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.project>>>[0]>,
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.project>>>['get']>[0],
) {
  return {
    queryKey: computed(() => getProjectUsernameProjectBuildNumQueryKey(params, params2, params3)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .project(toValue(params))(toValue(params2))(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useProjectUsernameProjectBuildNum<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.project>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.project>>>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.project>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.project>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.project>>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.project>>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.project>>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectUsernameProjectBuildNumQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.project>>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getProjectUsernameProjectBuildNumQueryKey(params, params2, params3)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .project(toValue(params))(toValue(params2))(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getProjectUsernameProjectBuildNumArtifactsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.project>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.project>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.project>>>[0]>,
) {
  return [
    'project',
    '/project/{username}/{project}/{build_num}/artifacts',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getProjectUsernameProjectBuildNumArtifactsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.project>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.project>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.project>>>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.project>>>['artifacts']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getProjectUsernameProjectBuildNumArtifactsQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .project(toValue(params))(toValue(params2))(toValue(params3))
        .artifacts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useProjectUsernameProjectBuildNumArtifacts<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.project>>>['artifacts']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.project>>>['artifacts']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.project>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.project>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.project>>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.project>>>['artifacts']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.project>>>['artifacts']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectUsernameProjectBuildNumArtifactsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.project>>>['artifacts']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getProjectUsernameProjectBuildNumArtifactsQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .project(toValue(params))(toValue(params2))(toValue(params3))
          .artifacts.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostProjectUsernameProjectBuildNumCancelMutationKey() {
  return ['project', '/project/{username}/{project}/{build_num}/cancel', 'POST'] as const
}

export function getPostProjectUsernameProjectBuildNumCancelMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.project>>>['cancel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.project>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.project>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.project>>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.project>>>['cancel']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.project>>>['cancel']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.project>>>['cancel']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectUsernameProjectBuildNumCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .project(toValue(params))(toValue(params2))(toValue(params3))
        .cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectUsernameProjectBuildNumCancel<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.project>>>['cancel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.project>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.project>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.project>>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.project>>>['cancel']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.project>>>['cancel']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.project>>>['cancel']['post']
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
  const mutationDefaults = getPostProjectUsernameProjectBuildNumCancelMutationOptions<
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

export function getPostProjectUsernameProjectBuildNumRetryMutationKey() {
  return ['project', '/project/{username}/{project}/{build_num}/retry', 'POST'] as const
}

export function getPostProjectUsernameProjectBuildNumRetryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.project>>>['retry']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.project>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.project>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.project>>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.project>>>['retry']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.project>>>['retry']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.project>>>['retry']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectUsernameProjectBuildNumRetryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .project(toValue(params))(toValue(params2))(toValue(params3))
        .retry.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectUsernameProjectBuildNumRetry<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.project>>>['retry']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.project>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.project>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.project>>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.project>>>['retry']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.project>>>['retry']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.project>>>['retry']['post']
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
  const mutationDefaults = getPostProjectUsernameProjectBuildNumRetryMutationOptions<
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

export function getProjectUsernameProjectBuildNumTestsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.project>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.project>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.project>>>[0]>,
) {
  return [
    'project',
    '/project/{username}/{project}/{build_num}/tests',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getProjectUsernameProjectBuildNumTestsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.project>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.project>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.project>>>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.project>>>['tests']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getProjectUsernameProjectBuildNumTestsQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .project(toValue(params))(toValue(params2))(toValue(params3))
        .tests.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useProjectUsernameProjectBuildNumTests<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.project>>>['tests']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.project>>>['tests']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.project>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.project>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.project>>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.project>>>['tests']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.project>>>['tests']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectUsernameProjectBuildNumTestsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.project>>>['tests']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getProjectUsernameProjectBuildNumTestsQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .project(toValue(params))(toValue(params2))(toValue(params3))
          .tests.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getProjectsQueryKey() {
  return ['projects', '/projects'] as const
}

export function getProjectsQueryOptions(options?: Parameters<typeof client.projects.get>[0]) {
  return {
    queryKey: getProjectsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.projects.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useProjects<
  TData = Extract<Awaited<ReturnType<typeof client.projects.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.projects.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.projects.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.projects.get>>, { error: null }>['data'],
          ReturnType<typeof getProjectsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.projects.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getProjectsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.projects.get({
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

export function getRecentBuildsQueryKey(
  options?: Parameters<(typeof client)['recent-builds']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recent-builds', '/recent-builds', keyArgs] as const
}

export function getRecentBuildsQueryOptions(
  options?: Parameters<(typeof client)['recent-builds']['get']>[0],
) {
  return {
    queryKey: getRecentBuildsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['recent-builds'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRecentBuilds<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['recent-builds']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['recent-builds']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['recent-builds']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['recent-builds']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRecentBuildsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['recent-builds']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRecentBuildsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['recent-builds'].get({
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

export function getPostUserHerokuKeyMutationKey() {
  return ['user', '/user/heroku-key', 'POST'] as const
}

export function getPostUserHerokuKeyMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.user)['heroku-key']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.user)['heroku-key']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.user)['heroku-key']['post']>[0]
      options?: Parameters<(typeof client.user)['heroku-key']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserHerokuKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user['heroku-key'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserHerokuKey<
  TError = Exclude<Awaited<ReturnType<(typeof client.user)['heroku-key']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.user)['heroku-key']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<(typeof client.user)['heroku-key']['post']>[0]
            options?: Parameters<(typeof client.user)['heroku-key']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUserHerokuKeyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
