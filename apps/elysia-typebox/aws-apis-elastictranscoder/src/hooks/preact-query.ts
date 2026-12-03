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

export function get_20120925Key() {
  return ['2012-09-25'] as const
}

export function get20120925JobsIdQueryKey(
  params: Parameters<(typeof client)['2012-09-25']['jobs']>[0],
) {
  return ['2012-09-25', '/2012-09-25/jobs/{Id}', params] as const
}

export function get20120925JobsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2012-09-25']['jobs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2012-09-25']['jobs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2012-09-25']['jobs']>[0],
  options?: Parameters<ReturnType<(typeof client)['2012-09-25']['jobs']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2012-09-25']['jobs']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20120925JobsIdQueryKey>
  >({
    queryKey: get20120925JobsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2012-09-25']
        .jobs(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20120925JobsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2012-09-25']['jobs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2012-09-25']['jobs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2012-09-25']['jobs']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2012-09-25']['jobs']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20120925JobsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2012-09-25']['jobs']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get20120925JobsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense20120925JobsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2012-09-25']['jobs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2012-09-25']['jobs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2012-09-25']['jobs']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2012-09-25']['jobs']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20120925JobsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2012-09-25']['jobs']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get20120925JobsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDelete20120925JobsIdMutationKey() {
  return ['2012-09-25', '/2012-09-25/jobs/{Id}', 'DELETE'] as const
}

export function getDelete20120925JobsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2012-09-25']['jobs']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2012-09-25']['jobs']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2012-09-25']['jobs']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['2012-09-25']['jobs']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['2012-09-25']['jobs']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete20120925JobsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2012-09-25'].jobs(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete20120925JobsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2012-09-25']['jobs']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2012-09-25']['jobs']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2012-09-25']['jobs']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['2012-09-25']['jobs']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client)['2012-09-25']['jobs']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDelete20120925JobsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPost20120925JobsMutationKey() {
  return ['2012-09-25', '/2012-09-25/jobs', 'POST'] as const
}

export function getPost20120925JobsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2012-09-25']['jobs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2012-09-25']['jobs']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['2012-09-25']['jobs']['post']>[0]
      options?: Parameters<(typeof client)['2012-09-25']['jobs']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20120925JobsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2012-09-25'].jobs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20120925Jobs<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2012-09-25']['jobs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2012-09-25']['jobs']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['2012-09-25']['jobs']['post']>[0]
          options?: Parameters<(typeof client)['2012-09-25']['jobs']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost20120925JobsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get20120925PipelinesQueryKey(
  options?: Parameters<(typeof client)['2012-09-25']['pipelines']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2012-09-25', '/2012-09-25/pipelines', keyArgs] as const
}

export function get20120925PipelinesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2012-09-25']['pipelines']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2012-09-25']['pipelines']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['2012-09-25']['pipelines']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2012-09-25']['pipelines']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20120925PipelinesQueryKey>
  >({
    queryKey: get20120925PipelinesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2012-09-25'].pipelines.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use20120925Pipelines<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2012-09-25']['pipelines']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2012-09-25']['pipelines']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2012-09-25']['pipelines']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20120925PipelinesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2012-09-25']['pipelines']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get20120925PipelinesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense20120925Pipelines<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2012-09-25']['pipelines']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2012-09-25']['pipelines']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2012-09-25']['pipelines']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20120925PipelinesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2012-09-25']['pipelines']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get20120925PipelinesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPost20120925PipelinesMutationKey() {
  return ['2012-09-25', '/2012-09-25/pipelines', 'POST'] as const
}

export function getPost20120925PipelinesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2012-09-25']['pipelines']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2012-09-25']['pipelines']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['2012-09-25']['pipelines']['post']>[0]
      options?: Parameters<(typeof client)['2012-09-25']['pipelines']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20120925PipelinesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2012-09-25'].pipelines.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20120925Pipelines<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2012-09-25']['pipelines']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2012-09-25']['pipelines']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['2012-09-25']['pipelines']['post']>[0]
          options?: Parameters<(typeof client)['2012-09-25']['pipelines']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost20120925PipelinesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get20120925PresetsQueryKey(
  options?: Parameters<(typeof client)['2012-09-25']['presets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2012-09-25', '/2012-09-25/presets', keyArgs] as const
}

export function get20120925PresetsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2012-09-25']['presets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2012-09-25']['presets']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['2012-09-25']['presets']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2012-09-25']['presets']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20120925PresetsQueryKey>
  >({
    queryKey: get20120925PresetsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2012-09-25'].presets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use20120925Presets<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2012-09-25']['presets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2012-09-25']['presets']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2012-09-25']['presets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20120925PresetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2012-09-25']['presets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get20120925PresetsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense20120925Presets<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2012-09-25']['presets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2012-09-25']['presets']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2012-09-25']['presets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20120925PresetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2012-09-25']['presets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get20120925PresetsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPost20120925PresetsMutationKey() {
  return ['2012-09-25', '/2012-09-25/presets', 'POST'] as const
}

export function getPost20120925PresetsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2012-09-25']['presets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2012-09-25']['presets']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['2012-09-25']['presets']['post']>[0]
      options?: Parameters<(typeof client)['2012-09-25']['presets']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20120925PresetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2012-09-25'].presets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20120925Presets<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2012-09-25']['presets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2012-09-25']['presets']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['2012-09-25']['presets']['post']>[0]
          options?: Parameters<(typeof client)['2012-09-25']['presets']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost20120925PresetsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get20120925PipelinesIdQueryKey(
  params: Parameters<(typeof client)['2012-09-25']['pipelines']>[0],
) {
  return ['2012-09-25', '/2012-09-25/pipelines/{Id}', params] as const
}

export function get20120925PipelinesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2012-09-25']['pipelines']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2012-09-25']['pipelines']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2012-09-25']['pipelines']>[0],
  options?: Parameters<ReturnType<(typeof client)['2012-09-25']['pipelines']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2012-09-25']['pipelines']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20120925PipelinesIdQueryKey>
  >({
    queryKey: get20120925PipelinesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2012-09-25']
        .pipelines(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20120925PipelinesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2012-09-25']['pipelines']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2012-09-25']['pipelines']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2012-09-25']['pipelines']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2012-09-25']['pipelines']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20120925PipelinesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2012-09-25']['pipelines']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20120925PipelinesIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20120925PipelinesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2012-09-25']['pipelines']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2012-09-25']['pipelines']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2012-09-25']['pipelines']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2012-09-25']['pipelines']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20120925PipelinesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2012-09-25']['pipelines']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20120925PipelinesIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPut20120925PipelinesIdMutationKey() {
  return ['2012-09-25', '/2012-09-25/pipelines/{Id}', 'PUT'] as const
}

export function getPut20120925PipelinesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2012-09-25']['pipelines']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2012-09-25']['pipelines']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2012-09-25']['pipelines']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['2012-09-25']['pipelines']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['2012-09-25']['pipelines']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPut20120925PipelinesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2012-09-25'].pipelines(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePut20120925PipelinesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2012-09-25']['pipelines']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2012-09-25']['pipelines']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2012-09-25']['pipelines']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['2012-09-25']['pipelines']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client)['2012-09-25']['pipelines']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPut20120925PipelinesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDelete20120925PipelinesIdMutationKey() {
  return ['2012-09-25', '/2012-09-25/pipelines/{Id}', 'DELETE'] as const
}

export function getDelete20120925PipelinesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2012-09-25']['pipelines']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2012-09-25']['pipelines']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2012-09-25']['pipelines']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['2012-09-25']['pipelines']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['2012-09-25']['pipelines']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete20120925PipelinesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2012-09-25'].pipelines(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete20120925PipelinesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2012-09-25']['pipelines']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2012-09-25']['pipelines']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2012-09-25']['pipelines']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['2012-09-25']['pipelines']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client)['2012-09-25']['pipelines']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDelete20120925PipelinesIdMutationOptions<TError, TOnMutateResult>(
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

export function get20120925PresetsIdQueryKey(
  params: Parameters<(typeof client)['2012-09-25']['presets']>[0],
) {
  return ['2012-09-25', '/2012-09-25/presets/{Id}', params] as const
}

export function get20120925PresetsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2012-09-25']['presets']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2012-09-25']['presets']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2012-09-25']['presets']>[0],
  options?: Parameters<ReturnType<(typeof client)['2012-09-25']['presets']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2012-09-25']['presets']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20120925PresetsIdQueryKey>
  >({
    queryKey: get20120925PresetsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2012-09-25']
        .presets(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20120925PresetsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2012-09-25']['presets']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2012-09-25']['presets']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2012-09-25']['presets']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2012-09-25']['presets']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20120925PresetsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2012-09-25']['presets']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get20120925PresetsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense20120925PresetsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2012-09-25']['presets']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2012-09-25']['presets']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2012-09-25']['presets']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2012-09-25']['presets']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20120925PresetsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2012-09-25']['presets']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get20120925PresetsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDelete20120925PresetsIdMutationKey() {
  return ['2012-09-25', '/2012-09-25/presets/{Id}', 'DELETE'] as const
}

export function getDelete20120925PresetsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2012-09-25']['presets']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2012-09-25']['presets']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2012-09-25']['presets']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['2012-09-25']['presets']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['2012-09-25']['presets']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete20120925PresetsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2012-09-25'].presets(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete20120925PresetsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2012-09-25']['presets']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2012-09-25']['presets']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2012-09-25']['presets']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['2012-09-25']['presets']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client)['2012-09-25']['presets']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDelete20120925PresetsIdMutationOptions<TError, TOnMutateResult>(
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

export function get20120925JobsByPipelinePipelineIdQueryKey(
  params: Parameters<(typeof client)['2012-09-25']['jobsByPipeline']>[0],
  options?: Parameters<ReturnType<(typeof client)['2012-09-25']['jobsByPipeline']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2012-09-25', '/2012-09-25/jobsByPipeline/{PipelineId}', params, keyArgs] as const
}

export function get20120925JobsByPipelinePipelineIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2012-09-25']['jobsByPipeline']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2012-09-25']['jobsByPipeline']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2012-09-25']['jobsByPipeline']>[0],
  options?: Parameters<ReturnType<(typeof client)['2012-09-25']['jobsByPipeline']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2012-09-25']['jobsByPipeline']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20120925JobsByPipelinePipelineIdQueryKey>
  >({
    queryKey: get20120925JobsByPipelinePipelineIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2012-09-25']
        .jobsByPipeline(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20120925JobsByPipelinePipelineId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2012-09-25']['jobsByPipeline']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2012-09-25']['jobsByPipeline']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2012-09-25']['jobsByPipeline']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2012-09-25']['jobsByPipeline']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20120925JobsByPipelinePipelineIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2012-09-25']['jobsByPipeline']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20120925JobsByPipelinePipelineIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20120925JobsByPipelinePipelineId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2012-09-25']['jobsByPipeline']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2012-09-25']['jobsByPipeline']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2012-09-25']['jobsByPipeline']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2012-09-25']['jobsByPipeline']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20120925JobsByPipelinePipelineIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2012-09-25']['jobsByPipeline']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20120925JobsByPipelinePipelineIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get20120925JobsByStatusStatusQueryKey(
  params: Parameters<(typeof client)['2012-09-25']['jobsByStatus']>[0],
  options?: Parameters<ReturnType<(typeof client)['2012-09-25']['jobsByStatus']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2012-09-25', '/2012-09-25/jobsByStatus/{Status}', params, keyArgs] as const
}

export function get20120925JobsByStatusStatusQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2012-09-25']['jobsByStatus']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2012-09-25']['jobsByStatus']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2012-09-25']['jobsByStatus']>[0],
  options?: Parameters<ReturnType<(typeof client)['2012-09-25']['jobsByStatus']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2012-09-25']['jobsByStatus']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20120925JobsByStatusStatusQueryKey>
  >({
    queryKey: get20120925JobsByStatusStatusQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2012-09-25']
        .jobsByStatus(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20120925JobsByStatusStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2012-09-25']['jobsByStatus']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2012-09-25']['jobsByStatus']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2012-09-25']['jobsByStatus']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2012-09-25']['jobsByStatus']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20120925JobsByStatusStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2012-09-25']['jobsByStatus']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20120925JobsByStatusStatusQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20120925JobsByStatusStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2012-09-25']['jobsByStatus']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2012-09-25']['jobsByStatus']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2012-09-25']['jobsByStatus']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2012-09-25']['jobsByStatus']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20120925JobsByStatusStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2012-09-25']['jobsByStatus']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20120925JobsByStatusStatusQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPost20120925RoleTestsMutationKey() {
  return ['2012-09-25', '/2012-09-25/roleTests', 'POST'] as const
}

export function getPost20120925RoleTestsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2012-09-25']['roleTests']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2012-09-25']['roleTests']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['2012-09-25']['roleTests']['post']>[0]
      options?: Parameters<(typeof client)['2012-09-25']['roleTests']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20120925RoleTestsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2012-09-25'].roleTests.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20120925RoleTests<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2012-09-25']['roleTests']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2012-09-25']['roleTests']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['2012-09-25']['roleTests']['post']>[0]
          options?: Parameters<(typeof client)['2012-09-25']['roleTests']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost20120925RoleTestsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPost20120925PipelinesIdNotificationsMutationKey() {
  return ['2012-09-25', '/2012-09-25/pipelines/{Id}/notifications', 'POST'] as const
}

export function getPost20120925PipelinesIdNotificationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2012-09-25']['pipelines']>['notifications']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2012-09-25']['pipelines']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['2012-09-25']['pipelines']>['notifications']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['2012-09-25']['pipelines']>['notifications']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2012-09-25']['pipelines']>['notifications']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20120925PipelinesIdNotificationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2012-09-25']
        .pipelines(params)
        .notifications.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20120925PipelinesIdNotifications<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2012-09-25']['pipelines']>['notifications']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2012-09-25']['pipelines']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['2012-09-25']['pipelines']>['notifications']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client)['2012-09-25']['pipelines']>['notifications']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['2012-09-25']['pipelines']>['notifications']['post']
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
  const mutationDefaults = getPost20120925PipelinesIdNotificationsMutationOptions<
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

export function getPost20120925PipelinesIdStatusMutationKey() {
  return ['2012-09-25', '/2012-09-25/pipelines/{Id}/status', 'POST'] as const
}

export function getPost20120925PipelinesIdStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2012-09-25']['pipelines']>['status']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2012-09-25']['pipelines']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2012-09-25']['pipelines']>['status']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['2012-09-25']['pipelines']>['status']['post']>[0]
      options?: Parameters<
        ReturnType<(typeof client)['2012-09-25']['pipelines']>['status']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20120925PipelinesIdStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2012-09-25']
        .pipelines(params)
        .status.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20120925PipelinesIdStatus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2012-09-25']['pipelines']>['status']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2012-09-25']['pipelines']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['2012-09-25']['pipelines']>['status']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client)['2012-09-25']['pipelines']>['status']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['2012-09-25']['pipelines']>['status']['post']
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
  const mutationDefaults = getPost20120925PipelinesIdStatusMutationOptions<TError, TOnMutateResult>(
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
