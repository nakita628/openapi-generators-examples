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

export function getVersionsKey() {
  return ['versions'] as const
}

export function getPostVersionsPublishAnonMutationKey() {
  return ['versions', '/versions/publish/anon', 'POST'] as const
}

export function getPostVersionsPublishAnonMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.versions.publish.anon.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.versions.publish.anon.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.versions.publish.anon.post>[0]
      options?: Parameters<typeof client.versions.publish.anon.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVersionsPublishAnonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.versions.publish.anon.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVersionsPublishAnon<
  TError = Exclude<Awaited<ReturnType<typeof client.versions.publish.anon.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.versions.publish.anon.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.versions.publish.anon.post>[0]
          options?: Parameters<typeof client.versions.publish.anon.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVersionsPublishAnonMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getVersionsVersionIdExportFormatQueryKey(
  params: Parameters<typeof client.versions>[0],
  params2: Parameters<ReturnType<typeof client.versions>['export']>[0],
) {
  return ['versions', '/versions/{versionId}/export/{format}', params, params2] as const
}

export function getVersionsVersionIdExportFormatQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.versions>['export']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.versions>['export']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.versions>[0],
  params2: Parameters<ReturnType<typeof client.versions>['export']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.versions>['export']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.versions>['export']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVersionsVersionIdExportFormatQueryKey>
  >({
    queryKey: getVersionsVersionIdExportFormatQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .versions(params)
        .export(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useVersionsVersionIdExportFormat<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.versions>['export']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.versions>['export']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.versions>[0],
  params2: Parameters<ReturnType<typeof client.versions>['export']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.versions>['export']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVersionsVersionIdExportFormatQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.versions>['export']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getVersionsVersionIdExportFormatQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseVersionsVersionIdExportFormat<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.versions>['export']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.versions>['export']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.versions>[0],
  params2: Parameters<ReturnType<typeof client.versions>['export']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.versions>['export']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVersionsVersionIdExportFormatQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.versions>['export']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getVersionsVersionIdExportFormatQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutVersionsVersionIdImportMutationKey() {
  return ['versions', '/versions/{versionId}/import', 'PUT'] as const
}

export function getPutVersionsVersionIdImportMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.versions>['import']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.versions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.versions>['import']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.versions>['import']['put']>[0]
      options?: Parameters<ReturnType<typeof client.versions>['import']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutVersionsVersionIdImportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.versions(params).import.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutVersionsVersionIdImport<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.versions>['import']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.versions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.versions>['import']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.versions>['import']['put']>[0]
          options?: Parameters<ReturnType<typeof client.versions>['import']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutVersionsVersionIdImportMutationOptions<TError, TOnMutateResult>(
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

export function getPostVersionsVersionIdPublishMutationKey() {
  return ['versions', '/versions/{versionId}/publish', 'POST'] as const
}

export function getPostVersionsVersionIdPublishMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.versions>['publish']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.versions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.versions>['publish']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.versions>['publish']['post']>[0]
      options?: Parameters<ReturnType<typeof client.versions>['publish']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVersionsVersionIdPublishMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.versions(params).publish.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVersionsVersionIdPublish<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.versions>['publish']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.versions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.versions>['publish']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.versions>['publish']['post']>[0]
          options?: Parameters<ReturnType<typeof client.versions>['publish']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVersionsVersionIdPublishMutationOptions<TError, TOnMutateResult>(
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

export function getPutVersionsVersionIdUnpublishMutationKey() {
  return ['versions', '/versions/{versionId}/unpublish', 'PUT'] as const
}

export function getPutVersionsVersionIdUnpublishMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.versions>['unpublish']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.versions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.versions>['unpublish']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.versions>['unpublish']['put']>[0]
      options?: Parameters<ReturnType<typeof client.versions>['unpublish']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutVersionsVersionIdUnpublishMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.versions(params).unpublish.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutVersionsVersionIdUnpublish<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.versions>['unpublish']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.versions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.versions>['unpublish']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.versions>['unpublish']['put']>[0]
          options?: Parameters<ReturnType<typeof client.versions>['unpublish']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutVersionsVersionIdUnpublishMutationOptions<TError, TOnMutateResult>(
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
