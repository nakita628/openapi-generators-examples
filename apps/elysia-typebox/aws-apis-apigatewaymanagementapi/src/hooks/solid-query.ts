import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getConnectionsKey() {
  return ['@connections'] as const
}

export function getConnectionsConnectionIdQueryKey(
  params: Parameters<(typeof client)['@connections']>[0],
) {
  return ['@connections', '/@connections/{connectionId}', params] as const
}

export function getConnectionsConnectionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['@connections']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['@connections']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['@connections']>[0],
  options?: Parameters<ReturnType<(typeof client)['@connections']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['@connections']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConnectionsConnectionIdQueryKey>
  >({
    queryKey: getConnectionsConnectionIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['@connections'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createConnectionsConnectionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['@connections']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['@connections']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['@connections']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['@connections']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getConnectionsConnectionIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['@connections']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getConnectionsConnectionIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostConnectionsConnectionIdMutationKey() {
  return ['@connections', '/@connections/{connectionId}', 'POST'] as const
}

export function getPostConnectionsConnectionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['@connections']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['@connections']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['@connections']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['@connections']>['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['@connections']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConnectionsConnectionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['@connections'](params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostConnectionsConnectionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['@connections']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['@connections']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['@connections']>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['@connections']>['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['@connections']>['post']>[1]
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
    const mutationDefaults = getPostConnectionsConnectionIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteConnectionsConnectionIdMutationKey() {
  return ['@connections', '/@connections/{connectionId}', 'DELETE'] as const
}

export function getDeleteConnectionsConnectionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['@connections']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['@connections']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['@connections']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['@connections']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['@connections']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteConnectionsConnectionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['@connections'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteConnectionsConnectionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['@connections']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['@connections']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['@connections']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client)['@connections']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['@connections']>['delete']>[1]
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
    const mutationDefaults = getDeleteConnectionsConnectionIdMutationOptions<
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
