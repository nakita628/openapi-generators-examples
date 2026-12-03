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

export function getApisKey() {
  return ['apis'] as const
}

export function getApisBatchV1IndexQueryKey() {
  return ['apis', '/apis/batch/v1/'] as const
}

export function getApisBatchV1IndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.apis.batch.v1.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.apis.batch.v1.get>>['error'], null>,
>(options?: Parameters<typeof client.apis.batch.v1.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.apis.batch.v1.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApisBatchV1IndexQueryKey>
  >({
    queryKey: getApisBatchV1IndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis.batch.v1.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApisBatchV1Index<
  TData = Extract<Awaited<ReturnType<typeof client.apis.batch.v1.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.apis.batch.v1.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.apis.batch.v1.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApisBatchV1IndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.apis.batch.v1.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApisBatchV1IndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApisBatchV1Index<
  TData = Extract<Awaited<ReturnType<typeof client.apis.batch.v1.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.apis.batch.v1.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.apis.batch.v1.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApisBatchV1IndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.apis.batch.v1.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApisBatchV1IndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApisBatchV1CronjobsQueryKey() {
  return ['apis', '/apis/batch/v1/cronjobs'] as const
}

export function getApisBatchV1CronjobsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.apis.batch.v1.cronjobs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.apis.batch.v1.cronjobs.get>>['error'], null>,
>(options?: Parameters<typeof client.apis.batch.v1.cronjobs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.apis.batch.v1.cronjobs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApisBatchV1CronjobsQueryKey>
  >({
    queryKey: getApisBatchV1CronjobsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis.batch.v1.cronjobs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApisBatchV1Cronjobs<
  TData = Extract<
    Awaited<ReturnType<typeof client.apis.batch.v1.cronjobs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.apis.batch.v1.cronjobs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.apis.batch.v1.cronjobs.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisBatchV1CronjobsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.apis.batch.v1.cronjobs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApisBatchV1CronjobsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApisBatchV1Cronjobs<
  TData = Extract<
    Awaited<ReturnType<typeof client.apis.batch.v1.cronjobs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.apis.batch.v1.cronjobs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.apis.batch.v1.cronjobs.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisBatchV1CronjobsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.apis.batch.v1.cronjobs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApisBatchV1CronjobsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApisBatchV1JobsQueryKey() {
  return ['apis', '/apis/batch/v1/jobs'] as const
}

export function getApisBatchV1JobsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.apis.batch.v1.jobs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.apis.batch.v1.jobs.get>>['error'], null>,
>(options?: Parameters<typeof client.apis.batch.v1.jobs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.apis.batch.v1.jobs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApisBatchV1JobsQueryKey>
  >({
    queryKey: getApisBatchV1JobsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis.batch.v1.jobs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApisBatchV1Jobs<
  TData = Extract<
    Awaited<ReturnType<typeof client.apis.batch.v1.jobs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.apis.batch.v1.jobs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.apis.batch.v1.jobs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApisBatchV1JobsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.apis.batch.v1.jobs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApisBatchV1JobsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApisBatchV1Jobs<
  TData = Extract<
    Awaited<ReturnType<typeof client.apis.batch.v1.jobs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.apis.batch.v1.jobs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.apis.batch.v1.jobs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApisBatchV1JobsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.apis.batch.v1.jobs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApisBatchV1JobsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApisBatchV1NamespacesNamespaceCronjobsQueryKey(
  params: Parameters<typeof client.apis.batch.v1.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apis', '/apis/batch/v1/namespaces/{namespace}/cronjobs', params, keyArgs] as const
}

export function getApisBatchV1NamespacesNamespaceCronjobsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.batch.v1.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisBatchV1NamespacesNamespaceCronjobsQueryKey>
  >({
    queryKey: getApisBatchV1NamespacesNamespaceCronjobsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis.batch.v1
        .namespaces(params)
        .cronjobs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisBatchV1NamespacesNamespaceCronjobs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.batch.v1.namespaces>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisBatchV1NamespacesNamespaceCronjobsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisBatchV1NamespacesNamespaceCronjobsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisBatchV1NamespacesNamespaceCronjobs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.batch.v1.namespaces>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisBatchV1NamespacesNamespaceCronjobsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisBatchV1NamespacesNamespaceCronjobsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApisBatchV1NamespacesNamespaceCronjobsMutationKey() {
  return ['apis', '/apis/batch/v1/namespaces/{namespace}/cronjobs', 'POST'] as const
}

export function getPostApisBatchV1NamespacesNamespaceCronjobsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.apis.batch.v1.namespaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApisBatchV1NamespacesNamespaceCronjobsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis.batch.v1
        .namespaces(params)
        .cronjobs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApisBatchV1NamespacesNamespaceCronjobs<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apis.batch.v1.namespaces>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']['post']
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
  const mutationDefaults = getPostApisBatchV1NamespacesNamespaceCronjobsMutationOptions<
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

export function getDeleteApisBatchV1NamespacesNamespaceCronjobsMutationKey() {
  return ['apis', '/apis/batch/v1/namespaces/{namespace}/cronjobs', 'DELETE'] as const
}

export function getDeleteApisBatchV1NamespacesNamespaceCronjobsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.apis.batch.v1.namespaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']['delete']>[0]
      options?: Parameters<
        ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApisBatchV1NamespacesNamespaceCronjobsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis.batch.v1
        .namespaces(params)
        .cronjobs.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisBatchV1NamespacesNamespaceCronjobs<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apis.batch.v1.namespaces>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']['delete']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']['delete']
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
  const mutationDefaults = getDeleteApisBatchV1NamespacesNamespaceCronjobsMutationOptions<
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

export function getApisBatchV1NamespacesNamespaceCronjobsNameQueryKey(
  params: Parameters<typeof client.apis.batch.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>[0],
) {
  return ['apis', '/apis/batch/v1/namespaces/{namespace}/cronjobs/{name}', params, params2] as const
}

export function getApisBatchV1NamespacesNamespaceCronjobsNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.batch.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisBatchV1NamespacesNamespaceCronjobsNameQueryKey>
  >({
    queryKey: getApisBatchV1NamespacesNamespaceCronjobsNameQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis.batch.v1
        .namespaces(params)
        .cronjobs(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisBatchV1NamespacesNamespaceCronjobsName<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.batch.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisBatchV1NamespacesNamespaceCronjobsNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisBatchV1NamespacesNamespaceCronjobsNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisBatchV1NamespacesNamespaceCronjobsName<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.batch.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisBatchV1NamespacesNamespaceCronjobsNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisBatchV1NamespacesNamespaceCronjobsNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApisBatchV1NamespacesNamespaceCronjobsNameMutationKey() {
  return ['apis', '/apis/batch/v1/namespaces/{namespace}/cronjobs/{name}', 'PUT'] as const
}

export function getPutApisBatchV1NamespacesNamespaceCronjobsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apis.batch.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApisBatchV1NamespacesNamespaceCronjobsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis.batch.v1
        .namespaces(params)
        .cronjobs(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApisBatchV1NamespacesNamespaceCronjobsName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apis.batch.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['put']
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
  const mutationDefaults = getPutApisBatchV1NamespacesNamespaceCronjobsNameMutationOptions<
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

export function getDeleteApisBatchV1NamespacesNamespaceCronjobsNameMutationKey() {
  return ['apis', '/apis/batch/v1/namespaces/{namespace}/cronjobs/{name}', 'DELETE'] as const
}

export function getDeleteApisBatchV1NamespacesNamespaceCronjobsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apis.batch.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApisBatchV1NamespacesNamespaceCronjobsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis.batch.v1
        .namespaces(params)
        .cronjobs(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisBatchV1NamespacesNamespaceCronjobsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apis.batch.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['delete']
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
  const mutationDefaults = getDeleteApisBatchV1NamespacesNamespaceCronjobsNameMutationOptions<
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

export function getPatchApisBatchV1NamespacesNamespaceCronjobsNameMutationKey() {
  return ['apis', '/apis/batch/v1/namespaces/{namespace}/cronjobs/{name}', 'PATCH'] as const
}

export function getPatchApisBatchV1NamespacesNamespaceCronjobsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apis.batch.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApisBatchV1NamespacesNamespaceCronjobsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis.batch.v1
        .namespaces(params)
        .cronjobs(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApisBatchV1NamespacesNamespaceCronjobsName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apis.batch.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['patch']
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
  const mutationDefaults = getPatchApisBatchV1NamespacesNamespaceCronjobsNameMutationOptions<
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

export function getApisBatchV1NamespacesNamespaceCronjobsNameStatusQueryKey(
  params: Parameters<typeof client.apis.batch.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>[0],
) {
  return [
    'apis',
    '/apis/batch/v1/namespaces/{namespace}/cronjobs/{name}/status',
    params,
    params2,
  ] as const
}

export function getApisBatchV1NamespacesNamespaceCronjobsNameStatusQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['status']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.batch.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['status']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']
          >['status']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisBatchV1NamespacesNamespaceCronjobsNameStatusQueryKey>
  >({
    queryKey: getApisBatchV1NamespacesNamespaceCronjobsNameStatusQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis.batch.v1
        .namespaces(params)
        .cronjobs(params2)
        .status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisBatchV1NamespacesNamespaceCronjobsNameStatus<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['status']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.batch.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']
              >['status']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisBatchV1NamespacesNamespaceCronjobsNameStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['status']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisBatchV1NamespacesNamespaceCronjobsNameStatusQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisBatchV1NamespacesNamespaceCronjobsNameStatus<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['status']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.batch.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']
              >['status']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisBatchV1NamespacesNamespaceCronjobsNameStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['status']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisBatchV1NamespacesNamespaceCronjobsNameStatusQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApisBatchV1NamespacesNamespaceCronjobsNameStatusMutationKey() {
  return ['apis', '/apis/batch/v1/namespaces/{namespace}/cronjobs/{name}/status', 'PUT'] as const
}

export function getPutApisBatchV1NamespacesNamespaceCronjobsNameStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['status']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apis.batch.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']
          >['status']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['status']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['status']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApisBatchV1NamespacesNamespaceCronjobsNameStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis.batch.v1
        .namespaces(params)
        .cronjobs(params2)
        .status.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApisBatchV1NamespacesNamespaceCronjobsNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>['status']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apis.batch.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']
              >['status']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']
            >['status']['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']
            >['status']['put']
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
  const mutationDefaults = getPutApisBatchV1NamespacesNamespaceCronjobsNameStatusMutationOptions<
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

export function getPatchApisBatchV1NamespacesNamespaceCronjobsNameStatusMutationKey() {
  return ['apis', '/apis/batch/v1/namespaces/{namespace}/cronjobs/{name}/status', 'PATCH'] as const
}

export function getPatchApisBatchV1NamespacesNamespaceCronjobsNameStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']
        >['status']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apis.batch.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']
          >['status']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']
        >['status']['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']
        >['status']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApisBatchV1NamespacesNamespaceCronjobsNameStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis.batch.v1
        .namespaces(params)
        .cronjobs(params2)
        .status.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApisBatchV1NamespacesNamespaceCronjobsNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']
        >['status']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apis.batch.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']
              >['status']['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']
            >['status']['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.apis.batch.v1.namespaces>['cronjobs']
            >['status']['patch']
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
  const mutationDefaults = getPatchApisBatchV1NamespacesNamespaceCronjobsNameStatusMutationOptions<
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

export function getApisBatchV1NamespacesNamespaceJobsQueryKey(
  params: Parameters<typeof client.apis.batch.v1.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['apis', '/apis/batch/v1/namespaces/{namespace}/jobs', params, keyArgs] as const
}

export function getApisBatchV1NamespacesNamespaceJobsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.batch.v1.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisBatchV1NamespacesNamespaceJobsQueryKey>
  >({
    queryKey: getApisBatchV1NamespacesNamespaceJobsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis.batch.v1
        .namespaces(params)
        .jobs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisBatchV1NamespacesNamespaceJobs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.batch.v1.namespaces>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisBatchV1NamespacesNamespaceJobsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisBatchV1NamespacesNamespaceJobsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisBatchV1NamespacesNamespaceJobs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.batch.v1.namespaces>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisBatchV1NamespacesNamespaceJobsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisBatchV1NamespacesNamespaceJobsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApisBatchV1NamespacesNamespaceJobsMutationKey() {
  return ['apis', '/apis/batch/v1/namespaces/{namespace}/jobs', 'POST'] as const
}

export function getPostApisBatchV1NamespacesNamespaceJobsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.apis.batch.v1.namespaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']['post']>[0]
      options?: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApisBatchV1NamespacesNamespaceJobsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis.batch.v1.namespaces(params).jobs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApisBatchV1NamespacesNamespaceJobs<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apis.batch.v1.namespaces>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']['post']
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
  const mutationDefaults = getPostApisBatchV1NamespacesNamespaceJobsMutationOptions<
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

export function getDeleteApisBatchV1NamespacesNamespaceJobsMutationKey() {
  return ['apis', '/apis/batch/v1/namespaces/{namespace}/jobs', 'DELETE'] as const
}

export function getDeleteApisBatchV1NamespacesNamespaceJobsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.apis.batch.v1.namespaces>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApisBatchV1NamespacesNamespaceJobsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis.batch.v1
        .namespaces(params)
        .jobs.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisBatchV1NamespacesNamespaceJobs<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apis.batch.v1.namespaces>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']['delete']>[0]
          options?: Parameters<
            ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']['delete']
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
  const mutationDefaults = getDeleteApisBatchV1NamespacesNamespaceJobsMutationOptions<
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

export function getApisBatchV1NamespacesNamespaceJobsNameQueryKey(
  params: Parameters<typeof client.apis.batch.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>[0],
) {
  return ['apis', '/apis/batch/v1/namespaces/{namespace}/jobs/{name}', params, params2] as const
}

export function getApisBatchV1NamespacesNamespaceJobsNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.batch.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisBatchV1NamespacesNamespaceJobsNameQueryKey>
  >({
    queryKey: getApisBatchV1NamespacesNamespaceJobsNameQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis.batch.v1
        .namespaces(params)
        .jobs(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisBatchV1NamespacesNamespaceJobsName<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.batch.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisBatchV1NamespacesNamespaceJobsNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisBatchV1NamespacesNamespaceJobsNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisBatchV1NamespacesNamespaceJobsName<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.batch.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisBatchV1NamespacesNamespaceJobsNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisBatchV1NamespacesNamespaceJobsNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApisBatchV1NamespacesNamespaceJobsNameMutationKey() {
  return ['apis', '/apis/batch/v1/namespaces/{namespace}/jobs/{name}', 'PUT'] as const
}

export function getPutApisBatchV1NamespacesNamespaceJobsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apis.batch.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApisBatchV1NamespacesNamespaceJobsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis.batch.v1
        .namespaces(params)
        .jobs(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApisBatchV1NamespacesNamespaceJobsName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apis.batch.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['put']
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
  const mutationDefaults = getPutApisBatchV1NamespacesNamespaceJobsNameMutationOptions<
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

export function getDeleteApisBatchV1NamespacesNamespaceJobsNameMutationKey() {
  return ['apis', '/apis/batch/v1/namespaces/{namespace}/jobs/{name}', 'DELETE'] as const
}

export function getDeleteApisBatchV1NamespacesNamespaceJobsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apis.batch.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApisBatchV1NamespacesNamespaceJobsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis.batch.v1
        .namespaces(params)
        .jobs(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApisBatchV1NamespacesNamespaceJobsName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apis.batch.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['delete']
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
  const mutationDefaults = getDeleteApisBatchV1NamespacesNamespaceJobsNameMutationOptions<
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

export function getPatchApisBatchV1NamespacesNamespaceJobsNameMutationKey() {
  return ['apis', '/apis/batch/v1/namespaces/{namespace}/jobs/{name}', 'PATCH'] as const
}

export function getPatchApisBatchV1NamespacesNamespaceJobsNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apis.batch.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApisBatchV1NamespacesNamespaceJobsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis.batch.v1
        .namespaces(params)
        .jobs(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApisBatchV1NamespacesNamespaceJobsName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apis.batch.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['patch']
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
  const mutationDefaults = getPatchApisBatchV1NamespacesNamespaceJobsNameMutationOptions<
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

export function getApisBatchV1NamespacesNamespaceJobsNameStatusQueryKey(
  params: Parameters<typeof client.apis.batch.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>[0],
) {
  return [
    'apis',
    '/apis/batch/v1/namespaces/{namespace}/jobs/{name}/status',
    params,
    params2,
  ] as const
}

export function getApisBatchV1NamespacesNamespaceJobsNameStatusQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['status']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.batch.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['status']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['status']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisBatchV1NamespacesNamespaceJobsNameStatusQueryKey>
  >({
    queryKey: getApisBatchV1NamespacesNamespaceJobsNameStatusQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis.batch.v1
        .namespaces(params)
        .jobs(params2)
        .status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisBatchV1NamespacesNamespaceJobsNameStatus<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['status']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.batch.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']
              >['status']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisBatchV1NamespacesNamespaceJobsNameStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['status']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisBatchV1NamespacesNamespaceJobsNameStatusQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisBatchV1NamespacesNamespaceJobsNameStatus<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['status']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.batch.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']
              >['status']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisBatchV1NamespacesNamespaceJobsNameStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['status']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisBatchV1NamespacesNamespaceJobsNameStatusQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApisBatchV1NamespacesNamespaceJobsNameStatusMutationKey() {
  return ['apis', '/apis/batch/v1/namespaces/{namespace}/jobs/{name}/status', 'PUT'] as const
}

export function getPutApisBatchV1NamespacesNamespaceJobsNameStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['status']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apis.batch.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['status']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['status']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['status']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApisBatchV1NamespacesNamespaceJobsNameStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis.batch.v1
        .namespaces(params)
        .jobs(params2)
        .status.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApisBatchV1NamespacesNamespaceJobsNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['status']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apis.batch.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']
              >['status']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['status']['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['status']['put']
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
  const mutationDefaults = getPutApisBatchV1NamespacesNamespaceJobsNameStatusMutationOptions<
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

export function getPatchApisBatchV1NamespacesNamespaceJobsNameStatusMutationKey() {
  return ['apis', '/apis/batch/v1/namespaces/{namespace}/jobs/{name}/status', 'PATCH'] as const
}

export function getPatchApisBatchV1NamespacesNamespaceJobsNameStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['status']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apis.batch.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['status']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['status']['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['status']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApisBatchV1NamespacesNamespaceJobsNameStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apis.batch.v1
        .namespaces(params)
        .jobs(params2)
        .status.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApisBatchV1NamespacesNamespaceJobsNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>['status']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.apis.batch.v1.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']
              >['status']['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']
            >['status']['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.apis.batch.v1.namespaces>['jobs']
            >['status']['patch']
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
  const mutationDefaults = getPatchApisBatchV1NamespacesNamespaceJobsNameStatusMutationOptions<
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

export function getApisBatchV1WatchCronjobsQueryKey() {
  return ['apis', '/apis/batch/v1/watch/cronjobs'] as const
}

export function getApisBatchV1WatchCronjobsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.apis.batch.v1.watch.cronjobs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.apis.batch.v1.watch.cronjobs.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.apis.batch.v1.watch.cronjobs.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.apis.batch.v1.watch.cronjobs.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisBatchV1WatchCronjobsQueryKey>
  >({
    queryKey: getApisBatchV1WatchCronjobsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis.batch.v1.watch.cronjobs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApisBatchV1WatchCronjobs<
  TData = Extract<
    Awaited<ReturnType<typeof client.apis.batch.v1.watch.cronjobs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.apis.batch.v1.watch.cronjobs.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.apis.batch.v1.watch.cronjobs.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisBatchV1WatchCronjobsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.apis.batch.v1.watch.cronjobs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApisBatchV1WatchCronjobsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApisBatchV1WatchCronjobs<
  TData = Extract<
    Awaited<ReturnType<typeof client.apis.batch.v1.watch.cronjobs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.apis.batch.v1.watch.cronjobs.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.apis.batch.v1.watch.cronjobs.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisBatchV1WatchCronjobsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.apis.batch.v1.watch.cronjobs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApisBatchV1WatchCronjobsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApisBatchV1WatchJobsQueryKey() {
  return ['apis', '/apis/batch/v1/watch/jobs'] as const
}

export function getApisBatchV1WatchJobsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.apis.batch.v1.watch.jobs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.apis.batch.v1.watch.jobs.get>>['error'], null>,
>(options?: Parameters<typeof client.apis.batch.v1.watch.jobs.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.apis.batch.v1.watch.jobs.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisBatchV1WatchJobsQueryKey>
  >({
    queryKey: getApisBatchV1WatchJobsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis.batch.v1.watch.jobs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApisBatchV1WatchJobs<
  TData = Extract<
    Awaited<ReturnType<typeof client.apis.batch.v1.watch.jobs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.apis.batch.v1.watch.jobs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.apis.batch.v1.watch.jobs.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisBatchV1WatchJobsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.apis.batch.v1.watch.jobs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApisBatchV1WatchJobsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApisBatchV1WatchJobs<
  TData = Extract<
    Awaited<ReturnType<typeof client.apis.batch.v1.watch.jobs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.apis.batch.v1.watch.jobs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.apis.batch.v1.watch.jobs.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisBatchV1WatchJobsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.apis.batch.v1.watch.jobs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApisBatchV1WatchJobsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApisBatchV1WatchNamespacesNamespaceCronjobsQueryKey(
  params: Parameters<typeof client.apis.batch.v1.watch.namespaces>[0],
) {
  return ['apis', '/apis/batch/v1/watch/namespaces/{namespace}/cronjobs', params] as const
}

export function getApisBatchV1WatchNamespacesNamespaceCronjobsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['cronjobs']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['cronjobs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.batch.v1.watch.namespaces>[0],
  options?: Parameters<
    ReturnType<typeof client.apis.batch.v1.watch.namespaces>['cronjobs']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['cronjobs']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisBatchV1WatchNamespacesNamespaceCronjobsQueryKey>
  >({
    queryKey: getApisBatchV1WatchNamespacesNamespaceCronjobsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis.batch.v1.watch
        .namespaces(params)
        .cronjobs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisBatchV1WatchNamespacesNamespaceCronjobs<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['cronjobs']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['cronjobs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.batch.v1.watch.namespaces>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['cronjobs']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisBatchV1WatchNamespacesNamespaceCronjobsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.apis.batch.v1.watch.namespaces>['cronjobs']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisBatchV1WatchNamespacesNamespaceCronjobsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisBatchV1WatchNamespacesNamespaceCronjobs<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['cronjobs']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['cronjobs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.batch.v1.watch.namespaces>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['cronjobs']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisBatchV1WatchNamespacesNamespaceCronjobsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.apis.batch.v1.watch.namespaces>['cronjobs']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisBatchV1WatchNamespacesNamespaceCronjobsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApisBatchV1WatchNamespacesNamespaceCronjobsNameQueryKey(
  params: Parameters<typeof client.apis.batch.v1.watch.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['cronjobs']>[0],
) {
  return [
    'apis',
    '/apis/batch/v1/watch/namespaces/{namespace}/cronjobs/{name}',
    params,
    params2,
  ] as const
}

export function getApisBatchV1WatchNamespacesNamespaceCronjobsNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['cronjobs']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['cronjobs']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.batch.v1.watch.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['cronjobs']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['cronjobs']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['cronjobs']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisBatchV1WatchNamespacesNamespaceCronjobsNameQueryKey>
  >({
    queryKey: getApisBatchV1WatchNamespacesNamespaceCronjobsNameQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis.batch.v1.watch
        .namespaces(params)
        .cronjobs(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisBatchV1WatchNamespacesNamespaceCronjobsName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['cronjobs']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['cronjobs']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.batch.v1.watch.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['cronjobs']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.apis.batch.v1.watch.namespaces>['cronjobs']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisBatchV1WatchNamespacesNamespaceCronjobsNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['cronjobs']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisBatchV1WatchNamespacesNamespaceCronjobsNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisBatchV1WatchNamespacesNamespaceCronjobsName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['cronjobs']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['cronjobs']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.batch.v1.watch.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['cronjobs']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.apis.batch.v1.watch.namespaces>['cronjobs']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisBatchV1WatchNamespacesNamespaceCronjobsNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['cronjobs']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisBatchV1WatchNamespacesNamespaceCronjobsNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApisBatchV1WatchNamespacesNamespaceJobsQueryKey(
  params: Parameters<typeof client.apis.batch.v1.watch.namespaces>[0],
) {
  return ['apis', '/apis/batch/v1/watch/namespaces/{namespace}/jobs', params] as const
}

export function getApisBatchV1WatchNamespacesNamespaceJobsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['jobs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['jobs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.batch.v1.watch.namespaces>[0],
  options?: Parameters<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['jobs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['jobs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisBatchV1WatchNamespacesNamespaceJobsQueryKey>
  >({
    queryKey: getApisBatchV1WatchNamespacesNamespaceJobsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis.batch.v1.watch
        .namespaces(params)
        .jobs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisBatchV1WatchNamespacesNamespaceJobs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['jobs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['jobs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.batch.v1.watch.namespaces>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['jobs']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisBatchV1WatchNamespacesNamespaceJobsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['jobs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisBatchV1WatchNamespacesNamespaceJobsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisBatchV1WatchNamespacesNamespaceJobs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['jobs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['jobs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.batch.v1.watch.namespaces>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['jobs']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisBatchV1WatchNamespacesNamespaceJobsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['jobs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisBatchV1WatchNamespacesNamespaceJobsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApisBatchV1WatchNamespacesNamespaceJobsNameQueryKey(
  params: Parameters<typeof client.apis.batch.v1.watch.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['jobs']>[0],
) {
  return [
    'apis',
    '/apis/batch/v1/watch/namespaces/{namespace}/jobs/{name}',
    params,
    params2,
  ] as const
}

export function getApisBatchV1WatchNamespacesNamespaceJobsNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['jobs']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['jobs']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.batch.v1.watch.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['jobs']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['jobs']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['jobs']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApisBatchV1WatchNamespacesNamespaceJobsNameQueryKey>
  >({
    queryKey: getApisBatchV1WatchNamespacesNamespaceJobsNameQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.apis.batch.v1.watch
        .namespaces(params)
        .jobs(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApisBatchV1WatchNamespacesNamespaceJobsName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['jobs']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['jobs']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.batch.v1.watch.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['jobs']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['jobs']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisBatchV1WatchNamespacesNamespaceJobsNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['jobs']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApisBatchV1WatchNamespacesNamespaceJobsNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApisBatchV1WatchNamespacesNamespaceJobsName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['jobs']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['jobs']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.apis.batch.v1.watch.namespaces>[0],
  params2: Parameters<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['jobs']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['jobs']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApisBatchV1WatchNamespacesNamespaceJobsNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.apis.batch.v1.watch.namespaces>['jobs']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApisBatchV1WatchNamespacesNamespaceJobsNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}
