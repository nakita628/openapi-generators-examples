import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getV1Key() {
  return ['v1'] as const
}

export function getV1EnCoreWebSmIndexQueryKey() {
  return ['v1', '/v1/en_core_web_sm/'] as const
}

export function getV1EnCoreWebSmIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.en_core_web_sm.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.en_core_web_sm.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.en_core_web_sm.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.en_core_web_sm.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1EnCoreWebSmIndexQueryKey>
  >({
    queryKey: getV1EnCoreWebSmIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.en_core_web_sm.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV1EnCoreWebSmIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.en_core_web_sm.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.en_core_web_sm.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.en_core_web_sm.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1EnCoreWebSmIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.en_core_web_sm.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1EnCoreWebSmIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostV1EnCoreWebSmDependenciesMutationKey() {
  return ['v1', '/v1/en_core_web_sm/dependencies', 'POST'] as const
}

export function getPostV1EnCoreWebSmDependenciesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.en_core_web_sm.dependencies.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.en_core_web_sm.dependencies.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.en_core_web_sm.dependencies.post>[0]
      options?: Parameters<typeof client.v1.en_core_web_sm.dependencies.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1EnCoreWebSmDependenciesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.en_core_web_sm.dependencies.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1EnCoreWebSmDependencies<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.en_core_web_sm.dependencies.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.en_core_web_sm.dependencies.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.en_core_web_sm.dependencies.post>[0]
            options?: Parameters<typeof client.v1.en_core_web_sm.dependencies.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1EnCoreWebSmDependenciesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1EnCoreWebSmEntitiesMutationKey() {
  return ['v1', '/v1/en_core_web_sm/entities', 'POST'] as const
}

export function getPostV1EnCoreWebSmEntitiesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.en_core_web_sm.entities.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.en_core_web_sm.entities.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.en_core_web_sm.entities.post>[0]
      options?: Parameters<typeof client.v1.en_core_web_sm.entities.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1EnCoreWebSmEntitiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.en_core_web_sm.entities.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1EnCoreWebSmEntities<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.en_core_web_sm.entities.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.en_core_web_sm.entities.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.en_core_web_sm.entities.post>[0]
            options?: Parameters<typeof client.v1.en_core_web_sm.entities.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1EnCoreWebSmEntitiesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1EnCoreWebSmSentenceDependenciesMutationKey() {
  return ['v1', '/v1/en_core_web_sm/sentence-dependencies', 'POST'] as const
}

export function getPostV1EnCoreWebSmSentenceDependenciesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.en_core_web_sm)['sentence-dependencies']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.en_core_web_sm)['sentence-dependencies']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1.en_core_web_sm)['sentence-dependencies']['post']>[0]
      options?: Parameters<(typeof client.v1.en_core_web_sm)['sentence-dependencies']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1EnCoreWebSmSentenceDependenciesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.en_core_web_sm['sentence-dependencies'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostV1EnCoreWebSmSentenceDependencies<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.en_core_web_sm)['sentence-dependencies']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1.en_core_web_sm)['sentence-dependencies']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v1.en_core_web_sm)['sentence-dependencies']['post']>[0]
            options?: Parameters<
              (typeof client.v1.en_core_web_sm)['sentence-dependencies']['post']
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
    const mutationDefaults = getPostV1EnCoreWebSmSentenceDependenciesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getV1EnCoreWebSmVersionQueryKey() {
  return ['v1', '/v1/en_core_web_sm/version'] as const
}

export function getV1EnCoreWebSmVersionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.en_core_web_sm.version.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.en_core_web_sm.version.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.en_core_web_sm.version.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.en_core_web_sm.version.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1EnCoreWebSmVersionQueryKey>
  >({
    queryKey: getV1EnCoreWebSmVersionQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.en_core_web_sm.version.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV1EnCoreWebSmVersion<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.en_core_web_sm.version.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.en_core_web_sm.version.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.en_core_web_sm.version.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1EnCoreWebSmVersionQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.en_core_web_sm.version.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1EnCoreWebSmVersionQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
