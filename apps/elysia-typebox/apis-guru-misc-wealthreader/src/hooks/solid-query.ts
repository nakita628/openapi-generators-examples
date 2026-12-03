import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getEntitiesKey() {
  return ['entities'] as const
}

export function getErrorCodesKey() {
  return ['error-codes'] as const
}

export function getEntitiesQueryKey() {
  return ['entities', '/entities'] as const
}

export function getEntitiesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.entities.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.entities.get>>['error'], null>,
>(options?: Parameters<typeof client.entities.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.entities.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEntitiesQueryKey>
  >({
    queryKey: getEntitiesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.entities.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createEntities<
  TData = Extract<Awaited<ReturnType<typeof client.entities.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.entities.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.entities.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getEntitiesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.entities.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getEntitiesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostEntitiesMutationKey() {
  return ['entities', '/entities', 'POST'] as const
}

export function getPostEntitiesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.entities.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.entities.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.entities.post>[0]
      options?: Parameters<typeof client.entities.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEntitiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.entities.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostEntities<
  TError = Exclude<Awaited<ReturnType<typeof client.entities.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.entities.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.entities.post>[0]
            options?: Parameters<typeof client.entities.post>[1]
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
    const mutationDefaults = getPostEntitiesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getErrorCodesQueryKey(
  options?: Parameters<(typeof client)['error-codes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['error-codes', '/error-codes', keyArgs] as const
}

export function getErrorCodesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['error-codes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['error-codes']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['error-codes']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['error-codes']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getErrorCodesQueryKey>
  >({
    queryKey: getErrorCodesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['error-codes'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createErrorCodes<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['error-codes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['error-codes']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['error-codes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getErrorCodesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['error-codes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getErrorCodesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
