import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getV1betaKey() {
  return ['v1beta'] as const
}

export function getV1betaNameQueryKey(params: Parameters<typeof client.v1beta>[0]) {
  return ['v1beta', '/v1beta/{name}', params] as const
}

export function getV1betaNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1beta>[0],
  options?: Parameters<ReturnType<typeof client.v1beta>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v1beta>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1betaNameQueryKey>
  >({
    queryKey: getV1betaNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1beta(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1betaName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.v1beta>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1betaNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1betaNameQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPatchV1betaNameConnectionsMutationKey() {
  return ['v1beta', '/v1beta/{name}/connections', 'PATCH'] as const
}

export function getPatchV1betaNameConnectionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['connections']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1beta>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta>['connections']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1beta>['connections']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1beta>['connections']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1betaNameConnectionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta(params).connections.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchV1betaNameConnections<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['connections']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1beta>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta>['connections']['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1beta>['connections']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1beta>['connections']['patch']>[1]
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
    const mutationDefaults = getPatchV1betaNameConnectionsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getV1betaParentConnectionsQueryKey(
  params: Parameters<typeof client.v1beta>[0],
  options?: Parameters<ReturnType<typeof client.v1beta>['connections']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta', '/v1beta/{parent}/connections', params, keyArgs] as const
}

export function getV1betaParentConnectionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['connections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['connections']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta>[0],
  options?: Parameters<ReturnType<typeof client.v1beta>['connections']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta>['connections']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1betaParentConnectionsQueryKey>
  >({
    queryKey: getV1betaParentConnectionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1beta(params)
        .connections.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1betaParentConnections<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['connections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['connections']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1beta>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta>['connections']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1betaParentConnectionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta>['connections']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1betaParentConnectionsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostV1betaParentConnectionsMutationKey() {
  return ['v1beta', '/v1beta/{parent}/connections', 'POST'] as const
}

export function getPostV1betaParentConnectionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['connections']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1beta>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta>['connections']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1beta>['connections']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1beta>['connections']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1betaParentConnectionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta(params).connections.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1betaParentConnections<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['connections']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1beta>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta>['connections']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1beta>['connections']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1beta>['connections']['post']>[1]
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
    const mutationDefaults = getPostV1betaParentConnectionsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
