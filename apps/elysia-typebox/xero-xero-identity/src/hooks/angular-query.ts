import { injectQuery, injectMutation, queryOptions, mutationOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions, CreateMutationOptions } from '@tanstack/angular-query'
import { client } from '../lib'

export function getConnectionsKey() {
  return ['Connections'] as const
}

export function getConnectionsQueryKey(options?: Parameters<typeof client.Connections.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Connections', '/Connections', keyArgs] as const
}

export function getConnectionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.Connections.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Connections.get>>['error'], null>,
>(options?: Parameters<typeof client.Connections.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Connections.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getConnectionsQueryKey>
  >({
    queryKey: getConnectionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Connections.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectConnections<
  TData = Extract<Awaited<ReturnType<typeof client.Connections.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Connections.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.Connections.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getConnectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Connections.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getConnectionsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getDeleteConnectionsIdMutationKey() {
  return ['Connections', '/Connections/{id}', 'DELETE'] as const
}

export function getDeleteConnectionsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Connections>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.Connections>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Connections>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.Connections>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.Connections>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteConnectionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Connections(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteConnectionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Connections>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.Connections>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Connections>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.Connections>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.Connections>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteConnectionsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}
