import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getPathKey() {
  return ['path'] as const
}

export function getUploadsKey() {
  return ['uploads'] as const
}

export function getPutPathMutationKey() {
  return ['path', '/path', 'PUT'] as const
}

export function getPutPathMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.path.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.path.put>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.path.put>[0]
      options?: Parameters<typeof client.path.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutPathMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.path.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutPath<
  TError = Exclude<Awaited<ReturnType<typeof client.path.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.path.put>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.path.put>[0]
            options?: Parameters<typeof client.path.put>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutPathMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUploadsMutationKey() {
  return ['uploads', '/uploads', 'POST'] as const
}

export function getPostUploadsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.uploads.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.uploads.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.uploads.post>[0]
      options?: Parameters<typeof client.uploads.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUploadsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.uploads.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUploads<
  TError = Exclude<Awaited<ReturnType<typeof client.uploads.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.uploads.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.uploads.post>[0]
            options?: Parameters<typeof client.uploads.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUploadsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUploadsReportMutationKey() {
  return ['uploads', '/uploads/report', 'POST'] as const
}

export function getPostUploadsReportMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.uploads.report.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.uploads.report.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.uploads.report.post>[0]
      options?: Parameters<typeof client.uploads.report.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUploadsReportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.uploads.report.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUploadsReport<
  TError = Exclude<Awaited<ReturnType<typeof client.uploads.report.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.uploads.report.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.uploads.report.post>[0]
            options?: Parameters<typeof client.uploads.report.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUploadsReportMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUploadsValidateDocumentMutationKey() {
  return ['uploads', '/uploads/validate_document', 'POST'] as const
}

export function getPostUploadsValidateDocumentMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.uploads.validate_document.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.uploads.validate_document.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.uploads.validate_document.post>[0]
      options?: Parameters<typeof client.uploads.validate_document.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUploadsValidateDocumentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.uploads.validate_document.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUploadsValidateDocument<
  TError = Exclude<
    Awaited<ReturnType<typeof client.uploads.validate_document.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.uploads.validate_document.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.uploads.validate_document.post>[0]
            options?: Parameters<typeof client.uploads.validate_document.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostUploadsValidateDocumentMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getUploadsIdQueryKey(params: Parameters<typeof client.uploads>[0]) {
  return ['uploads', '/uploads/{id}', params] as const
}

export function getUploadsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.uploads>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.uploads>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.uploads>[0],
  options?: Parameters<ReturnType<typeof client.uploads>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.uploads>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUploadsIdQueryKey>
  >({
    queryKey: getUploadsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .uploads(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUploadsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.uploads>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.uploads>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.uploads>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.uploads>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUploadsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.uploads>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUploadsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getUploadsIdDownloadQueryKey(params: Parameters<typeof client.uploads>[0]) {
  return ['uploads', '/uploads/{id}/download', params] as const
}

export function getUploadsIdDownloadQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.uploads>['download']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.uploads>['download']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.uploads>[0],
  options?: Parameters<ReturnType<typeof client.uploads>['download']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.uploads>['download']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUploadsIdDownloadQueryKey>
  >({
    queryKey: getUploadsIdDownloadQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .uploads(params)
        .download.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createUploadsIdDownload<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.uploads>['download']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.uploads>['download']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.uploads>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.uploads>['download']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getUploadsIdDownloadQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.uploads>['download']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getUploadsIdDownloadQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}
