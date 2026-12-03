import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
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

export function createPostV1AssetlinksBulkCheck<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['assetlinks:bulkCheck']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1AssetlinksBulkCheckMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createV1AssetlinksCheck<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['assetlinks:check']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['assetlinks:check']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['assetlinks:check']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1AssetlinksCheckQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1)['assetlinks:check']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1AssetlinksCheckQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createV1StatementsList<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['statements:list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['statements:list']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['statements:list']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1StatementsListQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1)['statements:list']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1StatementsListQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
