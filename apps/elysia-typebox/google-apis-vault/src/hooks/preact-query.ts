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

export function getV1MattersQueryKey(options?: Parameters<typeof client.v1.matters.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/matters', keyArgs] as const
}

export function getV1MattersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.matters.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.matters.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.matters.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.matters.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1MattersQueryKey>
  >({
    queryKey: getV1MattersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.matters.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1Matters<
  TData = Extract<Awaited<ReturnType<typeof client.v1.matters.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.matters.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.matters.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1MattersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.matters.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1MattersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Matters<
  TData = Extract<Awaited<ReturnType<typeof client.v1.matters.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.matters.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.matters.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1MattersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.matters.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1MattersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1MattersMutationKey() {
  return ['v1', '/v1/matters', 'POST'] as const
}

export function getPostV1MattersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.matters.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.matters.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.matters.post>[0]
      options?: Parameters<typeof client.v1.matters.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1MattersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.matters.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Matters<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.matters.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.matters.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.matters.post>[0]
          options?: Parameters<typeof client.v1.matters.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1MattersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1MattersMatterIdQueryKey(
  params: Parameters<typeof client.v1.matters>[0],
  options?: Parameters<ReturnType<typeof client.v1.matters>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/matters/{matterId}', params, keyArgs] as const
}

export function getV1MattersMatterIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.matters>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.matters>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.matters>[0],
  options?: Parameters<ReturnType<typeof client.v1.matters>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.matters>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1MattersMatterIdQueryKey>
  >({
    queryKey: getV1MattersMatterIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .matters(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1MattersMatterId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.matters>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.matters>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.matters>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.matters>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1MattersMatterIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.matters>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1MattersMatterIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1MattersMatterId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.matters>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.matters>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.matters>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.matters>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1MattersMatterIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.matters>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1MattersMatterIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutV1MattersMatterIdMutationKey() {
  return ['v1', '/v1/matters/{matterId}', 'PUT'] as const
}

export function getPutV1MattersMatterIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.matters>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.matters>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.matters>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.matters>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.matters>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1MattersMatterIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.matters(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1MattersMatterId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.matters>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.matters>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.matters>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.matters>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.matters>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1MattersMatterIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1MattersMatterIdMutationKey() {
  return ['v1', '/v1/matters/{matterId}', 'DELETE'] as const
}

export function getDeleteV1MattersMatterIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.matters>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.matters>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.matters>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.matters>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.matters>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1MattersMatterIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.matters(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1MattersMatterId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.matters>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.matters>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.matters>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.matters>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.matters>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1MattersMatterIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1MattersMatterIdExportsQueryKey(
  params: Parameters<typeof client.v1.matters>[0],
  options?: Parameters<ReturnType<typeof client.v1.matters>['exports']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/matters/{matterId}/exports', params, keyArgs] as const
}

export function getV1MattersMatterIdExportsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.matters>['exports']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.matters>['exports']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.matters>[0],
  options?: Parameters<ReturnType<typeof client.v1.matters>['exports']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.matters>['exports']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1MattersMatterIdExportsQueryKey>
  >({
    queryKey: getV1MattersMatterIdExportsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .matters(params)
        .exports.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1MattersMatterIdExports<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.matters>['exports']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.matters>['exports']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.matters>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.matters>['exports']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1MattersMatterIdExportsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.matters>['exports']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1MattersMatterIdExportsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1MattersMatterIdExports<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.matters>['exports']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.matters>['exports']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.matters>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.matters>['exports']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1MattersMatterIdExportsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.matters>['exports']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1MattersMatterIdExportsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1MattersMatterIdExportsMutationKey() {
  return ['v1', '/v1/matters/{matterId}/exports', 'POST'] as const
}

export function getPostV1MattersMatterIdExportsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.matters>['exports']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.matters>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.matters>['exports']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.matters>['exports']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.matters>['exports']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1MattersMatterIdExportsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.matters(params).exports.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1MattersMatterIdExports<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.matters>['exports']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.matters>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.matters>['exports']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.matters>['exports']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.matters>['exports']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1MattersMatterIdExportsMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1MattersMatterIdExportsExportIdQueryKey(
  params: Parameters<typeof client.v1.matters>[0],
  params2: Parameters<ReturnType<typeof client.v1.matters>['exports']>[0],
) {
  return ['v1', '/v1/matters/{matterId}/exports/{exportId}', params, params2] as const
}

export function getV1MattersMatterIdExportsExportIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['exports']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['exports']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.matters>[0],
  params2: Parameters<ReturnType<typeof client.v1.matters>['exports']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.matters>['exports']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['exports']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1MattersMatterIdExportsExportIdQueryKey>
  >({
    queryKey: getV1MattersMatterIdExportsExportIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .matters(params)
        .exports(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1MattersMatterIdExportsExportId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['exports']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['exports']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.matters>[0],
  params2: Parameters<ReturnType<typeof client.v1.matters>['exports']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['exports']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1MattersMatterIdExportsExportIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.matters>['exports']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1MattersMatterIdExportsExportIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1MattersMatterIdExportsExportId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['exports']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['exports']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.matters>[0],
  params2: Parameters<ReturnType<typeof client.v1.matters>['exports']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['exports']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1MattersMatterIdExportsExportIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.matters>['exports']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1MattersMatterIdExportsExportIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV1MattersMatterIdExportsExportIdMutationKey() {
  return ['v1', '/v1/matters/{matterId}/exports/{exportId}', 'DELETE'] as const
}

export function getDeleteV1MattersMatterIdExportsExportIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['exports']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.matters>[0],
  params2: Parameters<ReturnType<typeof client.v1.matters>['exports']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['exports']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.v1.matters>['exports']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v1.matters>['exports']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1MattersMatterIdExportsExportIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.matters(params).exports(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1MattersMatterIdExportsExportId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['exports']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.matters>[0],
  params2: Parameters<ReturnType<typeof client.v1.matters>['exports']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['exports']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.v1.matters>['exports']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v1.matters>['exports']>['delete']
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
  const mutationDefaults = getDeleteV1MattersMatterIdExportsExportIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1MattersMatterIdHoldsQueryKey(
  params: Parameters<typeof client.v1.matters>[0],
  options?: Parameters<ReturnType<typeof client.v1.matters>['holds']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/matters/{matterId}/holds', params, keyArgs] as const
}

export function getV1MattersMatterIdHoldsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.matters>['holds']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.matters>['holds']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.matters>[0],
  options?: Parameters<ReturnType<typeof client.v1.matters>['holds']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.matters>['holds']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1MattersMatterIdHoldsQueryKey>
  >({
    queryKey: getV1MattersMatterIdHoldsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .matters(params)
        .holds.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1MattersMatterIdHolds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.matters>['holds']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.matters>['holds']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.matters>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.matters>['holds']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1MattersMatterIdHoldsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.matters>['holds']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1MattersMatterIdHoldsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1MattersMatterIdHolds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.matters>['holds']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.matters>['holds']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.matters>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.matters>['holds']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1MattersMatterIdHoldsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.matters>['holds']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1MattersMatterIdHoldsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1MattersMatterIdHoldsMutationKey() {
  return ['v1', '/v1/matters/{matterId}/holds', 'POST'] as const
}

export function getPostV1MattersMatterIdHoldsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.matters>['holds']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.matters>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.matters>['holds']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.matters>['holds']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.matters>['holds']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1MattersMatterIdHoldsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.matters(params).holds.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1MattersMatterIdHolds<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.matters>['holds']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.matters>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.matters>['holds']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.matters>['holds']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.matters>['holds']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1MattersMatterIdHoldsMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1MattersMatterIdHoldsHoldIdQueryKey(
  params: Parameters<typeof client.v1.matters>[0],
  params2: Parameters<ReturnType<typeof client.v1.matters>['holds']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.matters>['holds']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/matters/{matterId}/holds/{holdId}', params, params2, keyArgs] as const
}

export function getV1MattersMatterIdHoldsHoldIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['holds']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['holds']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.matters>[0],
  params2: Parameters<ReturnType<typeof client.v1.matters>['holds']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.matters>['holds']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['holds']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1MattersMatterIdHoldsHoldIdQueryKey>
  >({
    queryKey: getV1MattersMatterIdHoldsHoldIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .matters(params)
        .holds(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1MattersMatterIdHoldsHoldId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['holds']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['holds']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.matters>[0],
  params2: Parameters<ReturnType<typeof client.v1.matters>['holds']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['holds']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1MattersMatterIdHoldsHoldIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.matters>['holds']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1MattersMatterIdHoldsHoldIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1MattersMatterIdHoldsHoldId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['holds']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['holds']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.matters>[0],
  params2: Parameters<ReturnType<typeof client.v1.matters>['holds']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['holds']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1MattersMatterIdHoldsHoldIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.matters>['holds']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1MattersMatterIdHoldsHoldIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV1MattersMatterIdHoldsHoldIdMutationKey() {
  return ['v1', '/v1/matters/{matterId}/holds/{holdId}', 'PUT'] as const
}

export function getPutV1MattersMatterIdHoldsHoldIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['holds']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.matters>[0],
  params2: Parameters<ReturnType<typeof client.v1.matters>['holds']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['holds']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.v1.matters>['holds']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v1.matters>['holds']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1MattersMatterIdHoldsHoldIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.matters(params).holds(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1MattersMatterIdHoldsHoldId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['holds']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.matters>[0],
  params2: Parameters<ReturnType<typeof client.v1.matters>['holds']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['holds']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.v1.matters>['holds']>['put']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.v1.matters>['holds']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1MattersMatterIdHoldsHoldIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1MattersMatterIdHoldsHoldIdMutationKey() {
  return ['v1', '/v1/matters/{matterId}/holds/{holdId}', 'DELETE'] as const
}

export function getDeleteV1MattersMatterIdHoldsHoldIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['holds']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.matters>[0],
  params2: Parameters<ReturnType<typeof client.v1.matters>['holds']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['holds']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.v1.matters>['holds']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v1.matters>['holds']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1MattersMatterIdHoldsHoldIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.matters(params).holds(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1MattersMatterIdHoldsHoldId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['holds']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.matters>[0],
  params2: Parameters<ReturnType<typeof client.v1.matters>['holds']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['holds']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.v1.matters>['holds']>['delete']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v1.matters>['holds']>['delete']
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
  const mutationDefaults = getDeleteV1MattersMatterIdHoldsHoldIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1MattersMatterIdHoldsHoldIdAccountsQueryKey(
  params: Parameters<typeof client.v1.matters>[0],
  params2: Parameters<ReturnType<typeof client.v1.matters>['holds']>[0],
) {
  return ['v1', '/v1/matters/{matterId}/holds/{holdId}/accounts', params, params2] as const
}

export function getV1MattersMatterIdHoldsHoldIdAccountsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['holds']>['accounts']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['holds']>['accounts']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.matters>[0],
  params2: Parameters<ReturnType<typeof client.v1.matters>['holds']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.matters>['holds']>['accounts']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['holds']>['accounts']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1MattersMatterIdHoldsHoldIdAccountsQueryKey>
  >({
    queryKey: getV1MattersMatterIdHoldsHoldIdAccountsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .matters(params)
        .holds(params2)
        .accounts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1MattersMatterIdHoldsHoldIdAccounts<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['holds']>['accounts']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['holds']>['accounts']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.matters>[0],
  params2: Parameters<ReturnType<typeof client.v1.matters>['holds']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['holds']>['accounts']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1MattersMatterIdHoldsHoldIdAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.matters>['holds']>['accounts']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1MattersMatterIdHoldsHoldIdAccountsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1MattersMatterIdHoldsHoldIdAccounts<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['holds']>['accounts']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['holds']>['accounts']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.matters>[0],
  params2: Parameters<ReturnType<typeof client.v1.matters>['holds']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['holds']>['accounts']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1MattersMatterIdHoldsHoldIdAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.matters>['holds']>['accounts']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1MattersMatterIdHoldsHoldIdAccountsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1MattersMatterIdHoldsHoldIdAccountsMutationKey() {
  return ['v1', '/v1/matters/{matterId}/holds/{holdId}/accounts', 'POST'] as const
}

export function getPostV1MattersMatterIdHoldsHoldIdAccountsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['holds']>['accounts']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.matters>[0],
  params2: Parameters<ReturnType<typeof client.v1.matters>['holds']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['holds']>['accounts']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v1.matters>['holds']>['accounts']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.matters>['holds']>['accounts']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1MattersMatterIdHoldsHoldIdAccountsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .matters(params)
        .holds(params2)
        .accounts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1MattersMatterIdHoldsHoldIdAccounts<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['holds']>['accounts']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.matters>[0],
  params2: Parameters<ReturnType<typeof client.v1.matters>['holds']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.matters>['holds']>['accounts']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.v1.matters>['holds']>['accounts']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v1.matters>['holds']>['accounts']['post']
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
  const mutationDefaults = getPostV1MattersMatterIdHoldsHoldIdAccountsMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1MattersMatterIdHoldsHoldIdAccountsAccountIdMutationKey() {
  return ['v1', '/v1/matters/{matterId}/holds/{holdId}/accounts/{accountId}', 'DELETE'] as const
}

export function getDeleteV1MattersMatterIdHoldsHoldIdAccountsAccountIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['holds']>['accounts']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.matters>[0],
  params2: Parameters<ReturnType<typeof client.v1.matters>['holds']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.matters>['holds']>['accounts']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.matters>['holds']>['accounts']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['holds']>['accounts']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['holds']>['accounts']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1MattersMatterIdHoldsHoldIdAccountsAccountIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .matters(params)
        .holds(params2)
        .accounts(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1MattersMatterIdHoldsHoldIdAccountsAccountId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['holds']>['accounts']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.matters>[0],
  params2: Parameters<ReturnType<typeof client.v1.matters>['holds']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.matters>['holds']>['accounts']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.matters>['holds']>['accounts']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.matters>['holds']>['accounts']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.matters>['holds']>['accounts']
            >['delete']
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
  const mutationDefaults = getDeleteV1MattersMatterIdHoldsHoldIdAccountsAccountIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1MattersMatterIdSavedQueriesQueryKey(
  params: Parameters<typeof client.v1.matters>[0],
  options?: Parameters<ReturnType<typeof client.v1.matters>['savedQueries']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/matters/{matterId}/savedQueries', params, keyArgs] as const
}

export function getV1MattersMatterIdSavedQueriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.matters>['savedQueries']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.matters>['savedQueries']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.matters>[0],
  options?: Parameters<ReturnType<typeof client.v1.matters>['savedQueries']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.matters>['savedQueries']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1MattersMatterIdSavedQueriesQueryKey>
  >({
    queryKey: getV1MattersMatterIdSavedQueriesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .matters(params)
        .savedQueries.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1MattersMatterIdSavedQueries<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.matters>['savedQueries']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.matters>['savedQueries']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.matters>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.matters>['savedQueries']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1MattersMatterIdSavedQueriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.matters>['savedQueries']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1MattersMatterIdSavedQueriesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1MattersMatterIdSavedQueries<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.matters>['savedQueries']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.matters>['savedQueries']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.matters>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.matters>['savedQueries']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1MattersMatterIdSavedQueriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.matters>['savedQueries']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1MattersMatterIdSavedQueriesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1MattersMatterIdSavedQueriesMutationKey() {
  return ['v1', '/v1/matters/{matterId}/savedQueries', 'POST'] as const
}

export function getPostV1MattersMatterIdSavedQueriesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.matters>['savedQueries']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.matters>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.matters>['savedQueries']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.matters>['savedQueries']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.matters>['savedQueries']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1MattersMatterIdSavedQueriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.matters(params).savedQueries.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1MattersMatterIdSavedQueries<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.matters>['savedQueries']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.matters>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.matters>['savedQueries']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.matters>['savedQueries']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.matters>['savedQueries']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1MattersMatterIdSavedQueriesMutationOptions<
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

export function getV1MattersMatterIdSavedQueriesSavedQueryIdQueryKey(
  params: Parameters<typeof client.v1.matters>[0],
  params2: Parameters<ReturnType<typeof client.v1.matters>['savedQueries']>[0],
) {
  return ['v1', '/v1/matters/{matterId}/savedQueries/{savedQueryId}', params, params2] as const
}

export function getV1MattersMatterIdSavedQueriesSavedQueryIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['savedQueries']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['savedQueries']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.matters>[0],
  params2: Parameters<ReturnType<typeof client.v1.matters>['savedQueries']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.matters>['savedQueries']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['savedQueries']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1MattersMatterIdSavedQueriesSavedQueryIdQueryKey>
  >({
    queryKey: getV1MattersMatterIdSavedQueriesSavedQueryIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .matters(params)
        .savedQueries(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1MattersMatterIdSavedQueriesSavedQueryId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['savedQueries']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['savedQueries']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.matters>[0],
  params2: Parameters<ReturnType<typeof client.v1.matters>['savedQueries']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['savedQueries']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1MattersMatterIdSavedQueriesSavedQueryIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.matters>['savedQueries']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1MattersMatterIdSavedQueriesSavedQueryIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1MattersMatterIdSavedQueriesSavedQueryId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['savedQueries']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['savedQueries']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.matters>[0],
  params2: Parameters<ReturnType<typeof client.v1.matters>['savedQueries']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['savedQueries']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1MattersMatterIdSavedQueriesSavedQueryIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.matters>['savedQueries']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1MattersMatterIdSavedQueriesSavedQueryIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV1MattersMatterIdSavedQueriesSavedQueryIdMutationKey() {
  return ['v1', '/v1/matters/{matterId}/savedQueries/{savedQueryId}', 'DELETE'] as const
}

export function getDeleteV1MattersMatterIdSavedQueriesSavedQueryIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['savedQueries']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.matters>[0],
  params2: Parameters<ReturnType<typeof client.v1.matters>['savedQueries']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['savedQueries']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v1.matters>['savedQueries']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.matters>['savedQueries']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1MattersMatterIdSavedQueriesSavedQueryIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .matters(params)
        .savedQueries(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1MattersMatterIdSavedQueriesSavedQueryId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['savedQueries']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.matters>[0],
  params2: Parameters<ReturnType<typeof client.v1.matters>['savedQueries']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.matters>['savedQueries']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.v1.matters>['savedQueries']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v1.matters>['savedQueries']>['delete']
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
  const mutationDefaults = getDeleteV1MattersMatterIdSavedQueriesSavedQueryIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1NameQueryKey(
  params: Parameters<typeof client.v1>[0],
  options?: Parameters<ReturnType<typeof client.v1>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/{name}', params, keyArgs] as const
}

export function getV1NameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1>[0],
  options?: Parameters<ReturnType<typeof client.v1>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v1>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1NameQueryKey>
  >({
    queryKey: getV1NameQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1Name<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<ReturnType<typeof client.v1>['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1NameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1NameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Name<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<ReturnType<typeof client.v1>['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1NameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1NameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteV1NameMutationKey() {
  return ['v1', '/v1/{name}', 'DELETE'] as const
}

export function getDeleteV1NameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v1>['delete']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1NameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1NameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
