import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.files)['2026-09']['files']['import-from-url']['async']['tasks']>[0]
  >,
) {
  return [
    'files',
    '/files/2026-09/files/import-from-url/async/tasks/{taskId}/status',
    toValue(params),
  ] as const
}

export function getFiles202609FilesImportFromUrlAsyncTasksTaskIdStatusQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.files)['2026-09']['files']['import-from-url']['async']['tasks']>[0]
  >,
  options?: Parameters<
    ReturnType<
      (typeof client.files)['2026-09']['files']['import-from-url']['async']['tasks']
    >['status']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getFiles202609FilesImportFromUrlAsyncTasksTaskIdStatusQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.files['2026-09'].files['import-from-url'].async
        .tasks(toValue(params))
        .status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.files)['2026-09']['files']['import-from-url']['async']['tasks']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getFiles202609FilesImportFromUrlAsyncTasksTaskIdStatusQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getFiles202609FilesImportFromUrlAsyncTasksTaskIdStatusQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.files['2026-09'].files['import-from-url'].async
          .tasks(toValue(params))
          .status.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getFiles202609FilesSearchQueryOptions(
  options?: Parameters<(typeof client.files)['2026-09']['files']['search']['get']>[0],
) {
  return {
    queryKey: getFiles202609FilesSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.files['2026-09'].files.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.files)['2026-09']['files']['search']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.files)['2026-09']['files']['search']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFiles202609FilesSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.files)['2026-09']['files']['search']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getFiles202609FilesSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.files['2026-09'].files.search.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getFiles202609FilesStatPathQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.files)['2026-09']['files']['stat']>[0]>,
  options?: Parameters<ReturnType<(typeof client.files)['2026-09']['files']['stat']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['files', '/files/2026-09/files/stat/{path}', toValue(params), keyArgs] as const
}

export function getFiles202609FilesStatPathQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.files)['2026-09']['files']['stat']>[0]>,
  options?: Parameters<ReturnType<(typeof client.files)['2026-09']['files']['stat']>['get']>[0],
) {
  return {
    queryKey: computed(() => getFiles202609FilesStatPathQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.files['2026-09'].files
        .stat(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.files)['2026-09']['files']['stat']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.files)['2026-09']['files']['stat']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.files)['2026-09']['files']['stat']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getFiles202609FilesStatPathQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getFiles202609FilesStatPathQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.files['2026-09'].files
          .stat(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getFiles202609FilesFileIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.files)['2026-09']['files']>[0]>,
  options?: Parameters<ReturnType<(typeof client.files)['2026-09']['files']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['files', '/files/2026-09/files/{fileId}', toValue(params), keyArgs] as const
}

export function getFiles202609FilesFileIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.files)['2026-09']['files']>[0]>,
  options?: Parameters<ReturnType<(typeof client.files)['2026-09']['files']>['get']>[0],
) {
  return {
    queryKey: computed(() => getFiles202609FilesFileIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.files['2026-09']
        .files(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.files)['2026-09']['files']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.files)['2026-09']['files']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.files)['2026-09']['files']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFiles202609FilesFileIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getFiles202609FilesFileIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.files['2026-09']
          .files(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.files)['2026-09']['files']>[0]>) {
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
      const { data, error } = await client.files['2026-09']
        .files(toValue(params))
        .put(body, options)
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
  params: MaybeRefOrGetter<Parameters<(typeof client.files)['2026-09']['files']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.files)['2026-09']['files']>[0]>) {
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
      const { data, error } = await client.files['2026-09']
        .files(toValue(params))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<(typeof client.files)['2026-09']['files']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.files)['2026-09']['files']>[0]>) {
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
      const { data, error } = await client.files['2026-09']
        .files(toValue(params))
        .patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<(typeof client.files)['2026-09']['files']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.files)['2026-09']['files']>[0]>,
) {
  return ['files', '/files/2026-09/files/{fileId}/download', toValue(params)] as const
}

export function getFiles202609FilesFileIdDownloadQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.files)['2026-09']['files']>[0]>,
  options?: Parameters<ReturnType<(typeof client.files)['2026-09']['files']>['download']['get']>[0],
) {
  return {
    queryKey: computed(() => getFiles202609FilesFileIdDownloadQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.files['2026-09']
        .files(toValue(params))
        .download.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.files)['2026-09']['files']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.files)['2026-09']['files']>['download']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.files)['2026-09']['files']>['download']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getFiles202609FilesFileIdDownloadQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getFiles202609FilesFileIdDownloadQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.files['2026-09']
          .files(toValue(params))
          .download.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.files)['2026-09']['files']>[0]>) {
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
        .files(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<(typeof client.files)['2026-09']['files']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.files)['2026-09']['files']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client.files)['2026-09']['files']>['signed-url']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['files', '/files/2026-09/files/{fileId}/signed-url', toValue(params), keyArgs] as const
}

export function getFiles202609FilesFileIdSignedUrlQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.files)['2026-09']['files']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client.files)['2026-09']['files']>['signed-url']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getFiles202609FilesFileIdSignedUrlQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.files['2026-09']
        .files(toValue(params))
        ['signed-url'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.files)['2026-09']['files']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.files)['2026-09']['files']>['signed-url']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.files)['2026-09']['files']>['signed-url']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getFiles202609FilesFileIdSignedUrlQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getFiles202609FilesFileIdSignedUrlQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.files['2026-09']
          .files(toValue(params))
          ['signed-url'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getFiles202609FoldersSearchQueryOptions(
  options?: Parameters<(typeof client.files)['2026-09']['folders']['search']['get']>[0],
) {
  return {
    queryKey: getFiles202609FoldersSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.files['2026-09'].folders.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.files)['2026-09']['folders']['search']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.files)['2026-09']['folders']['search']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFiles202609FoldersSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.files)['2026-09']['folders']['search']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getFiles202609FoldersSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.files['2026-09'].folders.search.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getFiles202609FoldersFolderIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.files)['2026-09']['folders']>[0]>,
  options?: Parameters<ReturnType<(typeof client.files)['2026-09']['folders']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['files', '/files/2026-09/folders/{folderId}', toValue(params), keyArgs] as const
}

export function getFiles202609FoldersFolderIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.files)['2026-09']['folders']>[0]>,
  options?: Parameters<ReturnType<(typeof client.files)['2026-09']['folders']>['get']>[0],
) {
  return {
    queryKey: computed(() => getFiles202609FoldersFolderIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.files['2026-09']
        .folders(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.files)['2026-09']['folders']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.files)['2026-09']['folders']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.files)['2026-09']['folders']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFiles202609FoldersFolderIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getFiles202609FoldersFolderIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.files['2026-09']
          .folders(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.files)['2026-09']['folders']>[0]>) {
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
      const { data, error } = await client.files['2026-09']
        .folders(toValue(params))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<(typeof client.files)['2026-09']['folders']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.files)['2026-09']['folders']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.files)['2026-09']['folders']>['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client.files)['2026-09']['folders']>['delete']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.files)['2026-09']['folders']>[0]>) {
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
      const { data, error } = await client.files['2026-09']
        .folders(toValue(params))
        .patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<(typeof client.files)['2026-09']['folders']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.files)['2026-09']['folders']>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.files)['2026-09']['folders']>['patch']>[0]
            options?: Parameters<
              ReturnType<(typeof client.files)['2026-09']['folders']>['patch']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.files)['2026-09']['folders']>[0]>,
  options?: Parameters<ReturnType<(typeof client.files)['2026-09']['folders']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['files', '/files/2026-09/folders/{folderPath}', toValue(params), keyArgs] as const
}

export function getFiles202609FoldersFolderPathQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.files)['2026-09']['folders']>[0]>,
  options?: Parameters<ReturnType<(typeof client.files)['2026-09']['folders']>['get']>[0],
) {
  return {
    queryKey: computed(() => getFiles202609FoldersFolderPathQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.files['2026-09']
        .folders(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.files)['2026-09']['folders']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.files)['2026-09']['folders']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.files)['2026-09']['folders']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFiles202609FoldersFolderPathQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getFiles202609FoldersFolderPathQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.files['2026-09']
          .folders(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.files)['2026-09']['folders']>[0]>) {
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
      const { data, error } = await client.files['2026-09']
        .folders(toValue(params))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<(typeof client.files)['2026-09']['folders']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.files)['2026-09']['folders']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.files)['2026-09']['folders']>['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client.files)['2026-09']['folders']>['delete']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
