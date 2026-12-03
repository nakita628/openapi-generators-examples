import { injectQuery, injectMutation, queryOptions, mutationOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions, CreateMutationOptions } from '@tanstack/angular-query'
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

export function injectMe<
  TData = Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.me.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMeQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getProjectUsernameProjectQueryKey(
  params: Parameters<typeof client.project>[0],
  params2: Parameters<ReturnType<typeof client.project>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.project>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['project', '/project/{username}/{project}', params, params2, keyArgs] as const
}

export function getProjectUsernameProjectQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.project>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.project>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.project>[0],
  params2: Parameters<ReturnType<typeof client.project>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.project>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.project>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectUsernameProjectQueryKey>
  >({
    queryKey: getProjectUsernameProjectQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .project(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectProjectUsernameProject<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.project>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.project>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.project>[0],
  params2: () => Parameters<ReturnType<typeof client.project>>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.project>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectUsernameProjectQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.project>>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getProjectUsernameProjectQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  })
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
  params: Parameters<typeof client.project>[0],
  params2: Parameters<ReturnType<typeof client.project>>[0],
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
      const { data, error } = await client.project(params)(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostProjectUsernameProject<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.project>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.project>[0],
  params2: () => Parameters<ReturnType<typeof client.project>>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostProjectUsernameProjectMutationOptions<TError, TOnMutateResult>(
      params(),
      params2(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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
  params: Parameters<typeof client.project>[0],
  params2: Parameters<ReturnType<typeof client.project>>[0],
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
        .project(params)(params2)
        ['build-cache'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteProjectUsernameProjectBuildCache<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.project>>['build-cache']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.project>[0],
  params2: () => Parameters<ReturnType<typeof client.project>>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteProjectUsernameProjectBuildCacheMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getProjectUsernameProjectCheckoutKeyQueryKey(
  params: Parameters<typeof client.project>[0],
  params2: Parameters<ReturnType<typeof client.project>>[0],
) {
  return ['project', '/project/{username}/{project}/checkout-key', params, params2] as const
}

export function getProjectUsernameProjectCheckoutKeyQueryOptions<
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
  params: Parameters<typeof client.project>[0],
  params2: Parameters<ReturnType<typeof client.project>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.project>>['checkout-key']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.project>>['checkout-key']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectUsernameProjectCheckoutKeyQueryKey>
  >({
    queryKey: getProjectUsernameProjectCheckoutKeyQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .project(params)(params2)
        ['checkout-key'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectProjectUsernameProjectCheckoutKey<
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
  params: () => Parameters<typeof client.project>[0],
  params2: () => Parameters<ReturnType<typeof client.project>>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.project>>['checkout-key']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectUsernameProjectCheckoutKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.project>>['checkout-key']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getProjectUsernameProjectCheckoutKeyQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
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
  params: Parameters<typeof client.project>[0],
  params2: Parameters<ReturnType<typeof client.project>>[0],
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
        .project(params)(params2)
        ['checkout-key'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostProjectUsernameProjectCheckoutKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.project>>['checkout-key']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.project>[0],
  params2: () => Parameters<ReturnType<typeof client.project>>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.project>>['checkout-key']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.project>>['checkout-key']['post']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.project>>['checkout-key']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostProjectUsernameProjectCheckoutKeyMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getProjectUsernameProjectCheckoutKeyFingerprintQueryKey(
  params: Parameters<typeof client.project>[0],
  params2: Parameters<ReturnType<typeof client.project>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.project>>['checkout-key']>[0],
) {
  return [
    'project',
    '/project/{username}/{project}/checkout-key/{fingerprint}',
    params,
    params2,
    params3,
  ] as const
}

export function getProjectUsernameProjectCheckoutKeyFingerprintQueryOptions<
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
  params: Parameters<typeof client.project>[0],
  params2: Parameters<ReturnType<typeof client.project>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.project>>['checkout-key']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.project>>['checkout-key']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.project>>['checkout-key']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectUsernameProjectCheckoutKeyFingerprintQueryKey>
  >({
    queryKey: getProjectUsernameProjectCheckoutKeyFingerprintQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .project(params)(params2)
        ['checkout-key'](params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectProjectUsernameProjectCheckoutKeyFingerprint<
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
  params: () => Parameters<typeof client.project>[0],
  params2: () => Parameters<ReturnType<typeof client.project>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.project>>['checkout-key']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
        ReturnType<typeof getProjectUsernameProjectCheckoutKeyFingerprintQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.project>>['checkout-key']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getProjectUsernameProjectCheckoutKeyFingerprintQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  })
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
  params: Parameters<typeof client.project>[0],
  params2: Parameters<ReturnType<typeof client.project>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.project>>['checkout-key']>[0],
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
        .project(params)(params2)
        ['checkout-key'](params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteProjectUsernameProjectCheckoutKeyFingerprint<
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
  params: () => Parameters<typeof client.project>[0],
  params2: () => Parameters<ReturnType<typeof client.project>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.project>>['checkout-key']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteProjectUsernameProjectCheckoutKeyFingerprintMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getProjectUsernameProjectEnvvarQueryKey(
  params: Parameters<typeof client.project>[0],
  params2: Parameters<ReturnType<typeof client.project>>[0],
) {
  return ['project', '/project/{username}/{project}/envvar', params, params2] as const
}

export function getProjectUsernameProjectEnvvarQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.project>>['envvar']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.project>>['envvar']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.project>[0],
  params2: Parameters<ReturnType<typeof client.project>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.project>>['envvar']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.project>>['envvar']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectUsernameProjectEnvvarQueryKey>
  >({
    queryKey: getProjectUsernameProjectEnvvarQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .project(params)(params2)
        .envvar.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectProjectUsernameProjectEnvvar<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.project>>['envvar']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.project>>['envvar']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.project>[0],
  params2: () => Parameters<ReturnType<typeof client.project>>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.project>>['envvar']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectUsernameProjectEnvvarQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.project>>['envvar']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getProjectUsernameProjectEnvvarQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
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
  params: Parameters<typeof client.project>[0],
  params2: Parameters<ReturnType<typeof client.project>>[0],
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
      const { data, error } = await client.project(params)(params2).envvar.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostProjectUsernameProjectEnvvar<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.project>>['envvar']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.project>[0],
  params2: () => Parameters<ReturnType<typeof client.project>>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostProjectUsernameProjectEnvvarMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getProjectUsernameProjectEnvvarNameQueryKey(
  params: Parameters<typeof client.project>[0],
  params2: Parameters<ReturnType<typeof client.project>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.project>>['envvar']>[0],
) {
  return [
    'project',
    '/project/{username}/{project}/envvar/{name}',
    params,
    params2,
    params3,
  ] as const
}

export function getProjectUsernameProjectEnvvarNameQueryOptions<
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
  params: Parameters<typeof client.project>[0],
  params2: Parameters<ReturnType<typeof client.project>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.project>>['envvar']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.project>>['envvar']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.project>>['envvar']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectUsernameProjectEnvvarNameQueryKey>
  >({
    queryKey: getProjectUsernameProjectEnvvarNameQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .project(params)(params2)
        .envvar(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectProjectUsernameProjectEnvvarName<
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
  params: () => Parameters<typeof client.project>[0],
  params2: () => Parameters<ReturnType<typeof client.project>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.project>>['envvar']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.project>>['envvar']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectUsernameProjectEnvvarNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.project>>['envvar']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getProjectUsernameProjectEnvvarNameQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  })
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
  params: Parameters<typeof client.project>[0],
  params2: Parameters<ReturnType<typeof client.project>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.project>>['envvar']>[0],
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
        .project(params)(params2)
        .envvar(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteProjectUsernameProjectEnvvarName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.project>>['envvar']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.project>[0],
  params2: () => Parameters<ReturnType<typeof client.project>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.project>>['envvar']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteProjectUsernameProjectEnvvarNameMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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
  params: Parameters<typeof client.project>[0],
  params2: Parameters<ReturnType<typeof client.project>>[0],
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
      const { data, error } = await client.project(params)(params2)['ssh-key'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostProjectUsernameProjectSshKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.project>>['ssh-key']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.project>[0],
  params2: () => Parameters<ReturnType<typeof client.project>>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostProjectUsernameProjectSshKeyMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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
  params: Parameters<typeof client.project>[0],
  params2: Parameters<ReturnType<typeof client.project>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.project>>['tree']>[0],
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
        .project(params)(params2)
        .tree(params3)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostProjectUsernameProjectTreeBranch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.project>>['tree']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.project>[0],
  params2: () => Parameters<ReturnType<typeof client.project>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.project>>['tree']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostProjectUsernameProjectTreeBranchMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getProjectUsernameProjectBuildNumQueryKey(
  params: Parameters<typeof client.project>[0],
  params2: Parameters<ReturnType<typeof client.project>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.project>>>[0],
) {
  return ['project', '/project/{username}/{project}/{build_num}', params, params2, params3] as const
}

export function getProjectUsernameProjectBuildNumQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.project>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.project>>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.project>[0],
  params2: Parameters<ReturnType<typeof client.project>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.project>>>[0],
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.project>>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.project>>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectUsernameProjectBuildNumQueryKey>
  >({
    queryKey: getProjectUsernameProjectBuildNumQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .project(params)(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectProjectUsernameProjectBuildNum<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.project>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.project>>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.project>[0],
  params2: () => Parameters<ReturnType<typeof client.project>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.project>>>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.project>>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectUsernameProjectBuildNumQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.project>>>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getProjectUsernameProjectBuildNumQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getProjectUsernameProjectBuildNumArtifactsQueryKey(
  params: Parameters<typeof client.project>[0],
  params2: Parameters<ReturnType<typeof client.project>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.project>>>[0],
) {
  return [
    'project',
    '/project/{username}/{project}/{build_num}/artifacts',
    params,
    params2,
    params3,
  ] as const
}

export function getProjectUsernameProjectBuildNumArtifactsQueryOptions<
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
  params: Parameters<typeof client.project>[0],
  params2: Parameters<ReturnType<typeof client.project>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.project>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.project>>>['artifacts']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.project>>>['artifacts']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectUsernameProjectBuildNumArtifactsQueryKey>
  >({
    queryKey: getProjectUsernameProjectBuildNumArtifactsQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .project(params)(params2)(params3)
        .artifacts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectProjectUsernameProjectBuildNumArtifacts<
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
  params: () => Parameters<typeof client.project>[0],
  params2: () => Parameters<ReturnType<typeof client.project>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.project>>>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
        ReturnType<typeof getProjectUsernameProjectBuildNumArtifactsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.project>>>['artifacts']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getProjectUsernameProjectBuildNumArtifactsQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  })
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
  params: Parameters<typeof client.project>[0],
  params2: Parameters<ReturnType<typeof client.project>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.project>>>[0],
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
        .project(params)(params2)(params3)
        .cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostProjectUsernameProjectBuildNumCancel<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.project>>>['cancel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.project>[0],
  params2: () => Parameters<ReturnType<typeof client.project>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.project>>>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostProjectUsernameProjectBuildNumCancelMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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
  params: Parameters<typeof client.project>[0],
  params2: Parameters<ReturnType<typeof client.project>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.project>>>[0],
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
        .project(params)(params2)(params3)
        .retry.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostProjectUsernameProjectBuildNumRetry<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.project>>>['retry']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.project>[0],
  params2: () => Parameters<ReturnType<typeof client.project>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.project>>>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostProjectUsernameProjectBuildNumRetryMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getProjectUsernameProjectBuildNumTestsQueryKey(
  params: Parameters<typeof client.project>[0],
  params2: Parameters<ReturnType<typeof client.project>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.project>>>[0],
) {
  return [
    'project',
    '/project/{username}/{project}/{build_num}/tests',
    params,
    params2,
    params3,
  ] as const
}

export function getProjectUsernameProjectBuildNumTestsQueryOptions<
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
  params: Parameters<typeof client.project>[0],
  params2: Parameters<ReturnType<typeof client.project>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.project>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.project>>>['tests']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.project>>>['tests']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectUsernameProjectBuildNumTestsQueryKey>
  >({
    queryKey: getProjectUsernameProjectBuildNumTestsQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .project(params)(params2)(params3)
        .tests.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectProjectUsernameProjectBuildNumTests<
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
  params: () => Parameters<typeof client.project>[0],
  params2: () => Parameters<ReturnType<typeof client.project>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.project>>>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.project>>>['tests']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectUsernameProjectBuildNumTestsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.project>>>['tests']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getProjectUsernameProjectBuildNumTestsQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getProjectsQueryKey() {
  return ['projects', '/projects'] as const
}

export function getProjectsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.projects.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.projects.get>>['error'], null>,
>(options?: Parameters<typeof client.projects.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.projects.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsQueryKey>
  >({
    queryKey: getProjectsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.projects.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectProjects<
  TData = Extract<Awaited<ReturnType<typeof client.projects.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.projects.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.projects.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.projects.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getProjectsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getRecentBuildsQueryKey(
  options?: Parameters<(typeof client)['recent-builds']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['recent-builds', '/recent-builds', keyArgs] as const
}

export function getRecentBuildsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['recent-builds']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['recent-builds']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['recent-builds']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['recent-builds']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRecentBuildsQueryKey>
  >({
    queryKey: getRecentBuildsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['recent-builds'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectRecentBuilds<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['recent-builds']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['recent-builds']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['recent-builds']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRecentBuildsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['recent-builds']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRecentBuildsQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostUserHerokuKey<
  TError = Exclude<Awaited<ReturnType<(typeof client.user)['heroku-key']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUserHerokuKeyMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}
