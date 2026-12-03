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

export function get_20170829Key() {
  return ['2017-08-29'] as const
}

export function getPost20170829CertificatesMutationKey() {
  return ['2017-08-29', '/2017-08-29/certificates', 'POST'] as const
}

export function getPost20170829CertificatesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2017-08-29']['certificates']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2017-08-29']['certificates']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['2017-08-29']['certificates']['post']>[0]
      options?: Parameters<(typeof client)['2017-08-29']['certificates']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20170829CertificatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2017-08-29'].certificates.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20170829Certificates<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2017-08-29']['certificates']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2017-08-29']['certificates']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['2017-08-29']['certificates']['post']>[0]
          options?: Parameters<(typeof client)['2017-08-29']['certificates']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost20170829CertificatesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get20170829JobsIdQueryKey(
  params: Parameters<(typeof client)['2017-08-29']['jobs']>[0],
) {
  return ['2017-08-29', '/2017-08-29/jobs/{id}', params] as const
}

export function get20170829JobsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['jobs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['jobs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2017-08-29']['jobs']>[0],
  options?: Parameters<ReturnType<(typeof client)['2017-08-29']['jobs']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['jobs']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20170829JobsIdQueryKey>
  >({
    queryKey: get20170829JobsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2017-08-29']
        .jobs(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20170829JobsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['jobs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['jobs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2017-08-29']['jobs']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['jobs']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20170829JobsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2017-08-29']['jobs']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get20170829JobsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense20170829JobsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['jobs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['jobs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2017-08-29']['jobs']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['jobs']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20170829JobsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2017-08-29']['jobs']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get20170829JobsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDelete20170829JobsIdMutationKey() {
  return ['2017-08-29', '/2017-08-29/jobs/{id}', 'DELETE'] as const
}

export function getDelete20170829JobsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['jobs']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2017-08-29']['jobs']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['jobs']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['2017-08-29']['jobs']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['2017-08-29']['jobs']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete20170829JobsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2017-08-29'].jobs(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete20170829JobsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['jobs']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2017-08-29']['jobs']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['jobs']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['2017-08-29']['jobs']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client)['2017-08-29']['jobs']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDelete20170829JobsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get20170829JobsQueryKey(
  options?: Parameters<(typeof client)['2017-08-29']['jobs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2017-08-29', '/2017-08-29/jobs', keyArgs] as const
}

export function get20170829JobsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2017-08-29']['jobs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2017-08-29']['jobs']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['2017-08-29']['jobs']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2017-08-29']['jobs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20170829JobsQueryKey>
  >({
    queryKey: get20170829JobsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2017-08-29'].jobs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use20170829Jobs<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2017-08-29']['jobs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2017-08-29']['jobs']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2017-08-29']['jobs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20170829JobsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2017-08-29']['jobs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get20170829JobsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense20170829Jobs<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2017-08-29']['jobs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2017-08-29']['jobs']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2017-08-29']['jobs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20170829JobsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2017-08-29']['jobs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get20170829JobsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPost20170829JobsMutationKey() {
  return ['2017-08-29', '/2017-08-29/jobs', 'POST'] as const
}

export function getPost20170829JobsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2017-08-29']['jobs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2017-08-29']['jobs']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['2017-08-29']['jobs']['post']>[0]
      options?: Parameters<(typeof client)['2017-08-29']['jobs']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20170829JobsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2017-08-29'].jobs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20170829Jobs<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2017-08-29']['jobs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2017-08-29']['jobs']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['2017-08-29']['jobs']['post']>[0]
          options?: Parameters<(typeof client)['2017-08-29']['jobs']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost20170829JobsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get20170829JobTemplatesQueryKey(
  options?: Parameters<(typeof client)['2017-08-29']['jobTemplates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2017-08-29', '/2017-08-29/jobTemplates', keyArgs] as const
}

export function get20170829JobTemplatesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2017-08-29']['jobTemplates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2017-08-29']['jobTemplates']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['2017-08-29']['jobTemplates']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2017-08-29']['jobTemplates']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20170829JobTemplatesQueryKey>
  >({
    queryKey: get20170829JobTemplatesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2017-08-29'].jobTemplates.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use20170829JobTemplates<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2017-08-29']['jobTemplates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2017-08-29']['jobTemplates']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2017-08-29']['jobTemplates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20170829JobTemplatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2017-08-29']['jobTemplates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get20170829JobTemplatesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense20170829JobTemplates<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2017-08-29']['jobTemplates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2017-08-29']['jobTemplates']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2017-08-29']['jobTemplates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20170829JobTemplatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2017-08-29']['jobTemplates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get20170829JobTemplatesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPost20170829JobTemplatesMutationKey() {
  return ['2017-08-29', '/2017-08-29/jobTemplates', 'POST'] as const
}

export function getPost20170829JobTemplatesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2017-08-29']['jobTemplates']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2017-08-29']['jobTemplates']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['2017-08-29']['jobTemplates']['post']>[0]
      options?: Parameters<(typeof client)['2017-08-29']['jobTemplates']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20170829JobTemplatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2017-08-29'].jobTemplates.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20170829JobTemplates<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2017-08-29']['jobTemplates']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2017-08-29']['jobTemplates']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['2017-08-29']['jobTemplates']['post']>[0]
          options?: Parameters<(typeof client)['2017-08-29']['jobTemplates']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost20170829JobTemplatesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get20170829PresetsQueryKey(
  options?: Parameters<(typeof client)['2017-08-29']['presets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2017-08-29', '/2017-08-29/presets', keyArgs] as const
}

export function get20170829PresetsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2017-08-29']['presets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2017-08-29']['presets']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['2017-08-29']['presets']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2017-08-29']['presets']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20170829PresetsQueryKey>
  >({
    queryKey: get20170829PresetsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2017-08-29'].presets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use20170829Presets<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2017-08-29']['presets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2017-08-29']['presets']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2017-08-29']['presets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20170829PresetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2017-08-29']['presets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get20170829PresetsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense20170829Presets<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2017-08-29']['presets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2017-08-29']['presets']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2017-08-29']['presets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20170829PresetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2017-08-29']['presets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get20170829PresetsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPost20170829PresetsMutationKey() {
  return ['2017-08-29', '/2017-08-29/presets', 'POST'] as const
}

export function getPost20170829PresetsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2017-08-29']['presets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2017-08-29']['presets']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['2017-08-29']['presets']['post']>[0]
      options?: Parameters<(typeof client)['2017-08-29']['presets']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20170829PresetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2017-08-29'].presets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20170829Presets<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2017-08-29']['presets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2017-08-29']['presets']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['2017-08-29']['presets']['post']>[0]
          options?: Parameters<(typeof client)['2017-08-29']['presets']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost20170829PresetsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get20170829QueuesQueryKey(
  options?: Parameters<(typeof client)['2017-08-29']['queues']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2017-08-29', '/2017-08-29/queues', keyArgs] as const
}

export function get20170829QueuesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2017-08-29']['queues']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2017-08-29']['queues']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['2017-08-29']['queues']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2017-08-29']['queues']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20170829QueuesQueryKey>
  >({
    queryKey: get20170829QueuesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2017-08-29'].queues.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use20170829Queues<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2017-08-29']['queues']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2017-08-29']['queues']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2017-08-29']['queues']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20170829QueuesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2017-08-29']['queues']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get20170829QueuesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense20170829Queues<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2017-08-29']['queues']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2017-08-29']['queues']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2017-08-29']['queues']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20170829QueuesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2017-08-29']['queues']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get20170829QueuesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPost20170829QueuesMutationKey() {
  return ['2017-08-29', '/2017-08-29/queues', 'POST'] as const
}

export function getPost20170829QueuesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2017-08-29']['queues']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2017-08-29']['queues']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['2017-08-29']['queues']['post']>[0]
      options?: Parameters<(typeof client)['2017-08-29']['queues']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20170829QueuesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2017-08-29'].queues.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20170829Queues<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2017-08-29']['queues']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2017-08-29']['queues']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['2017-08-29']['queues']['post']>[0]
          options?: Parameters<(typeof client)['2017-08-29']['queues']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost20170829QueuesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get20170829JobTemplatesNameQueryKey(
  params: Parameters<(typeof client)['2017-08-29']['jobTemplates']>[0],
) {
  return ['2017-08-29', '/2017-08-29/jobTemplates/{name}', params] as const
}

export function get20170829JobTemplatesNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['jobTemplates']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['jobTemplates']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2017-08-29']['jobTemplates']>[0],
  options?: Parameters<ReturnType<(typeof client)['2017-08-29']['jobTemplates']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['jobTemplates']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20170829JobTemplatesNameQueryKey>
  >({
    queryKey: get20170829JobTemplatesNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2017-08-29']
        .jobTemplates(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20170829JobTemplatesName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['jobTemplates']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['jobTemplates']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2017-08-29']['jobTemplates']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['jobTemplates']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20170829JobTemplatesNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2017-08-29']['jobTemplates']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20170829JobTemplatesNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20170829JobTemplatesName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['jobTemplates']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['jobTemplates']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2017-08-29']['jobTemplates']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['jobTemplates']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20170829JobTemplatesNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2017-08-29']['jobTemplates']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20170829JobTemplatesNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPut20170829JobTemplatesNameMutationKey() {
  return ['2017-08-29', '/2017-08-29/jobTemplates/{name}', 'PUT'] as const
}

export function getPut20170829JobTemplatesNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['jobTemplates']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2017-08-29']['jobTemplates']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['jobTemplates']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['2017-08-29']['jobTemplates']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['2017-08-29']['jobTemplates']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPut20170829JobTemplatesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2017-08-29'].jobTemplates(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePut20170829JobTemplatesName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['jobTemplates']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2017-08-29']['jobTemplates']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['jobTemplates']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['2017-08-29']['jobTemplates']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client)['2017-08-29']['jobTemplates']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPut20170829JobTemplatesNameMutationOptions<TError, TOnMutateResult>(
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

export function getDelete20170829JobTemplatesNameMutationKey() {
  return ['2017-08-29', '/2017-08-29/jobTemplates/{name}', 'DELETE'] as const
}

export function getDelete20170829JobTemplatesNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2017-08-29']['jobTemplates']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2017-08-29']['jobTemplates']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['jobTemplates']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['2017-08-29']['jobTemplates']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['2017-08-29']['jobTemplates']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete20170829JobTemplatesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2017-08-29'].jobTemplates(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete20170829JobTemplatesName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2017-08-29']['jobTemplates']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2017-08-29']['jobTemplates']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['jobTemplates']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['2017-08-29']['jobTemplates']>['delete']>[0]
          options?: Parameters<
            ReturnType<(typeof client)['2017-08-29']['jobTemplates']>['delete']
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
  const mutationDefaults = getDelete20170829JobTemplatesNameMutationOptions<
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

export function get20170829PolicyQueryKey() {
  return ['2017-08-29', '/2017-08-29/policy'] as const
}

export function get20170829PolicyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2017-08-29']['policy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2017-08-29']['policy']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['2017-08-29']['policy']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2017-08-29']['policy']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20170829PolicyQueryKey>
  >({
    queryKey: get20170829PolicyQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2017-08-29'].policy.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use20170829Policy<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2017-08-29']['policy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2017-08-29']['policy']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2017-08-29']['policy']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20170829PolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2017-08-29']['policy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get20170829PolicyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense20170829Policy<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2017-08-29']['policy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2017-08-29']['policy']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2017-08-29']['policy']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20170829PolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2017-08-29']['policy']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get20170829PolicyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPut20170829PolicyMutationKey() {
  return ['2017-08-29', '/2017-08-29/policy', 'PUT'] as const
}

export function getPut20170829PolicyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2017-08-29']['policy']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2017-08-29']['policy']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['2017-08-29']['policy']['put']>[0]
      options?: Parameters<(typeof client)['2017-08-29']['policy']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPut20170829PolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2017-08-29'].policy.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePut20170829Policy<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2017-08-29']['policy']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2017-08-29']['policy']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['2017-08-29']['policy']['put']>[0]
          options?: Parameters<(typeof client)['2017-08-29']['policy']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPut20170829PolicyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDelete20170829PolicyMutationKey() {
  return ['2017-08-29', '/2017-08-29/policy', 'DELETE'] as const
}

export function getDelete20170829PolicyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2017-08-29']['policy']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2017-08-29']['policy']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['2017-08-29']['policy']['delete']>[0]
      options?: Parameters<(typeof client)['2017-08-29']['policy']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete20170829PolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2017-08-29'].policy.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete20170829Policy<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2017-08-29']['policy']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2017-08-29']['policy']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client)['2017-08-29']['policy']['delete']>[0]
          options?: Parameters<(typeof client)['2017-08-29']['policy']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDelete20170829PolicyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get20170829PresetsNameQueryKey(
  params: Parameters<(typeof client)['2017-08-29']['presets']>[0],
) {
  return ['2017-08-29', '/2017-08-29/presets/{name}', params] as const
}

export function get20170829PresetsNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['presets']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['presets']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2017-08-29']['presets']>[0],
  options?: Parameters<ReturnType<(typeof client)['2017-08-29']['presets']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['presets']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20170829PresetsNameQueryKey>
  >({
    queryKey: get20170829PresetsNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2017-08-29']
        .presets(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20170829PresetsName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['presets']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['presets']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2017-08-29']['presets']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['presets']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20170829PresetsNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2017-08-29']['presets']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20170829PresetsNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20170829PresetsName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['presets']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['presets']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2017-08-29']['presets']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['presets']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20170829PresetsNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2017-08-29']['presets']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20170829PresetsNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPut20170829PresetsNameMutationKey() {
  return ['2017-08-29', '/2017-08-29/presets/{name}', 'PUT'] as const
}

export function getPut20170829PresetsNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['presets']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2017-08-29']['presets']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['presets']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['2017-08-29']['presets']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['2017-08-29']['presets']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPut20170829PresetsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2017-08-29'].presets(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePut20170829PresetsName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['presets']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2017-08-29']['presets']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['presets']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['2017-08-29']['presets']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client)['2017-08-29']['presets']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPut20170829PresetsNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDelete20170829PresetsNameMutationKey() {
  return ['2017-08-29', '/2017-08-29/presets/{name}', 'DELETE'] as const
}

export function getDelete20170829PresetsNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['presets']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2017-08-29']['presets']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['presets']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['2017-08-29']['presets']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['2017-08-29']['presets']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete20170829PresetsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2017-08-29'].presets(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete20170829PresetsName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['presets']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2017-08-29']['presets']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['presets']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['2017-08-29']['presets']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client)['2017-08-29']['presets']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDelete20170829PresetsNameMutationOptions<TError, TOnMutateResult>(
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

export function get20170829QueuesNameQueryKey(
  params: Parameters<(typeof client)['2017-08-29']['queues']>[0],
) {
  return ['2017-08-29', '/2017-08-29/queues/{name}', params] as const
}

export function get20170829QueuesNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['queues']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['queues']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2017-08-29']['queues']>[0],
  options?: Parameters<ReturnType<(typeof client)['2017-08-29']['queues']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['queues']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20170829QueuesNameQueryKey>
  >({
    queryKey: get20170829QueuesNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2017-08-29']
        .queues(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20170829QueuesName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['queues']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['queues']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2017-08-29']['queues']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['queues']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20170829QueuesNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2017-08-29']['queues']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get20170829QueuesNameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense20170829QueuesName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['queues']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['queues']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2017-08-29']['queues']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['queues']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20170829QueuesNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2017-08-29']['queues']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get20170829QueuesNameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPut20170829QueuesNameMutationKey() {
  return ['2017-08-29', '/2017-08-29/queues/{name}', 'PUT'] as const
}

export function getPut20170829QueuesNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['queues']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2017-08-29']['queues']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['queues']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['2017-08-29']['queues']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['2017-08-29']['queues']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPut20170829QueuesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2017-08-29'].queues(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePut20170829QueuesName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['queues']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2017-08-29']['queues']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['queues']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['2017-08-29']['queues']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client)['2017-08-29']['queues']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPut20170829QueuesNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDelete20170829QueuesNameMutationKey() {
  return ['2017-08-29', '/2017-08-29/queues/{name}', 'DELETE'] as const
}

export function getDelete20170829QueuesNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['queues']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2017-08-29']['queues']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['queues']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['2017-08-29']['queues']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['2017-08-29']['queues']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete20170829QueuesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2017-08-29'].queues(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete20170829QueuesName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['queues']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2017-08-29']['queues']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['queues']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['2017-08-29']['queues']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client)['2017-08-29']['queues']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDelete20170829QueuesNameMutationOptions<TError, TOnMutateResult>(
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

export function getPost20170829EndpointsMutationKey() {
  return ['2017-08-29', '/2017-08-29/endpoints', 'POST'] as const
}

export function getPost20170829EndpointsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2017-08-29']['endpoints']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2017-08-29']['endpoints']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['2017-08-29']['endpoints']['post']>[0]
      options?: Parameters<(typeof client)['2017-08-29']['endpoints']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20170829EndpointsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2017-08-29'].endpoints.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20170829Endpoints<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2017-08-29']['endpoints']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2017-08-29']['endpoints']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['2017-08-29']['endpoints']['post']>[0]
          options?: Parameters<(typeof client)['2017-08-29']['endpoints']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost20170829EndpointsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDelete20170829CertificatesArnMutationKey() {
  return ['2017-08-29', '/2017-08-29/certificates/{arn}', 'DELETE'] as const
}

export function getDelete20170829CertificatesArnMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2017-08-29']['certificates']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2017-08-29']['certificates']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['certificates']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['2017-08-29']['certificates']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['2017-08-29']['certificates']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete20170829CertificatesArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2017-08-29'].certificates(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete20170829CertificatesArn<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2017-08-29']['certificates']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2017-08-29']['certificates']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['certificates']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['2017-08-29']['certificates']>['delete']>[0]
          options?: Parameters<
            ReturnType<(typeof client)['2017-08-29']['certificates']>['delete']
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
  const mutationDefaults = getDelete20170829CertificatesArnMutationOptions<TError, TOnMutateResult>(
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

export function get20170829TagsArnQueryKey(
  params: Parameters<(typeof client)['2017-08-29']['tags']>[0],
) {
  return ['2017-08-29', '/2017-08-29/tags/{arn}', params] as const
}

export function get20170829TagsArnQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['tags']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['tags']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2017-08-29']['tags']>[0],
  options?: Parameters<ReturnType<(typeof client)['2017-08-29']['tags']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['tags']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20170829TagsArnQueryKey>
  >({
    queryKey: get20170829TagsArnQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2017-08-29']
        .tags(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20170829TagsArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['tags']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['tags']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2017-08-29']['tags']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['tags']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20170829TagsArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2017-08-29']['tags']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get20170829TagsArnQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense20170829TagsArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['tags']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['tags']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2017-08-29']['tags']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['tags']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20170829TagsArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2017-08-29']['tags']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get20170829TagsArnQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPut20170829TagsArnMutationKey() {
  return ['2017-08-29', '/2017-08-29/tags/{arn}', 'PUT'] as const
}

export function getPut20170829TagsArnMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['tags']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2017-08-29']['tags']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['tags']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['2017-08-29']['tags']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['2017-08-29']['tags']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPut20170829TagsArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2017-08-29'].tags(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePut20170829TagsArn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['tags']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2017-08-29']['tags']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2017-08-29']['tags']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['2017-08-29']['tags']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client)['2017-08-29']['tags']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPut20170829TagsArnMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPost20170829TagsMutationKey() {
  return ['2017-08-29', '/2017-08-29/tags', 'POST'] as const
}

export function getPost20170829TagsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2017-08-29']['tags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2017-08-29']['tags']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['2017-08-29']['tags']['post']>[0]
      options?: Parameters<(typeof client)['2017-08-29']['tags']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20170829TagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2017-08-29'].tags.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20170829Tags<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2017-08-29']['tags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2017-08-29']['tags']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['2017-08-29']['tags']['post']>[0]
          options?: Parameters<(typeof client)['2017-08-29']['tags']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost20170829TagsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
