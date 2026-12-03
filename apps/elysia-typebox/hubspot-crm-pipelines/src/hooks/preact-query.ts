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

export function getCrmPipelines202609ObjectTypeQueryKey(
  params: Parameters<(typeof client.crm.pipelines)['2026-09']>[0],
) {
  return ['crm', '/crm/pipelines/2026-09/{objectType}', params] as const
}

export function getCrmPipelines202609ObjectTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.pipelines)['2026-09']>[0],
  options?: Parameters<ReturnType<(typeof client.crm.pipelines)['2026-09']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCrmPipelines202609ObjectTypeQueryKey>
  >({
    queryKey: getCrmPipelines202609ObjectTypeQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.crm.pipelines['2026-09'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCrmPipelines202609ObjectType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.pipelines)['2026-09']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmPipelines202609ObjectTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.crm.pipelines)['2026-09']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCrmPipelines202609ObjectTypeQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCrmPipelines202609ObjectType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.pipelines)['2026-09']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmPipelines202609ObjectTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.crm.pipelines)['2026-09']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCrmPipelines202609ObjectTypeQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostCrmPipelines202609ObjectTypeMutationKey() {
  return ['crm', '/crm/pipelines/2026-09/{objectType}', 'POST'] as const
}

export function getPostCrmPipelines202609ObjectTypeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.crm.pipelines)['2026-09']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.crm.pipelines)['2026-09']>['post']>[0]
      options?: Parameters<ReturnType<(typeof client.crm.pipelines)['2026-09']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCrmPipelines202609ObjectTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.pipelines['2026-09'](params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCrmPipelines202609ObjectType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.crm.pipelines)['2026-09']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.crm.pipelines)['2026-09']>['post']>[0]
          options?: Parameters<ReturnType<(typeof client.crm.pipelines)['2026-09']>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCrmPipelines202609ObjectTypeMutationOptions<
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

export function getCrmPipelines202609ObjectTypePipelineIdQueryKey(
  params: Parameters<(typeof client.crm.pipelines)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.pipelines)['2026-09']>>[0],
) {
  return ['crm', '/crm/pipelines/2026-09/{objectType}/{pipelineId}', params, params2] as const
}

export function getCrmPipelines202609ObjectTypePipelineIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.pipelines)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.pipelines)['2026-09']>>[0],
  options?: Parameters<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCrmPipelines202609ObjectTypePipelineIdQueryKey>
  >({
    queryKey: getCrmPipelines202609ObjectTypePipelineIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.crm.pipelines['2026-09'](params)(params2).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCrmPipelines202609ObjectTypePipelineId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.pipelines)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.pipelines)['2026-09']>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmPipelines202609ObjectTypePipelineIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCrmPipelines202609ObjectTypePipelineIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCrmPipelines202609ObjectTypePipelineId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.pipelines)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.pipelines)['2026-09']>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmPipelines202609ObjectTypePipelineIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCrmPipelines202609ObjectTypePipelineIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutCrmPipelines202609ObjectTypePipelineIdMutationKey() {
  return ['crm', '/crm/pipelines/2026-09/{objectType}/{pipelineId}', 'PUT'] as const
}

export function getPutCrmPipelines202609ObjectTypePipelineIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.crm.pipelines)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.pipelines)['2026-09']>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['put']>[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCrmPipelines202609ObjectTypePipelineIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.pipelines['2026-09'](params)(params2).put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutCrmPipelines202609ObjectTypePipelineId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.crm.pipelines)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.pipelines)['2026-09']>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['put']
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
  const mutationDefaults = getPutCrmPipelines202609ObjectTypePipelineIdMutationOptions<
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

export function getDeleteCrmPipelines202609ObjectTypePipelineIdMutationKey() {
  return ['crm', '/crm/pipelines/2026-09/{objectType}/{pipelineId}', 'DELETE'] as const
}

export function getDeleteCrmPipelines202609ObjectTypePipelineIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.crm.pipelines)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.pipelines)['2026-09']>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCrmPipelines202609ObjectTypePipelineIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.pipelines['2026-09'](params)(params2).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCrmPipelines202609ObjectTypePipelineId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.crm.pipelines)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.pipelines)['2026-09']>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['delete']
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
  const mutationDefaults = getDeleteCrmPipelines202609ObjectTypePipelineIdMutationOptions<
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

export function getPatchCrmPipelines202609ObjectTypePipelineIdMutationKey() {
  return ['crm', '/crm/pipelines/2026-09/{objectType}/{pipelineId}', 'PATCH'] as const
}

export function getPatchCrmPipelines202609ObjectTypePipelineIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.crm.pipelines)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.pipelines)['2026-09']>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['patch']>[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchCrmPipelines202609ObjectTypePipelineIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.pipelines['2026-09'](params)(params2).patch(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePatchCrmPipelines202609ObjectTypePipelineId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.crm.pipelines)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.pipelines)['2026-09']>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['patch']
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
  const mutationDefaults = getPatchCrmPipelines202609ObjectTypePipelineIdMutationOptions<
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

export function getCrmPipelines202609ObjectTypePipelineIdAuditQueryKey(
  params: Parameters<(typeof client.crm.pipelines)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.pipelines)['2026-09']>>[0],
) {
  return ['crm', '/crm/pipelines/2026-09/{objectType}/{pipelineId}/audit', params, params2] as const
}

export function getCrmPipelines202609ObjectTypePipelineIdAuditQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['audit']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['audit']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.pipelines)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.pipelines)['2026-09']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['audit']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['audit']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCrmPipelines202609ObjectTypePipelineIdAuditQueryKey>
  >({
    queryKey: getCrmPipelines202609ObjectTypePipelineIdAuditQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.crm.pipelines['2026-09'](params)(params2).audit.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCrmPipelines202609ObjectTypePipelineIdAudit<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['audit']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['audit']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.pipelines)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.pipelines)['2026-09']>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['audit']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmPipelines202609ObjectTypePipelineIdAuditQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['audit']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCrmPipelines202609ObjectTypePipelineIdAuditQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCrmPipelines202609ObjectTypePipelineIdAudit<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['audit']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['audit']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.pipelines)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.pipelines)['2026-09']>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['audit']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmPipelines202609ObjectTypePipelineIdAuditQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['audit']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCrmPipelines202609ObjectTypePipelineIdAuditQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCrmPipelines202609ObjectTypePipelineIdStagesQueryKey(
  params: Parameters<(typeof client.crm.pipelines)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.pipelines)['2026-09']>>[0],
) {
  return [
    'crm',
    '/crm/pipelines/2026-09/{objectType}/{pipelineId}/stages',
    params,
    params2,
  ] as const
}

export function getCrmPipelines202609ObjectTypePipelineIdStagesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.pipelines)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.pipelines)['2026-09']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCrmPipelines202609ObjectTypePipelineIdStagesQueryKey>
  >({
    queryKey: getCrmPipelines202609ObjectTypePipelineIdStagesQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.crm.pipelines['2026-09'](params)(params2).stages.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCrmPipelines202609ObjectTypePipelineIdStages<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.pipelines)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.pipelines)['2026-09']>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmPipelines202609ObjectTypePipelineIdStagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCrmPipelines202609ObjectTypePipelineIdStagesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCrmPipelines202609ObjectTypePipelineIdStages<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.pipelines)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.pipelines)['2026-09']>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmPipelines202609ObjectTypePipelineIdStagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCrmPipelines202609ObjectTypePipelineIdStagesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostCrmPipelines202609ObjectTypePipelineIdStagesMutationKey() {
  return ['crm', '/crm/pipelines/2026-09/{objectType}/{pipelineId}/stages', 'POST'] as const
}

export function getPostCrmPipelines202609ObjectTypePipelineIdStagesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.crm.pipelines)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.pipelines)['2026-09']>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCrmPipelines202609ObjectTypePipelineIdStagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.pipelines['2026-09'](params)(params2).stages.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostCrmPipelines202609ObjectTypePipelineIdStages<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.crm.pipelines)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.pipelines)['2026-09']>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']['post']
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
  const mutationDefaults = getPostCrmPipelines202609ObjectTypePipelineIdStagesMutationOptions<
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

export function getCrmPipelines202609ObjectTypePipelineIdStagesStageIdQueryKey(
  params: Parameters<(typeof client.crm.pipelines)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.pipelines)['2026-09']>>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']
  >[0],
) {
  return [
    'crm',
    '/crm/pipelines/2026-09/{objectType}/{pipelineId}/stages/{stageId}',
    params,
    params2,
    params3,
  ] as const
}

export function getCrmPipelines202609ObjectTypePipelineIdStagesStageIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.pipelines)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.pipelines)['2026-09']>>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']
  >[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCrmPipelines202609ObjectTypePipelineIdStagesStageIdQueryKey>
  >({
    queryKey: getCrmPipelines202609ObjectTypePipelineIdStagesStageIdQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.crm.pipelines['2026-09'](params)(params2)
        .stages(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCrmPipelines202609ObjectTypePipelineIdStagesStageId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.pipelines)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.pipelines)['2026-09']>>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmPipelines202609ObjectTypePipelineIdStagesStageIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCrmPipelines202609ObjectTypePipelineIdStagesStageIdQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCrmPipelines202609ObjectTypePipelineIdStagesStageId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.pipelines)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.pipelines)['2026-09']>>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmPipelines202609ObjectTypePipelineIdStagesStageIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCrmPipelines202609ObjectTypePipelineIdStagesStageIdQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutCrmPipelines202609ObjectTypePipelineIdStagesStageIdMutationKey() {
  return [
    'crm',
    '/crm/pipelines/2026-09/{objectType}/{pipelineId}/stages/{stageId}',
    'PUT',
  ] as const
}

export function getPutCrmPipelines202609ObjectTypePipelineIdStagesStageIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.crm.pipelines)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.pipelines)['2026-09']>>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCrmPipelines202609ObjectTypePipelineIdStagesStageIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.pipelines['2026-09'](params)(params2)
        .stages(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCrmPipelines202609ObjectTypePipelineIdStagesStageId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.crm.pipelines)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.pipelines)['2026-09']>>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']
            >['put']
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
  const mutationDefaults = getPutCrmPipelines202609ObjectTypePipelineIdStagesStageIdMutationOptions<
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

export function getDeleteCrmPipelines202609ObjectTypePipelineIdStagesStageIdMutationKey() {
  return [
    'crm',
    '/crm/pipelines/2026-09/{objectType}/{pipelineId}/stages/{stageId}',
    'DELETE',
  ] as const
}

export function getDeleteCrmPipelines202609ObjectTypePipelineIdStagesStageIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.crm.pipelines)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.pipelines)['2026-09']>>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCrmPipelines202609ObjectTypePipelineIdStagesStageIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.pipelines['2026-09'](params)(params2)
        .stages(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCrmPipelines202609ObjectTypePipelineIdStagesStageId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.crm.pipelines)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.pipelines)['2026-09']>>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']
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
  const mutationDefaults =
    getDeleteCrmPipelines202609ObjectTypePipelineIdStagesStageIdMutationOptions<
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

export function getPatchCrmPipelines202609ObjectTypePipelineIdStagesStageIdMutationKey() {
  return [
    'crm',
    '/crm/pipelines/2026-09/{objectType}/{pipelineId}/stages/{stageId}',
    'PATCH',
  ] as const
}

export function getPatchCrmPipelines202609ObjectTypePipelineIdStagesStageIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.crm.pipelines)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.pipelines)['2026-09']>>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchCrmPipelines202609ObjectTypePipelineIdStagesStageIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.pipelines['2026-09'](params)(params2)
        .stages(params3)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchCrmPipelines202609ObjectTypePipelineIdStagesStageId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.crm.pipelines)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.pipelines)['2026-09']>>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']
              >['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']
            >['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']
            >['patch']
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
  const mutationDefaults =
    getPatchCrmPipelines202609ObjectTypePipelineIdStagesStageIdMutationOptions<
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

export function getCrmPipelines202609ObjectTypePipelineIdStagesStageIdAuditQueryKey(
  params: Parameters<(typeof client.crm.pipelines)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.pipelines)['2026-09']>>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']
  >[0],
) {
  return [
    'crm',
    '/crm/pipelines/2026-09/{objectType}/{pipelineId}/stages/{stageId}/audit',
    params,
    params2,
    params3,
  ] as const
}

export function getCrmPipelines202609ObjectTypePipelineIdStagesStageIdAuditQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']
        >['audit']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']
        >['audit']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.pipelines)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.pipelines)['2026-09']>>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']
    >['audit']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']
          >['audit']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCrmPipelines202609ObjectTypePipelineIdStagesStageIdAuditQueryKey>
  >({
    queryKey: getCrmPipelines202609ObjectTypePipelineIdStagesStageIdAuditQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.crm.pipelines['2026-09'](params)(params2)
        .stages(params3)
        .audit.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCrmPipelines202609ObjectTypePipelineIdStagesStageIdAudit<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']
        >['audit']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']
        >['audit']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.pipelines)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.pipelines)['2026-09']>>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']
              >['audit']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmPipelines202609ObjectTypePipelineIdStagesStageIdAuditQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']
      >['audit']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCrmPipelines202609ObjectTypePipelineIdStagesStageIdAuditQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCrmPipelines202609ObjectTypePipelineIdStagesStageIdAudit<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']
        >['audit']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']
        >['audit']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.pipelines)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.pipelines)['2026-09']>>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']
              >['audit']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmPipelines202609ObjectTypePipelineIdStagesStageIdAuditQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<(typeof client.crm.pipelines)['2026-09']>>['stages']
      >['audit']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCrmPipelines202609ObjectTypePipelineIdStagesStageIdAuditQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}
