import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
import { client } from '../lib'

export function getRiddleKey() {
  return ['riddle'] as const
}

export function getRiddleQueryKey(options?: Parameters<typeof client.riddle.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['riddle', '/riddle', keyArgs] as const
}

export function getRiddleQueryOptions(options?: Parameters<typeof client.riddle.get>[0]) {
  return {
    queryKey: getRiddleQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.riddle.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRiddle<
  TData = Extract<Awaited<ReturnType<typeof client.riddle.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.riddle.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.riddle.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.riddle.get>>, { error: null }>['data'],
          ReturnType<typeof getRiddleQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.riddle.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRiddleQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.riddle.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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

export function usePutRiddle<
  TError = Exclude<Awaited<ReturnType<typeof client.riddle.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.riddle.put>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.riddle.put>[0]
            options: Parameters<typeof client.riddle.put>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutRiddleMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostRiddle<
  TError = Exclude<Awaited<ReturnType<typeof client.riddle.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.riddle.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.riddle.post>[0]
            options: Parameters<typeof client.riddle.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRiddleMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useDeleteRiddle<
  TError = Exclude<Awaited<ReturnType<typeof client.riddle.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.riddle.delete>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.riddle.delete>[0]
            options: Parameters<typeof client.riddle.delete>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteRiddleMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getRiddleRandomQueryKey(options?: Parameters<typeof client.riddle.random.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['riddle', '/riddle/random', keyArgs] as const
}

export function getRiddleRandomQueryOptions(
  options?: Parameters<typeof client.riddle.random.get>[0],
) {
  return {
    queryKey: getRiddleRandomQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.riddle.random.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRiddleRandom<
  TData = Extract<Awaited<ReturnType<typeof client.riddle.random.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.riddle.random.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.riddle.random.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.riddle.random.get>>, { error: null }>['data'],
          ReturnType<typeof getRiddleRandomQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.riddle.random.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRiddleRandomQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.riddle.random.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getRiddleSearchQueryKey(options?: Parameters<typeof client.riddle.search.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['riddle', '/riddle/search', keyArgs] as const
}

export function getRiddleSearchQueryOptions(
  options?: Parameters<typeof client.riddle.search.get>[0],
) {
  return {
    queryKey: getRiddleSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.riddle.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRiddleSearch<
  TData = Extract<Awaited<ReturnType<typeof client.riddle.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.riddle.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.riddle.search.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.riddle.search.get>>, { error: null }>['data'],
          ReturnType<typeof getRiddleSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.riddle.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRiddleSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.riddle.search.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
