import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getV2betaKey() {
  return ['v2beta'] as const
}

export function getV2betaNameQueryKey(params: Parameters<typeof client.v2beta>[0]) {
  return ['v2beta', '/v2beta/{name}', params] as const
}

export function getV2betaNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2beta>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2beta>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2beta>[0],
  options?: Parameters<ReturnType<typeof client.v2beta>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v2beta>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2betaNameQueryKey>
  >({
    queryKey: getV2betaNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v2beta(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV2betaName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2beta>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2beta>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.v2beta>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2beta>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV2betaNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2beta>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV2betaNameQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getV2betaNameLocationsQueryKey(
  params: Parameters<typeof client.v2beta>[0],
  options?: Parameters<ReturnType<typeof client.v2beta>['locations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2beta', '/v2beta/{name}/locations', params, keyArgs] as const
}

export function getV2betaNameLocationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2beta>['locations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta>['locations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta>[0],
  options?: Parameters<ReturnType<typeof client.v2beta>['locations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2beta>['locations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2betaNameLocationsQueryKey>
  >({
    queryKey: getV2betaNameLocationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v2beta(params)
        .locations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV2betaNameLocations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2beta>['locations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta>['locations']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v2beta>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2beta>['locations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV2betaNameLocationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2beta>['locations']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV2betaNameLocationsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getV2betaNameOperationsQueryKey(
  params: Parameters<typeof client.v2beta>[0],
  options?: Parameters<ReturnType<typeof client.v2beta>['operations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2beta', '/v2beta/{name}/operations', params, keyArgs] as const
}

export function getV2betaNameOperationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2beta>['operations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta>['operations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta>[0],
  options?: Parameters<ReturnType<typeof client.v2beta>['operations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2beta>['operations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2betaNameOperationsQueryKey>
  >({
    queryKey: getV2betaNameOperationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v2beta(params)
        .operations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV2betaNameOperations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2beta>['operations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta>['operations']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v2beta>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2beta>['operations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV2betaNameOperationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2beta>['operations']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV2betaNameOperationsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostV2betaParentPipelinesRunMutationKey() {
  return ['v2beta', '/v2beta/{parent}/pipelines:run', 'POST'] as const
}

export function getPostV2betaParentPipelinesRunMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta>['pipelines:run']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2beta>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2beta>['pipelines:run']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2beta>['pipelines:run']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2beta>['pipelines:run']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2betaParentPipelinesRunMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2beta(params)['pipelines:run'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV2betaParentPipelinesRun<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta>['pipelines:run']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v2beta>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2beta>['pipelines:run']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v2beta>['pipelines:run']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2beta>['pipelines:run']['post']>[1]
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
    const mutationDefaults = getPostV2betaParentPipelinesRunMutationOptions<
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
