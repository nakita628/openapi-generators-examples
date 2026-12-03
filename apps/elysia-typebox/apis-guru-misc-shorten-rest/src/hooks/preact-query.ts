import {
  useQuery,
  useSuspenseQuery,
  useMutation,
  queryOptions,
  mutationOptions,
} from '@tanstack/preact-query'
import type {
  UseQueryOptions,
  UseSuspenseQueryOptions,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/preact-query'
import { client } from '../lib'

export function getAliasesKey() {
  return ['aliases'] as const
}

export function getClicksKey() {
  return ['clicks'] as const
}

export function getAliasesQueryKey(options: Parameters<typeof client.aliases.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['aliases', '/aliases', keyArgs] as const
}

export function getAliasesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.aliases.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.aliases.get>>['error'], null>,
>(options: Parameters<typeof client.aliases.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.aliases.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAliasesQueryKey>
  >({
    queryKey: getAliasesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.aliases.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAliases<
  TData = Extract<Awaited<ReturnType<typeof client.aliases.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.aliases.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.aliases.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAliasesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.aliases.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getAliasesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAliases<
  TData = Extract<Awaited<ReturnType<typeof client.aliases.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.aliases.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.aliases.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAliasesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.aliases.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getAliasesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutAliasesMutationKey() {
  return ['aliases', '/aliases', 'PUT'] as const
}

export function getPutAliasesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.aliases.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.aliases.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.aliases.put>[0]
      options: Parameters<typeof client.aliases.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAliasesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.aliases.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAliases<
  TError = Exclude<Awaited<ReturnType<typeof client.aliases.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.aliases.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.aliases.put>[0]
          options: Parameters<typeof client.aliases.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAliasesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAliasesMutationKey() {
  return ['aliases', '/aliases', 'POST'] as const
}

export function getPostAliasesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.aliases.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.aliases.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.aliases.post>[0]
      options?: Parameters<typeof client.aliases.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAliasesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.aliases.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAliases<
  TError = Exclude<Awaited<ReturnType<typeof client.aliases.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.aliases.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.aliases.post>[0]
          options?: Parameters<typeof client.aliases.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAliasesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteAliasesMutationKey() {
  return ['aliases', '/aliases', 'DELETE'] as const
}

export function getDeleteAliasesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.aliases.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.aliases.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.aliases.delete>[0]
      options: Parameters<typeof client.aliases.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAliasesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.aliases.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAliases<
  TError = Exclude<Awaited<ReturnType<typeof client.aliases.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.aliases.delete>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.aliases.delete>[0]
          options: Parameters<typeof client.aliases.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAliasesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAliasesAllQueryKey(options?: Parameters<typeof client.aliases.all.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['aliases', '/aliases/all', keyArgs] as const
}

export function getAliasesAllQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.aliases.all.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.aliases.all.get>>['error'], null>,
>(options?: Parameters<typeof client.aliases.all.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.aliases.all.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAliasesAllQueryKey>
  >({
    queryKey: getAliasesAllQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.aliases.all.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAliasesAll<
  TData = Extract<Awaited<ReturnType<typeof client.aliases.all.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.aliases.all.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.aliases.all.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAliasesAllQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.aliases.all.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAliasesAllQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAliasesAll<
  TData = Extract<Awaited<ReturnType<typeof client.aliases.all.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.aliases.all.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.aliases.all.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAliasesAllQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.aliases.all.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAliasesAllQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getClicksQueryKey(options?: Parameters<typeof client.clicks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['clicks', '/clicks', keyArgs] as const
}

export function getClicksQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.clicks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.clicks.get>>['error'], null>,
>(options?: Parameters<typeof client.clicks.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.clicks.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getClicksQueryKey>
  >({
    queryKey: getClicksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.clicks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useClicks<
  TData = Extract<Awaited<ReturnType<typeof client.clicks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.clicks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.clicks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getClicksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.clicks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getClicksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseClicks<
  TData = Extract<Awaited<ReturnType<typeof client.clicks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.clicks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.clicks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getClicksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.clicks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getClicksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostClicksPgMutationKey() {
  return ['clicks', '/clicks/pg', 'POST'] as const
}

export function getPostClicksPgMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.clicks.pg.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.clicks.pg.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.clicks.pg.post>[0]
      options?: Parameters<typeof client.clicks.pg.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostClicksPgMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.clicks.pg.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostClicksPg<
  TError = Exclude<Awaited<ReturnType<typeof client.clicks.pg.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.clicks.pg.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.clicks.pg.post>[0]
          options?: Parameters<typeof client.clicks.pg.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostClicksPgMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
