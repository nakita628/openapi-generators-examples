import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getRiddleKey() {
  return ['riddle'] as const
}

export function getRiddleQueryKey(options?: Parameters<typeof client.riddle.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['riddle', '/riddle', keyArgs] as const
}

export function getRiddleQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.riddle.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.riddle.get>>['error'], null>,
>(options?: Parameters<typeof client.riddle.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.riddle.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRiddleQueryKey>
  >({
    queryKey: getRiddleQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.riddle.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRiddle<
  TData = Extract<Awaited<ReturnType<typeof client.riddle.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.riddle.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.riddle.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getRiddleQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.riddle.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRiddleQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPutRiddleMutationKey() {
  return ['riddle', '/riddle', 'PUT'] as const
}

export function getPutRiddleMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.riddle.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.riddle.put>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.riddle.put>[0]
      options: Parameters<typeof client.riddle.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRiddleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.riddle.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutRiddle<
  TError = Exclude<Awaited<ReturnType<typeof client.riddle.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.riddle.put>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.riddle.put>[0]
            options: Parameters<typeof client.riddle.put>[1]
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
    const mutationDefaults = getPutRiddleMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostRiddleMutationKey() {
  return ['riddle', '/riddle', 'POST'] as const
}

export function getPostRiddleMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.riddle.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.riddle.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.riddle.post>[0]
      options: Parameters<typeof client.riddle.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRiddleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.riddle.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRiddle<
  TError = Exclude<Awaited<ReturnType<typeof client.riddle.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.riddle.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.riddle.post>[0]
            options: Parameters<typeof client.riddle.post>[1]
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
    const mutationDefaults = getPostRiddleMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteRiddleMutationKey() {
  return ['riddle', '/riddle', 'DELETE'] as const
}

export function getDeleteRiddleMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.riddle.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.riddle.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.riddle.delete>[0]
      options: Parameters<typeof client.riddle.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRiddleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.riddle.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteRiddle<
  TError = Exclude<Awaited<ReturnType<typeof client.riddle.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.riddle.delete>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.riddle.delete>[0]
            options: Parameters<typeof client.riddle.delete>[1]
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
    const mutationDefaults = getDeleteRiddleMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getRiddleRandomQueryKey(options?: Parameters<typeof client.riddle.random.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['riddle', '/riddle/random', keyArgs] as const
}

export function getRiddleRandomQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.riddle.random.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.riddle.random.get>>['error'], null>,
>(options?: Parameters<typeof client.riddle.random.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.riddle.random.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRiddleRandomQueryKey>
  >({
    queryKey: getRiddleRandomQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.riddle.random.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRiddleRandom<
  TData = Extract<Awaited<ReturnType<typeof client.riddle.random.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.riddle.random.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.riddle.random.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getRiddleRandomQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.riddle.random.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRiddleRandomQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getRiddleSearchQueryKey(options?: Parameters<typeof client.riddle.search.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['riddle', '/riddle/search', keyArgs] as const
}

export function getRiddleSearchQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.riddle.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.riddle.search.get>>['error'], null>,
>(options?: Parameters<typeof client.riddle.search.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.riddle.search.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRiddleSearchQueryKey>
  >({
    queryKey: getRiddleSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.riddle.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRiddleSearch<
  TData = Extract<Awaited<ReturnType<typeof client.riddle.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.riddle.search.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.riddle.search.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getRiddleSearchQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.riddle.search.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRiddleSearchQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
