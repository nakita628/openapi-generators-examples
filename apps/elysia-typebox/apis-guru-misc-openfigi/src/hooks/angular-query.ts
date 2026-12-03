import { injectQuery, injectMutation, queryOptions, mutationOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions, CreateMutationOptions } from '@tanstack/angular-query'
import { client } from '../lib'

export function getMappingKey() {
  return ['mapping'] as const
}

export function getPostMappingMutationKey() {
  return ['mapping', '/mapping', 'POST'] as const
}

export function getPostMappingMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.mapping.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.mapping.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.mapping.post>[0]
      options?: Parameters<typeof client.mapping.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMappingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.mapping.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostMapping<
  TError = Exclude<Awaited<ReturnType<typeof client.mapping.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.mapping.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.mapping.post>[0]
          options?: Parameters<typeof client.mapping.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostMappingMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getMappingValuesKeyQueryKey(params: Parameters<typeof client.mapping.values>[0]) {
  return ['mapping', '/mapping/values/{key}', params] as const
}

export function getMappingValuesKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.mapping.values>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.mapping.values>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.mapping.values>[0],
  options?: Parameters<ReturnType<typeof client.mapping.values>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.mapping.values>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMappingValuesKeyQueryKey>
  >({
    queryKey: getMappingValuesKeyQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.mapping
        .values(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectMappingValuesKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.mapping.values>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.mapping.values>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.mapping.values>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.mapping.values>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMappingValuesKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.mapping.values>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMappingValuesKeyQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}
