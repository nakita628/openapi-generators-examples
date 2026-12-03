import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getAssetsKey() {
  return ['assets'] as const
}

export function getRenderKey() {
  return ['render'] as const
}

export function getAssetsRenderIdQueryKey(params: Parameters<typeof client.assets.render>[0]) {
  return ['assets', '/assets/render/{id}', params] as const
}

export function getAssetsRenderIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.assets.render>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assets.render>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.assets.render>[0],
  options?: Parameters<ReturnType<typeof client.assets.render>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.assets.render>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAssetsRenderIdQueryKey>
  >({
    queryKey: getAssetsRenderIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.assets
        .render(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAssetsRenderId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.assets.render>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assets.render>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.assets.render>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.assets.render>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAssetsRenderIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.assets.render>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAssetsRenderIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getAssetsIdQueryKey(params: Parameters<typeof client.assets>[0]) {
  return ['assets', '/assets/{id}', params] as const
}

export function getAssetsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.assets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.assets>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.assets>[0],
  options?: Parameters<ReturnType<typeof client.assets>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.assets>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAssetsIdQueryKey>
  >({
    queryKey: getAssetsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .assets(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAssetsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.assets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.assets>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.assets>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.assets>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAssetsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.assets>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAssetsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteAssetsIdMutationKey() {
  return ['assets', '/assets/{id}', 'DELETE'] as const
}

export function getDeleteAssetsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.assets>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.assets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.assets>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.assets>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.assets>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAssetsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.assets(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteAssetsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.assets>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.assets>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.assets>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.assets>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.assets>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAssetsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostRenderMutationKey() {
  return ['render', '/render', 'POST'] as const
}

export function getPostRenderMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.render.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.render.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.render.post>[0]
      options?: Parameters<typeof client.render.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRenderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.render.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRender<
  TError = Exclude<Awaited<ReturnType<typeof client.render.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.render.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.render.post>[0]
            options?: Parameters<typeof client.render.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostRenderMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getRenderIdQueryKey(params: Parameters<typeof client.render>[0]) {
  return ['render', '/render/{id}', params] as const
}

export function getRenderIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.render>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.render>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.render>[0],
  options?: Parameters<ReturnType<typeof client.render>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.render>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRenderIdQueryKey>
  >({
    queryKey: getRenderIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .render(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createRenderId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.render>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.render>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.render>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.render>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRenderIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.render>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRenderIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}
