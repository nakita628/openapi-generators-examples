import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getEnvironmentKey() {
  return ['environment'] as const
}

export function getTagsKey() {
  return ['tags'] as const
}

export function getEnvironmentQueryKey(options?: Parameters<typeof client.environment.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['environment', '/environment', keyArgs] as const
}

export function getEnvironmentQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.environment.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.environment.get>>['error'], null>,
>(options?: Parameters<typeof client.environment.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.environment.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEnvironmentQueryKey>
  >({
    queryKey: getEnvironmentQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.environment.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createEnvironment<
  TData = Extract<Awaited<ReturnType<typeof client.environment.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.environment.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.environment.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getEnvironmentQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.environment.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getEnvironmentQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostEnvironmentMutationKey() {
  return ['environment', '/environment', 'POST'] as const
}

export function getPostEnvironmentMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.environment.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.environment.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.environment.post>[0]
      options?: Parameters<typeof client.environment.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEnvironmentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.environment.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostEnvironment<
  TError = Exclude<Awaited<ReturnType<typeof client.environment.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.environment.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.environment.post>[0]
            options?: Parameters<typeof client.environment.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostEnvironmentMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getEnvironmentEnvironmentIdQueryKey(
  params: Parameters<typeof client.environment>[0],
) {
  return ['environment', '/environment/{environmentId}', params] as const
}

export function getEnvironmentEnvironmentIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.environment>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.environment>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.environment>[0],
  options?: Parameters<ReturnType<typeof client.environment>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.environment>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEnvironmentEnvironmentIdQueryKey>
  >({
    queryKey: getEnvironmentEnvironmentIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .environment(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createEnvironmentEnvironmentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.environment>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.environment>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.environment>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.environment>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getEnvironmentEnvironmentIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.environment>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getEnvironmentEnvironmentIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutEnvironmentEnvironmentIdMutationKey() {
  return ['environment', '/environment/{environmentId}', 'PUT'] as const
}

export function getPutEnvironmentEnvironmentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.environment>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.environment>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.environment>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.environment>['put']>[0]
      options?: Parameters<ReturnType<typeof client.environment>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutEnvironmentEnvironmentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.environment(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutEnvironmentEnvironmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.environment>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.environment>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.environment>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.environment>['put']>[0]
            options?: Parameters<ReturnType<typeof client.environment>['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutEnvironmentEnvironmentIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteEnvironmentEnvironmentIdMutationKey() {
  return ['environment', '/environment/{environmentId}', 'DELETE'] as const
}

export function getDeleteEnvironmentEnvironmentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.environment>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.environment>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.environment>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.environment>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.environment>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteEnvironmentEnvironmentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.environment(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteEnvironmentEnvironmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.environment>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.environment>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.environment>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.environment>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.environment>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteEnvironmentEnvironmentIdMutationOptions<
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

export function getTagsResourceArnQueryKey(params: Parameters<typeof client.tags>[0]) {
  return ['tags', '/tags/{resourceArn}', params] as const
}

export function getTagsResourceArnQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: Parameters<ReturnType<typeof client.tags>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTagsResourceArnQueryKey>
  >({
    queryKey: getTagsResourceArnQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tags(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createTagsResourceArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.tags>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTagsResourceArnQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTagsResourceArnQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPostTagsResourceArnMutationKey() {
  return ['tags', '/tags/{resourceArn}', 'POST'] as const
}

export function getPostTagsResourceArnMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tags>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tags>['post']>[0]
      options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTagsResourceArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tags(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.tags>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.tags>['post']>[0]
            options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostTagsResourceArnMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
