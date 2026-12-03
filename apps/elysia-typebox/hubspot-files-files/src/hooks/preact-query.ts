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

export function getFilesKey() {
  return ['files'] as const
}

export function getPostFiles202609FilesMutationKey() {
  return ['files', '/files/2026-09/files', 'POST'] as const
}

export function getPostFiles202609FilesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.files)['2026-09']['files']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.files)['2026-09']['files']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.files)['2026-09']['files']['post']>[0]
      options?: Parameters<(typeof client.files)['2026-09']['files']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFiles202609FilesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.files['2026-09'].files.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFiles202609Files<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.files)['2026-09']['files']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.files)['2026-09']['files']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.files)['2026-09']['files']['post']>[0]
          options?: Parameters<(typeof client.files)['2026-09']['files']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFiles202609FilesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostFiles202609FilesImportFromUrlAsyncMutationKey() {
  return ['files', '/files/2026-09/files/import-from-url/async', 'POST'] as const
}

export function getPostFiles202609FilesImportFromUrlAsyncMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.files)['2026-09']['files']['import-from-url']['async']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.files)['2026-09']['files']['import-from-url']['async']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.files)['2026-09']['files']['import-from-url']['async']['post']
      >[0]
      options?: Parameters<
        (typeof client.files)['2026-09']['files']['import-from-url']['async']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFiles202609FilesImportFromUrlAsyncMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.files['2026-09'].files['import-from-url'].async.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostFiles202609FilesImportFromUrlAsync<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.files)['2026-09']['files']['import-from-url']['async']['post']>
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
            ReturnType<
              (typeof client.files)['2026-09']['files']['import-from-url']['async']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.files)['2026-09']['files']['import-from-url']['async']['post']
          >[0]
          options?: Parameters<
            (typeof client.files)['2026-09']['files']['import-from-url']['async']['post']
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
  const mutationDefaults = getPostFiles202609FilesImportFromUrlAsyncMutationOptions<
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

export function getFiles202609FilesImportFromUrlAsyncTasksTaskIdStatusQueryKey(
  params: Parameters<
    (typeof client.files)['2026-09']['files']['import-from-url']['async']['tasks']
  >[0],
) {
  return [
    'files',
    '/files/2026-09/files/import-from-url/async/tasks/{taskId}/status',
    params,
  ] as const
}

export function getFiles202609FilesImportFromUrlAsyncTasksTaskIdStatusQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.files)['2026-09']['files']['import-from-url']['async']['tasks']
        >['status']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.files)['2026-09']['files']['import-from-url']['async']['tasks']
        >['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.files)['2026-09']['files']['import-from-url']['async']['tasks']
  >[0],
  options?: Parameters<
    ReturnType<
      (typeof client.files)['2026-09']['files']['import-from-url']['async']['tasks']
    >['status']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.files)['2026-09']['files']['import-from-url']['async']['tasks']
          >['status']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFiles202609FilesImportFromUrlAsyncTasksTaskIdStatusQueryKey>
  >({
    queryKey: getFiles202609FilesImportFromUrlAsyncTasksTaskIdStatusQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.files['2026-09'].files['import-from-url'].async
        .tasks(params)
        .status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useFiles202609FilesImportFromUrlAsyncTasksTaskIdStatus<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.files)['2026-09']['files']['import-from-url']['async']['tasks']
        >['status']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.files)['2026-09']['files']['import-from-url']['async']['tasks']
        >['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.files)['2026-09']['files']['import-from-url']['async']['tasks']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.files)['2026-09']['files']['import-from-url']['async']['tasks']
              >['status']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFiles202609FilesImportFromUrlAsyncTasksTaskIdStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.files)['2026-09']['files']['import-from-url']['async']['tasks']
      >['status']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getFiles202609FilesImportFromUrlAsyncTasksTaskIdStatusQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFiles202609FilesImportFromUrlAsyncTasksTaskIdStatus<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.files)['2026-09']['files']['import-from-url']['async']['tasks']
        >['status']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.files)['2026-09']['files']['import-from-url']['async']['tasks']
        >['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.files)['2026-09']['files']['import-from-url']['async']['tasks']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.files)['2026-09']['files']['import-from-url']['async']['tasks']
              >['status']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFiles202609FilesImportFromUrlAsyncTasksTaskIdStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.files)['2026-09']['files']['import-from-url']['async']['tasks']
      >['status']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFiles202609FilesImportFromUrlAsyncTasksTaskIdStatusQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getFiles202609FilesSearchQueryKey(
  options?: Parameters<(typeof client.files)['2026-09']['files']['search']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['files', '/files/2026-09/files/search', keyArgs] as const
}

export function getFiles202609FilesSearchQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.files)['2026-09']['files']['search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.files)['2026-09']['files']['search']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.files)['2026-09']['files']['search']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.files)['2026-09']['files']['search']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFiles202609FilesSearchQueryKey>
  >({
    queryKey: getFiles202609FilesSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.files['2026-09'].files.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFiles202609FilesSearch<
  TData = Extract<
    Awaited<ReturnType<(typeof client.files)['2026-09']['files']['search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.files)['2026-09']['files']['search']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.files)['2026-09']['files']['search']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFiles202609FilesSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.files)['2026-09']['files']['search']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFiles202609FilesSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFiles202609FilesSearch<
  TData = Extract<
    Awaited<ReturnType<(typeof client.files)['2026-09']['files']['search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.files)['2026-09']['files']['search']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.files)['2026-09']['files']['search']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFiles202609FilesSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.files)['2026-09']['files']['search']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFiles202609FilesSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getFiles202609FilesStatPathQueryKey(
  params: Parameters<(typeof client.files)['2026-09']['files']['stat']>[0],
  options?: Parameters<ReturnType<(typeof client.files)['2026-09']['files']['stat']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['files', '/files/2026-09/files/stat/{path}', params, keyArgs] as const
}

export function getFiles202609FilesStatPathQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.files)['2026-09']['files']['stat']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.files)['2026-09']['files']['stat']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.files)['2026-09']['files']['stat']>[0],
  options?: Parameters<ReturnType<(typeof client.files)['2026-09']['files']['stat']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.files)['2026-09']['files']['stat']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFiles202609FilesStatPathQueryKey>
  >({
    queryKey: getFiles202609FilesStatPathQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.files['2026-09'].files
        .stat(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useFiles202609FilesStatPath<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.files)['2026-09']['files']['stat']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.files)['2026-09']['files']['stat']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.files)['2026-09']['files']['stat']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.files)['2026-09']['files']['stat']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFiles202609FilesStatPathQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.files)['2026-09']['files']['stat']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getFiles202609FilesStatPathQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFiles202609FilesStatPath<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.files)['2026-09']['files']['stat']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.files)['2026-09']['files']['stat']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.files)['2026-09']['files']['stat']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.files)['2026-09']['files']['stat']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFiles202609FilesStatPathQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.files)['2026-09']['files']['stat']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFiles202609FilesStatPathQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getFiles202609FilesFileIdQueryKey(
  params: Parameters<(typeof client.files)['2026-09']['files']>[0],
  options?: Parameters<ReturnType<(typeof client.files)['2026-09']['files']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['files', '/files/2026-09/files/{fileId}', params, keyArgs] as const
}

export function getFiles202609FilesFileIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.files)['2026-09']['files']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.files)['2026-09']['files']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.files)['2026-09']['files']>[0],
  options?: Parameters<ReturnType<(typeof client.files)['2026-09']['files']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.files)['2026-09']['files']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFiles202609FilesFileIdQueryKey>
  >({
    queryKey: getFiles202609FilesFileIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.files['2026-09']
        .files(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useFiles202609FilesFileId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.files)['2026-09']['files']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.files)['2026-09']['files']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.files)['2026-09']['files']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.files)['2026-09']['files']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFiles202609FilesFileIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.files)['2026-09']['files']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getFiles202609FilesFileIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFiles202609FilesFileId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.files)['2026-09']['files']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.files)['2026-09']['files']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.files)['2026-09']['files']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.files)['2026-09']['files']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFiles202609FilesFileIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.files)['2026-09']['files']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFiles202609FilesFileIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutFiles202609FilesFileIdMutationKey() {
  return ['files', '/files/2026-09/files/{fileId}', 'PUT'] as const
}

export function getPutFiles202609FilesFileIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.files)['2026-09']['files']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.files)['2026-09']['files']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.files)['2026-09']['files']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.files)['2026-09']['files']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.files)['2026-09']['files']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutFiles202609FilesFileIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.files['2026-09'].files(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutFiles202609FilesFileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.files)['2026-09']['files']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.files)['2026-09']['files']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.files)['2026-09']['files']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.files)['2026-09']['files']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client.files)['2026-09']['files']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutFiles202609FilesFileIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteFiles202609FilesFileIdMutationKey() {
  return ['files', '/files/2026-09/files/{fileId}', 'DELETE'] as const
}

export function getDeleteFiles202609FilesFileIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.files)['2026-09']['files']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.files)['2026-09']['files']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.files)['2026-09']['files']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.files)['2026-09']['files']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.files)['2026-09']['files']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteFiles202609FilesFileIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.files['2026-09'].files(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteFiles202609FilesFileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.files)['2026-09']['files']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.files)['2026-09']['files']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.files)['2026-09']['files']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.files)['2026-09']['files']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client.files)['2026-09']['files']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteFiles202609FilesFileIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchFiles202609FilesFileIdMutationKey() {
  return ['files', '/files/2026-09/files/{fileId}', 'PATCH'] as const
}

export function getPatchFiles202609FilesFileIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.files)['2026-09']['files']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.files)['2026-09']['files']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.files)['2026-09']['files']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.files)['2026-09']['files']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client.files)['2026-09']['files']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchFiles202609FilesFileIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.files['2026-09'].files(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchFiles202609FilesFileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.files)['2026-09']['files']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.files)['2026-09']['files']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.files)['2026-09']['files']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.files)['2026-09']['files']>['patch']>[0]
          options?: Parameters<ReturnType<(typeof client.files)['2026-09']['files']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchFiles202609FilesFileIdMutationOptions<TError, TOnMutateResult>(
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

export function getFiles202609FilesFileIdDownloadQueryKey(
  params: Parameters<(typeof client.files)['2026-09']['files']>[0],
) {
  return ['files', '/files/2026-09/files/{fileId}/download', params] as const
}

export function getFiles202609FilesFileIdDownloadQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.files)['2026-09']['files']>['download']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.files)['2026-09']['files']>['download']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.files)['2026-09']['files']>[0],
  options?: Parameters<ReturnType<(typeof client.files)['2026-09']['files']>['download']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.files)['2026-09']['files']>['download']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFiles202609FilesFileIdDownloadQueryKey>
  >({
    queryKey: getFiles202609FilesFileIdDownloadQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.files['2026-09']
        .files(params)
        .download.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useFiles202609FilesFileIdDownload<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.files)['2026-09']['files']>['download']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.files)['2026-09']['files']>['download']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.files)['2026-09']['files']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.files)['2026-09']['files']>['download']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFiles202609FilesFileIdDownloadQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.files)['2026-09']['files']>['download']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getFiles202609FilesFileIdDownloadQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFiles202609FilesFileIdDownload<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.files)['2026-09']['files']>['download']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.files)['2026-09']['files']>['download']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.files)['2026-09']['files']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.files)['2026-09']['files']>['download']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFiles202609FilesFileIdDownloadQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.files)['2026-09']['files']>['download']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFiles202609FilesFileIdDownloadQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteFiles202609FilesFileIdGdprDeleteMutationKey() {
  return ['files', '/files/2026-09/files/{fileId}/gdpr-delete', 'DELETE'] as const
}

export function getDeleteFiles202609FilesFileIdGdprDeleteMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.files)['2026-09']['files']>['gdpr-delete']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.files)['2026-09']['files']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.files)['2026-09']['files']>['gdpr-delete']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client.files)['2026-09']['files']>['gdpr-delete']['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.files)['2026-09']['files']>['gdpr-delete']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteFiles202609FilesFileIdGdprDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.files['2026-09']
        .files(params)
        ['gdpr-delete'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteFiles202609FilesFileIdGdprDelete<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.files)['2026-09']['files']>['gdpr-delete']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.files)['2026-09']['files']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.files)['2026-09']['files']>['gdpr-delete']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client.files)['2026-09']['files']>['gdpr-delete']['delete']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.files)['2026-09']['files']>['gdpr-delete']['delete']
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
  const mutationDefaults = getDeleteFiles202609FilesFileIdGdprDeleteMutationOptions<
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

export function getFiles202609FilesFileIdSignedUrlQueryKey(
  params: Parameters<(typeof client.files)['2026-09']['files']>[0],
  options?: Parameters<
    ReturnType<(typeof client.files)['2026-09']['files']>['signed-url']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['files', '/files/2026-09/files/{fileId}/signed-url', params, keyArgs] as const
}

export function getFiles202609FilesFileIdSignedUrlQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.files)['2026-09']['files']>['signed-url']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.files)['2026-09']['files']>['signed-url']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.files)['2026-09']['files']>[0],
  options?: Parameters<
    ReturnType<(typeof client.files)['2026-09']['files']>['signed-url']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.files)['2026-09']['files']>['signed-url']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFiles202609FilesFileIdSignedUrlQueryKey>
  >({
    queryKey: getFiles202609FilesFileIdSignedUrlQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.files['2026-09']
        .files(params)
        ['signed-url'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useFiles202609FilesFileIdSignedUrl<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.files)['2026-09']['files']>['signed-url']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.files)['2026-09']['files']>['signed-url']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.files)['2026-09']['files']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.files)['2026-09']['files']>['signed-url']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFiles202609FilesFileIdSignedUrlQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.files)['2026-09']['files']>['signed-url']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getFiles202609FilesFileIdSignedUrlQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFiles202609FilesFileIdSignedUrl<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.files)['2026-09']['files']>['signed-url']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.files)['2026-09']['files']>['signed-url']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.files)['2026-09']['files']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.files)['2026-09']['files']>['signed-url']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFiles202609FilesFileIdSignedUrlQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.files)['2026-09']['files']>['signed-url']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFiles202609FilesFileIdSignedUrlQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostFiles202609FoldersMutationKey() {
  return ['files', '/files/2026-09/folders', 'POST'] as const
}

export function getPostFiles202609FoldersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.files)['2026-09']['folders']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.files)['2026-09']['folders']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.files)['2026-09']['folders']['post']>[0]
      options?: Parameters<(typeof client.files)['2026-09']['folders']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFiles202609FoldersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.files['2026-09'].folders.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFiles202609Folders<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.files)['2026-09']['folders']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.files)['2026-09']['folders']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.files)['2026-09']['folders']['post']>[0]
          options?: Parameters<(typeof client.files)['2026-09']['folders']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFiles202609FoldersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getFiles202609FoldersSearchQueryKey(
  options?: Parameters<(typeof client.files)['2026-09']['folders']['search']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['files', '/files/2026-09/folders/search', keyArgs] as const
}

export function getFiles202609FoldersSearchQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.files)['2026-09']['folders']['search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.files)['2026-09']['folders']['search']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.files)['2026-09']['folders']['search']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.files)['2026-09']['folders']['search']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFiles202609FoldersSearchQueryKey>
  >({
    queryKey: getFiles202609FoldersSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.files['2026-09'].folders.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFiles202609FoldersSearch<
  TData = Extract<
    Awaited<ReturnType<(typeof client.files)['2026-09']['folders']['search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.files)['2026-09']['folders']['search']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.files)['2026-09']['folders']['search']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFiles202609FoldersSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.files)['2026-09']['folders']['search']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFiles202609FoldersSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFiles202609FoldersSearch<
  TData = Extract<
    Awaited<ReturnType<(typeof client.files)['2026-09']['folders']['search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.files)['2026-09']['folders']['search']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.files)['2026-09']['folders']['search']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFiles202609FoldersSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.files)['2026-09']['folders']['search']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFiles202609FoldersSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getFiles202609FoldersFolderIdQueryKey(
  params: Parameters<(typeof client.files)['2026-09']['folders']>[0],
  options?: Parameters<ReturnType<(typeof client.files)['2026-09']['folders']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['files', '/files/2026-09/folders/{folderId}', params, keyArgs] as const
}

export function getFiles202609FoldersFolderIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.files)['2026-09']['folders']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.files)['2026-09']['folders']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.files)['2026-09']['folders']>[0],
  options?: Parameters<ReturnType<(typeof client.files)['2026-09']['folders']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.files)['2026-09']['folders']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFiles202609FoldersFolderIdQueryKey>
  >({
    queryKey: getFiles202609FoldersFolderIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.files['2026-09']
        .folders(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useFiles202609FoldersFolderId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.files)['2026-09']['folders']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.files)['2026-09']['folders']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.files)['2026-09']['folders']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.files)['2026-09']['folders']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFiles202609FoldersFolderIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.files)['2026-09']['folders']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getFiles202609FoldersFolderIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFiles202609FoldersFolderId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.files)['2026-09']['folders']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.files)['2026-09']['folders']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.files)['2026-09']['folders']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.files)['2026-09']['folders']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFiles202609FoldersFolderIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.files)['2026-09']['folders']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFiles202609FoldersFolderIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteFiles202609FoldersFolderIdMutationKey() {
  return ['files', '/files/2026-09/folders/{folderId}', 'DELETE'] as const
}

export function getDeleteFiles202609FoldersFolderIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.files)['2026-09']['folders']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.files)['2026-09']['folders']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.files)['2026-09']['folders']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.files)['2026-09']['folders']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.files)['2026-09']['folders']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteFiles202609FoldersFolderIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.files['2026-09'].folders(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteFiles202609FoldersFolderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.files)['2026-09']['folders']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.files)['2026-09']['folders']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.files)['2026-09']['folders']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.files)['2026-09']['folders']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client.files)['2026-09']['folders']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteFiles202609FoldersFolderIdMutationOptions<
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

export function getPatchFiles202609FoldersFolderIdMutationKey() {
  return ['files', '/files/2026-09/folders/{folderId}', 'PATCH'] as const
}

export function getPatchFiles202609FoldersFolderIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.files)['2026-09']['folders']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.files)['2026-09']['folders']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.files)['2026-09']['folders']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.files)['2026-09']['folders']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client.files)['2026-09']['folders']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchFiles202609FoldersFolderIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.files['2026-09'].folders(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchFiles202609FoldersFolderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.files)['2026-09']['folders']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.files)['2026-09']['folders']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.files)['2026-09']['folders']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.files)['2026-09']['folders']>['patch']>[0]
          options?: Parameters<ReturnType<(typeof client.files)['2026-09']['folders']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchFiles202609FoldersFolderIdMutationOptions<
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

export function getFiles202609FoldersFolderPathQueryKey(
  params: Parameters<(typeof client.files)['2026-09']['folders']>[0],
  options?: Parameters<ReturnType<(typeof client.files)['2026-09']['folders']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['files', '/files/2026-09/folders/{folderPath}', params, keyArgs] as const
}

export function getFiles202609FoldersFolderPathQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.files)['2026-09']['folders']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.files)['2026-09']['folders']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.files)['2026-09']['folders']>[0],
  options?: Parameters<ReturnType<(typeof client.files)['2026-09']['folders']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.files)['2026-09']['folders']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFiles202609FoldersFolderPathQueryKey>
  >({
    queryKey: getFiles202609FoldersFolderPathQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.files['2026-09']
        .folders(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useFiles202609FoldersFolderPath<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.files)['2026-09']['folders']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.files)['2026-09']['folders']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.files)['2026-09']['folders']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.files)['2026-09']['folders']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFiles202609FoldersFolderPathQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.files)['2026-09']['folders']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getFiles202609FoldersFolderPathQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFiles202609FoldersFolderPath<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.files)['2026-09']['folders']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.files)['2026-09']['folders']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.files)['2026-09']['folders']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.files)['2026-09']['folders']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFiles202609FoldersFolderPathQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.files)['2026-09']['folders']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFiles202609FoldersFolderPathQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteFiles202609FoldersFolderPathMutationKey() {
  return ['files', '/files/2026-09/folders/{folderPath}', 'DELETE'] as const
}

export function getDeleteFiles202609FoldersFolderPathMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.files)['2026-09']['folders']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.files)['2026-09']['folders']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.files)['2026-09']['folders']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.files)['2026-09']['folders']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.files)['2026-09']['folders']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteFiles202609FoldersFolderPathMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.files['2026-09'].folders(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteFiles202609FoldersFolderPath<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.files)['2026-09']['folders']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.files)['2026-09']['folders']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.files)['2026-09']['folders']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.files)['2026-09']['folders']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client.files)['2026-09']['folders']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteFiles202609FoldersFolderPathMutationOptions<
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
