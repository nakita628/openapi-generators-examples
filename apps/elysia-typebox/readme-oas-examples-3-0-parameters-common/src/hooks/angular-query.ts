import { injectQuery, injectMutation, queryOptions, mutationOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions, CreateMutationOptions } from '@tanstack/angular-query'
import { client } from '../lib'

export function getAnythingKey() {
  return ['anything'] as const
}

export function getAnythingIdQueryKey(params: Parameters<typeof client.anything>[0]) {
  return ['anything', '/anything/{id}', params] as const
}

export function getAnythingIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.anything>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.anything>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.anything>[0],
  options?: Parameters<ReturnType<typeof client.anything>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.anything>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAnythingIdQueryKey>
  >({
    queryKey: getAnythingIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .anything(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectAnythingId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.anything>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.anything>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.anything>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.anything>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnythingIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.anything>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAnythingIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getPostAnythingIdMutationKey() {
  return ['anything', '/anything/{id}', 'POST'] as const
}

export function getPostAnythingIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.anything>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.anything>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.anything>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.anything>['post']>[0]
      options?: Parameters<ReturnType<typeof client.anything>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAnythingIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.anything(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostAnythingId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.anything>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.anything>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.anything>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.anything>['post']>[0]
          options?: Parameters<ReturnType<typeof client.anything>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAnythingIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getAnythingIdActionQueryKey(
  params: Parameters<typeof client.anything>[0],
  params2: Parameters<ReturnType<typeof client.anything>>[0],
) {
  return ['anything', '/anything/{id}/{action}', params, params2] as const
}

export function getAnythingIdActionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.anything>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.anything>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.anything>[0],
  params2: Parameters<ReturnType<typeof client.anything>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.anything>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.anything>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAnythingIdActionQueryKey>
  >({
    queryKey: getAnythingIdActionQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .anything(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectAnythingIdAction<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.anything>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.anything>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.anything>[0],
  params2: () => Parameters<ReturnType<typeof client.anything>>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.anything>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnythingIdActionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.anything>>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAnythingIdActionQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  })
}

export function getAnythingIdActionIdQueryKey(
  params: Parameters<typeof client.anything>[0],
  params2: Parameters<ReturnType<typeof client.anything>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.anything>>>[0],
) {
  return ['anything', '/anything/{id}/{action}/{id}', params, params2, params3] as const
}

export function getAnythingIdActionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything>>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.anything>[0],
  params2: Parameters<ReturnType<typeof client.anything>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.anything>>>[0],
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.anything>>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything>>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAnythingIdActionIdQueryKey>
  >({
    queryKey: getAnythingIdActionIdQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .anything(params)(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectAnythingIdActionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything>>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.anything>[0],
  params2: () => Parameters<ReturnType<typeof client.anything>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.anything>>>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything>>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnythingIdActionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.anything>>>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAnythingIdActionIdQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getAnythingIdOverrideQueryKey(params: Parameters<typeof client.anything>[0]) {
  return ['anything', '/anything/{id}/override', params] as const
}

export function getAnythingIdOverrideQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.anything>['override']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.anything>['override']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.anything>[0],
  options?: Parameters<ReturnType<typeof client.anything>['override']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.anything>['override']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAnythingIdOverrideQueryKey>
  >({
    queryKey: getAnythingIdOverrideQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .anything(params)
        .override.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectAnythingIdOverride<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.anything>['override']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.anything>['override']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.anything>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.anything>['override']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAnythingIdOverrideQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.anything>['override']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAnythingIdOverrideQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}
