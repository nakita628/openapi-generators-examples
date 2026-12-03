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

export function getCmsKey() {
  return ['cms'] as const
}

export function getPostCmsSourceCode202609ExtractAsyncMutationKey() {
  return ['cms', '/cms/source-code/2026-09/extract/async', 'POST'] as const
}

export function getPostCmsSourceCode202609ExtractAsyncMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms)['source-code']['2026-09']['extract']['async']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.cms)['source-code']['2026-09']['extract']['async']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.cms)['source-code']['2026-09']['extract']['async']['post']>[0]
      options?: Parameters<
        (typeof client.cms)['source-code']['2026-09']['extract']['async']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCmsSourceCode202609ExtractAsyncMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms['source-code']['2026-09'].extract.async.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostCmsSourceCode202609ExtractAsync<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms)['source-code']['2026-09']['extract']['async']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.cms)['source-code']['2026-09']['extract']['async']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.cms)['source-code']['2026-09']['extract']['async']['post']
          >[0]
          options?: Parameters<
            (typeof client.cms)['source-code']['2026-09']['extract']['async']['post']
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
  const mutationDefaults = getPostCmsSourceCode202609ExtractAsyncMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCmsSourceCode202609ExtractAsyncTasksTaskIdStatusQueryKey(
  params: Parameters<(typeof client.cms)['source-code']['2026-09']['extract']['async']['tasks']>[0],
) {
  return ['cms', '/cms/source-code/2026-09/extract/async/tasks/{taskId}/status', params] as const
}

export function getCmsSourceCode202609ExtractAsyncTasksTaskIdStatusQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.cms)['source-code']['2026-09']['extract']['async']['tasks']
        >['status']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.cms)['source-code']['2026-09']['extract']['async']['tasks']
        >['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms)['source-code']['2026-09']['extract']['async']['tasks']>[0],
  options?: Parameters<
    ReturnType<
      (typeof client.cms)['source-code']['2026-09']['extract']['async']['tasks']
    >['status']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.cms)['source-code']['2026-09']['extract']['async']['tasks']
          >['status']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCmsSourceCode202609ExtractAsyncTasksTaskIdStatusQueryKey>
  >({
    queryKey: getCmsSourceCode202609ExtractAsyncTasksTaskIdStatusQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.cms['source-code']['2026-09'].extract.async
        .tasks(params)
        .status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCmsSourceCode202609ExtractAsyncTasksTaskIdStatus<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.cms)['source-code']['2026-09']['extract']['async']['tasks']
        >['status']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.cms)['source-code']['2026-09']['extract']['async']['tasks']
        >['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms)['source-code']['2026-09']['extract']['async']['tasks']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.cms)['source-code']['2026-09']['extract']['async']['tasks']
              >['status']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCmsSourceCode202609ExtractAsyncTasksTaskIdStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.cms)['source-code']['2026-09']['extract']['async']['tasks']
      >['status']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCmsSourceCode202609ExtractAsyncTasksTaskIdStatusQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCmsSourceCode202609ExtractAsyncTasksTaskIdStatus<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.cms)['source-code']['2026-09']['extract']['async']['tasks']
        >['status']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.cms)['source-code']['2026-09']['extract']['async']['tasks']
        >['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms)['source-code']['2026-09']['extract']['async']['tasks']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.cms)['source-code']['2026-09']['extract']['async']['tasks']
              >['status']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCmsSourceCode202609ExtractAsyncTasksTaskIdStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.cms)['source-code']['2026-09']['extract']['async']['tasks']
      >['status']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCmsSourceCode202609ExtractAsyncTasksTaskIdStatusQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCmsSourceCode202609EnvironmentContentPathQueryKey(
  params: Parameters<(typeof client.cms)['source-code']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']>[0],
) {
  return ['cms', '/cms/source-code/2026-09/{environment}/content/{path}', params, params2] as const
}

export function getCmsSourceCode202609EnvironmentContentPathQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms)['source-code']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCmsSourceCode202609EnvironmentContentPathQueryKey>
  >({
    queryKey: getCmsSourceCode202609EnvironmentContentPathQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.cms['source-code']
        ['2026-09'](params)
        .content(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCmsSourceCode202609EnvironmentContentPath<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms)['source-code']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCmsSourceCode202609EnvironmentContentPathQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCmsSourceCode202609EnvironmentContentPathQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCmsSourceCode202609EnvironmentContentPath<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms)['source-code']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCmsSourceCode202609EnvironmentContentPathQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCmsSourceCode202609EnvironmentContentPathQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutCmsSourceCode202609EnvironmentContentPathMutationKey() {
  return ['cms', '/cms/source-code/2026-09/{environment}/content/{path}', 'PUT'] as const
}

export function getPutCmsSourceCode202609EnvironmentContentPathMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.cms)['source-code']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCmsSourceCode202609EnvironmentContentPathMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms['source-code']
        ['2026-09'](params)
        .content(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCmsSourceCode202609EnvironmentContentPath<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.cms)['source-code']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']>['put']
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
  const mutationDefaults = getPutCmsSourceCode202609EnvironmentContentPathMutationOptions<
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

export function getPostCmsSourceCode202609EnvironmentContentPathMutationKey() {
  return ['cms', '/cms/source-code/2026-09/{environment}/content/{path}', 'POST'] as const
}

export function getPostCmsSourceCode202609EnvironmentContentPathMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.cms)['source-code']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']>['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCmsSourceCode202609EnvironmentContentPathMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms['source-code']
        ['2026-09'](params)
        .content(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCmsSourceCode202609EnvironmentContentPath<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.cms)['source-code']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']
              >['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']>['post']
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
  const mutationDefaults = getPostCmsSourceCode202609EnvironmentContentPathMutationOptions<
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

export function getDeleteCmsSourceCode202609EnvironmentContentPathMutationKey() {
  return ['cms', '/cms/source-code/2026-09/{environment}/content/{path}', 'DELETE'] as const
}

export function getDeleteCmsSourceCode202609EnvironmentContentPathMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.cms)['source-code']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCmsSourceCode202609EnvironmentContentPathMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms['source-code']
        ['2026-09'](params)
        .content(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCmsSourceCode202609EnvironmentContentPath<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.cms)['source-code']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<(typeof client.cms)['source-code']['2026-09']>['content']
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
  const mutationDefaults = getDeleteCmsSourceCode202609EnvironmentContentPathMutationOptions<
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

export function getCmsSourceCode202609EnvironmentMetadataPathQueryKey(
  params: Parameters<(typeof client.cms)['source-code']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.cms)['source-code']['2026-09']>['metadata']>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.cms)['source-code']['2026-09']>['metadata']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'cms',
    '/cms/source-code/2026-09/{environment}/metadata/{path}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getCmsSourceCode202609EnvironmentMetadataPathQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.cms)['source-code']['2026-09']>['metadata']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.cms)['source-code']['2026-09']>['metadata']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms)['source-code']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.cms)['source-code']['2026-09']>['metadata']>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.cms)['source-code']['2026-09']>['metadata']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client.cms)['source-code']['2026-09']>['metadata']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCmsSourceCode202609EnvironmentMetadataPathQueryKey>
  >({
    queryKey: getCmsSourceCode202609EnvironmentMetadataPathQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.cms['source-code']
        ['2026-09'](params)
        .metadata(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCmsSourceCode202609EnvironmentMetadataPath<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.cms)['source-code']['2026-09']>['metadata']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.cms)['source-code']['2026-09']>['metadata']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms)['source-code']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.cms)['source-code']['2026-09']>['metadata']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.cms)['source-code']['2026-09']>['metadata']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCmsSourceCode202609EnvironmentMetadataPathQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.cms)['source-code']['2026-09']>['metadata']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCmsSourceCode202609EnvironmentMetadataPathQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCmsSourceCode202609EnvironmentMetadataPath<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.cms)['source-code']['2026-09']>['metadata']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.cms)['source-code']['2026-09']>['metadata']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms)['source-code']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.cms)['source-code']['2026-09']>['metadata']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.cms)['source-code']['2026-09']>['metadata']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCmsSourceCode202609EnvironmentMetadataPathQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.cms)['source-code']['2026-09']>['metadata']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCmsSourceCode202609EnvironmentMetadataPathQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostCmsSourceCode202609EnvironmentValidatePathMutationKey() {
  return ['cms', '/cms/source-code/2026-09/{environment}/validate/{path}', 'POST'] as const
}

export function getPostCmsSourceCode202609EnvironmentValidatePathMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.cms)['source-code']['2026-09']>['validate']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.cms)['source-code']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.cms)['source-code']['2026-09']>['validate']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client.cms)['source-code']['2026-09']>['validate']>['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<(typeof client.cms)['source-code']['2026-09']>['validate']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client.cms)['source-code']['2026-09']>['validate']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCmsSourceCode202609EnvironmentValidatePathMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms['source-code']
        ['2026-09'](params)
        .validate(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCmsSourceCode202609EnvironmentValidatePath<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.cms)['source-code']['2026-09']>['validate']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.cms)['source-code']['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.cms)['source-code']['2026-09']>['validate']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.cms)['source-code']['2026-09']>['validate']
              >['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<(typeof client.cms)['source-code']['2026-09']>['validate']
            >['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<(typeof client.cms)['source-code']['2026-09']>['validate']
            >['post']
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
  const mutationDefaults = getPostCmsSourceCode202609EnvironmentValidatePathMutationOptions<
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
