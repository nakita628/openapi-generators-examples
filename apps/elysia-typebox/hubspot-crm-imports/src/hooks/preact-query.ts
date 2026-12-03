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

export function getCrmKey() {
  return ['crm'] as const
}

export function getCrmImports202609QueryKey(
  options?: Parameters<(typeof client.crm.imports)['2026-09']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['crm', '/crm/imports/2026-09', keyArgs] as const
}

export function getCrmImports202609QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.crm.imports)['2026-09']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.crm.imports)['2026-09']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.crm.imports)['2026-09']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.crm.imports)['2026-09']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCrmImports202609QueryKey>
  >({
    queryKey: getCrmImports202609QueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.crm.imports['2026-09'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCrmImports202609<
  TData = Extract<
    Awaited<ReturnType<(typeof client.crm.imports)['2026-09']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.crm.imports)['2026-09']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.crm.imports)['2026-09']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmImports202609QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.crm.imports)['2026-09']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCrmImports202609QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCrmImports202609<
  TData = Extract<
    Awaited<ReturnType<(typeof client.crm.imports)['2026-09']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.crm.imports)['2026-09']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.crm.imports)['2026-09']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmImports202609QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.crm.imports)['2026-09']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCrmImports202609QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostCrmImports202609MutationKey() {
  return ['crm', '/crm/imports/2026-09', 'POST'] as const
}

export function getPostCrmImports202609MutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.crm.imports)['2026-09']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.crm.imports)['2026-09']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.crm.imports)['2026-09']['post']>[0]
      options?: Parameters<(typeof client.crm.imports)['2026-09']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCrmImports202609MutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.imports['2026-09'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCrmImports202609<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.crm.imports)['2026-09']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.crm.imports)['2026-09']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.crm.imports)['2026-09']['post']>[0]
          options?: Parameters<(typeof client.crm.imports)['2026-09']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCrmImports202609MutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCrmImports202609ImportIdQueryKey(
  params: Parameters<(typeof client.crm.imports)['2026-09']>[0],
) {
  return ['crm', '/crm/imports/2026-09/{importId}', params] as const
}

export function getCrmImports202609ImportIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.crm.imports)['2026-09']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.crm.imports)['2026-09']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.imports)['2026-09']>[0],
  options?: Parameters<ReturnType<(typeof client.crm.imports)['2026-09']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.crm.imports)['2026-09']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCrmImports202609ImportIdQueryKey>
  >({
    queryKey: getCrmImports202609ImportIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.crm.imports['2026-09'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCrmImports202609ImportId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.crm.imports)['2026-09']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.crm.imports)['2026-09']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.imports)['2026-09']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.crm.imports)['2026-09']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmImports202609ImportIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.crm.imports)['2026-09']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCrmImports202609ImportIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCrmImports202609ImportId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.crm.imports)['2026-09']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.crm.imports)['2026-09']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.imports)['2026-09']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.crm.imports)['2026-09']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmImports202609ImportIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.crm.imports)['2026-09']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCrmImports202609ImportIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostCrmImports202609ImportIdCancelMutationKey() {
  return ['crm', '/crm/imports/2026-09/{importId}/cancel', 'POST'] as const
}

export function getPostCrmImports202609ImportIdCancelMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.imports)['2026-09']>['cancel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.crm.imports)['2026-09']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.crm.imports)['2026-09']>['cancel']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.crm.imports)['2026-09']>['cancel']['post']>[0]
      options?: Parameters<ReturnType<(typeof client.crm.imports)['2026-09']>['cancel']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCrmImports202609ImportIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.imports['2026-09'](params).cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCrmImports202609ImportIdCancel<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.imports)['2026-09']>['cancel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.crm.imports)['2026-09']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.crm.imports)['2026-09']>['cancel']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.crm.imports)['2026-09']>['cancel']['post']>[0]
          options?: Parameters<
            ReturnType<(typeof client.crm.imports)['2026-09']>['cancel']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCrmImports202609ImportIdCancelMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCrmImports202609ImportIdErrorsQueryKey(
  params: Parameters<(typeof client.crm.imports)['2026-09']>[0],
  options?: Parameters<ReturnType<(typeof client.crm.imports)['2026-09']>['errors']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['crm', '/crm/imports/2026-09/{importId}/errors', params, keyArgs] as const
}

export function getCrmImports202609ImportIdErrorsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.crm.imports)['2026-09']>['errors']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.imports)['2026-09']>['errors']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.imports)['2026-09']>[0],
  options?: Parameters<ReturnType<(typeof client.crm.imports)['2026-09']>['errors']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.crm.imports)['2026-09']>['errors']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCrmImports202609ImportIdErrorsQueryKey>
  >({
    queryKey: getCrmImports202609ImportIdErrorsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.crm.imports['2026-09'](params).errors.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCrmImports202609ImportIdErrors<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.crm.imports)['2026-09']>['errors']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.imports)['2026-09']>['errors']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.imports)['2026-09']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.crm.imports)['2026-09']>['errors']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmImports202609ImportIdErrorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.crm.imports)['2026-09']>['errors']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCrmImports202609ImportIdErrorsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCrmImports202609ImportIdErrors<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.crm.imports)['2026-09']>['errors']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.imports)['2026-09']>['errors']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.imports)['2026-09']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.crm.imports)['2026-09']>['errors']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmImports202609ImportIdErrorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.crm.imports)['2026-09']>['errors']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCrmImports202609ImportIdErrorsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}
