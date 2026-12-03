import { injectQuery, injectMutation, queryOptions, mutationOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions, CreateMutationOptions } from '@tanstack/angular-query'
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

export function injectAssetsRenderId<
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
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.assets.render>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAssetsRenderIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.assets.render>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAssetsRenderIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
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

export function injectAssetsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.assets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.assets>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.assets>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.assets>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAssetsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.assets>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAssetsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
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

export function injectDeleteAssetsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.assets>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.assets>[0],
  options?: () => {
    mutation?: Omit<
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
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAssetsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPostRender<
  TError = Exclude<Awaited<ReturnType<typeof client.render.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.render.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.render.post>[0]
          options?: Parameters<typeof client.render.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostRenderMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectRenderId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.render>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.render>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.render>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.render>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRenderIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.render>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRenderIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}
