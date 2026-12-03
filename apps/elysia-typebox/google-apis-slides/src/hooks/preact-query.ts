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

export function getPostV1PresentationsMutationKey() {
  return ['v1', '/v1/presentations', 'POST'] as const
}

export function getPostV1PresentationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.presentations.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.presentations.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.presentations.post>[0]
      options?: Parameters<typeof client.v1.presentations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PresentationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.presentations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Presentations<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.presentations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.presentations.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.presentations.post>[0]
          options?: Parameters<typeof client.v1.presentations.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1PresentationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1PresentationsPresentationIdQueryKey(
  params: Parameters<typeof client.v1.presentations>[0],
) {
  return ['v1', '/v1/presentations/{presentationId}', params] as const
}

export function getV1PresentationsPresentationIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.presentations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.presentations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.presentations>[0],
  options?: Parameters<ReturnType<typeof client.v1.presentations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.presentations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PresentationsPresentationIdQueryKey>
  >({
    queryKey: getV1PresentationsPresentationIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .presentations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1PresentationsPresentationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.presentations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.presentations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.presentations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.presentations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PresentationsPresentationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.presentations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1PresentationsPresentationIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1PresentationsPresentationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.presentations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.presentations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.presentations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.presentations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PresentationsPresentationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.presentations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1PresentationsPresentationIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1PresentationsPresentationIdPagesPageObjectIdQueryKey(
  params: Parameters<typeof client.v1.presentations>[0],
  params2: Parameters<ReturnType<typeof client.v1.presentations>['pages']>[0],
) {
  return ['v1', '/v1/presentations/{presentationId}/pages/{pageObjectId}', params, params2] as const
}

export function getV1PresentationsPresentationIdPagesPageObjectIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.presentations>['pages']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.presentations>['pages']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.presentations>[0],
  params2: Parameters<ReturnType<typeof client.v1.presentations>['pages']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.presentations>['pages']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.presentations>['pages']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PresentationsPresentationIdPagesPageObjectIdQueryKey>
  >({
    queryKey: getV1PresentationsPresentationIdPagesPageObjectIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .presentations(params)
        .pages(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1PresentationsPresentationIdPagesPageObjectId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.presentations>['pages']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.presentations>['pages']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.presentations>[0],
  params2: Parameters<ReturnType<typeof client.v1.presentations>['pages']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.presentations>['pages']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PresentationsPresentationIdPagesPageObjectIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.presentations>['pages']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1PresentationsPresentationIdPagesPageObjectIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1PresentationsPresentationIdPagesPageObjectId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.presentations>['pages']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.presentations>['pages']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.presentations>[0],
  params2: Parameters<ReturnType<typeof client.v1.presentations>['pages']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.presentations>['pages']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PresentationsPresentationIdPagesPageObjectIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.presentations>['pages']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1PresentationsPresentationIdPagesPageObjectIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1PresentationsPresentationIdPagesPageObjectIdThumbnailQueryKey(
  params: Parameters<typeof client.v1.presentations>[0],
  params2: Parameters<ReturnType<typeof client.v1.presentations>['pages']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.presentations>['pages']>['thumbnail']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/presentations/{presentationId}/pages/{pageObjectId}/thumbnail',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getV1PresentationsPresentationIdPagesPageObjectIdThumbnailQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.presentations>['pages']>['thumbnail']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.presentations>['pages']>['thumbnail']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.presentations>[0],
  params2: Parameters<ReturnType<typeof client.v1.presentations>['pages']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.presentations>['pages']>['thumbnail']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.presentations>['pages']>['thumbnail']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PresentationsPresentationIdPagesPageObjectIdThumbnailQueryKey>
  >({
    queryKey: getV1PresentationsPresentationIdPagesPageObjectIdThumbnailQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .presentations(params)
        .pages(params2)
        .thumbnail.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1PresentationsPresentationIdPagesPageObjectIdThumbnail<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.presentations>['pages']>['thumbnail']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.presentations>['pages']>['thumbnail']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.presentations>[0],
  params2: Parameters<ReturnType<typeof client.v1.presentations>['pages']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.presentations>['pages']>['thumbnail']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PresentationsPresentationIdPagesPageObjectIdThumbnailQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.presentations>['pages']>['thumbnail']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1PresentationsPresentationIdPagesPageObjectIdThumbnailQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1PresentationsPresentationIdPagesPageObjectIdThumbnail<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.presentations>['pages']>['thumbnail']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.presentations>['pages']>['thumbnail']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.presentations>[0],
  params2: Parameters<ReturnType<typeof client.v1.presentations>['pages']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.presentations>['pages']>['thumbnail']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PresentationsPresentationIdPagesPageObjectIdThumbnailQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.presentations>['pages']>['thumbnail']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1PresentationsPresentationIdPagesPageObjectIdThumbnailQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}
