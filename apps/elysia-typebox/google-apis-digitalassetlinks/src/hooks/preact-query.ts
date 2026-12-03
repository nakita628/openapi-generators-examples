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

export function getV1Key() {
  return ['v1'] as const
}

export function getPostV1AssetlinksBulkCheckMutationKey() {
  return ['v1', '/v1/assetlinks:bulkCheck', 'POST'] as const
}

export function getPostV1AssetlinksBulkCheckMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['assetlinks:bulkCheck']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['assetlinks:bulkCheck']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1)['assetlinks:bulkCheck']['post']>[0]
      options?: Parameters<(typeof client.v1)['assetlinks:bulkCheck']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AssetlinksBulkCheckMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['assetlinks:bulkCheck'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AssetlinksBulkCheck<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['assetlinks:bulkCheck']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1)['assetlinks:bulkCheck']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v1)['assetlinks:bulkCheck']['post']>[0]
          options?: Parameters<(typeof client.v1)['assetlinks:bulkCheck']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1AssetlinksBulkCheckMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1AssetlinksCheckQueryKey(
  options?: Parameters<(typeof client.v1)['assetlinks:check']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/assetlinks:check', keyArgs] as const
}

export function getV1AssetlinksCheckQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['assetlinks:check']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['assetlinks:check']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.v1)['assetlinks:check']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['assetlinks:check']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AssetlinksCheckQueryKey>
  >({
    queryKey: getV1AssetlinksCheckQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1['assetlinks:check'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1AssetlinksCheck<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['assetlinks:check']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['assetlinks:check']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1)['assetlinks:check']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AssetlinksCheckQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1)['assetlinks:check']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1AssetlinksCheckQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1AssetlinksCheck<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['assetlinks:check']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['assetlinks:check']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1)['assetlinks:check']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AssetlinksCheckQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1)['assetlinks:check']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1AssetlinksCheckQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1StatementsListQueryKey(
  options?: Parameters<(typeof client.v1)['statements:list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/statements:list', keyArgs] as const
}

export function getV1StatementsListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['statements:list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['statements:list']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.v1)['statements:list']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['statements:list']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1StatementsListQueryKey>
  >({
    queryKey: getV1StatementsListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1['statements:list'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1StatementsList<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['statements:list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['statements:list']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1)['statements:list']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1StatementsListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1)['statements:list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1StatementsListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1StatementsList<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['statements:list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['statements:list']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1)['statements:list']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1StatementsListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1)['statements:list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1StatementsListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
