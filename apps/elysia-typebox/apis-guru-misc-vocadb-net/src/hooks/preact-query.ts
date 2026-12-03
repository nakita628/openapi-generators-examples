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

export function getApiKey() {
  return ['api'] as const
}

export function getApiActivityEntriesQueryKey(
  options?: Parameters<typeof client.api.activityEntries.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/activityEntries', keyArgs] as const
}

export function getApiActivityEntriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.activityEntries.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.activityEntries.get>>['error'], null>,
>(options?: Parameters<typeof client.api.activityEntries.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.activityEntries.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiActivityEntriesQueryKey>
  >({
    queryKey: getApiActivityEntriesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.activityEntries.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiActivityEntries<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.activityEntries.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.activityEntries.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.activityEntries.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiActivityEntriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.activityEntries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiActivityEntriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiActivityEntries<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.activityEntries.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.activityEntries.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.activityEntries.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiActivityEntriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.activityEntries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiActivityEntriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiAlbumsQueryKey(options?: Parameters<typeof client.api.albums.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/albums', keyArgs] as const
}

export function getApiAlbumsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.albums.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.albums.get>>['error'], null>,
>(options?: Parameters<typeof client.api.albums.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.albums.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiAlbumsQueryKey>
  >({
    queryKey: getApiAlbumsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.albums.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiAlbums<
  TData = Extract<Awaited<ReturnType<typeof client.api.albums.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.albums.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.albums.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiAlbumsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.albums.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiAlbumsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiAlbums<
  TData = Extract<Awaited<ReturnType<typeof client.api.albums.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.albums.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.albums.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiAlbumsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.albums.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiAlbumsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiAlbumsCommentsCommentIdMutationKey() {
  return ['api', '/api/albums/comments/{commentId}', 'POST'] as const
}

export function getPostApiAlbumsCommentsCommentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.albums.comments>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.albums.comments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.albums.comments>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.albums.comments>['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.albums.comments>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAlbumsCommentsCommentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.albums.comments(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiAlbumsCommentsCommentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.albums.comments>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.albums.comments>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.albums.comments>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.albums.comments>['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.albums.comments>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiAlbumsCommentsCommentIdMutationOptions<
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

export function getDeleteApiAlbumsCommentsCommentIdMutationKey() {
  return ['api', '/api/albums/comments/{commentId}', 'DELETE'] as const
}

export function getDeleteApiAlbumsCommentsCommentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.albums.comments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.albums.comments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.albums.comments>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.albums.comments>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.albums.comments>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiAlbumsCommentsCommentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.albums.comments(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiAlbumsCommentsCommentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.albums.comments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.albums.comments>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.albums.comments>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.albums.comments>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.albums.comments>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiAlbumsCommentsCommentIdMutationOptions<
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

export function getApiAlbumsNamesQueryKey(
  options?: Parameters<typeof client.api.albums.names.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/albums/names', keyArgs] as const
}

export function getApiAlbumsNamesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.albums.names.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.albums.names.get>>['error'], null>,
>(options?: Parameters<typeof client.api.albums.names.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.albums.names.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiAlbumsNamesQueryKey>
  >({
    queryKey: getApiAlbumsNamesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.albums.names.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiAlbumsNames<
  TData = Extract<Awaited<ReturnType<typeof client.api.albums.names.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.albums.names.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.albums.names.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiAlbumsNamesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.albums.names.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiAlbumsNamesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiAlbumsNames<
  TData = Extract<Awaited<ReturnType<typeof client.api.albums.names.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.albums.names.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.albums.names.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiAlbumsNamesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.albums.names.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiAlbumsNamesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiAlbumsNewQueryKey(options?: Parameters<typeof client.api.albums.new.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/albums/new', keyArgs] as const
}

export function getApiAlbumsNewQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.albums.new.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.albums.new.get>>['error'], null>,
>(options?: Parameters<typeof client.api.albums.new.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.albums.new.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiAlbumsNewQueryKey>
  >({
    queryKey: getApiAlbumsNewQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.albums.new.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiAlbumsNew<
  TData = Extract<Awaited<ReturnType<typeof client.api.albums.new.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.albums.new.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.albums.new.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiAlbumsNewQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.albums.new.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiAlbumsNewQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiAlbumsNew<
  TData = Extract<Awaited<ReturnType<typeof client.api.albums.new.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.albums.new.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.albums.new.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiAlbumsNewQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.albums.new.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiAlbumsNewQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiAlbumsTopQueryKey(options?: Parameters<typeof client.api.albums.top.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/albums/top', keyArgs] as const
}

export function getApiAlbumsTopQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.albums.top.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.albums.top.get>>['error'], null>,
>(options?: Parameters<typeof client.api.albums.top.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.albums.top.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiAlbumsTopQueryKey>
  >({
    queryKey: getApiAlbumsTopQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.albums.top.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiAlbumsTop<
  TData = Extract<Awaited<ReturnType<typeof client.api.albums.top.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.albums.top.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.albums.top.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiAlbumsTopQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.albums.top.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiAlbumsTopQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiAlbumsTop<
  TData = Extract<Awaited<ReturnType<typeof client.api.albums.top.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.albums.top.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.albums.top.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiAlbumsTopQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.albums.top.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiAlbumsTopQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiAlbumsIdQueryKey(
  params: Parameters<typeof client.api.albums>[0],
  options?: Parameters<ReturnType<typeof client.api.albums>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/albums/{id}', params, keyArgs] as const
}

export function getApiAlbumsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.albums>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.albums>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.albums>[0],
  options?: Parameters<ReturnType<typeof client.api.albums>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.albums>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAlbumsIdQueryKey>
  >({
    queryKey: getApiAlbumsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .albums(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiAlbumsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.albums>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.albums>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.albums>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.albums>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiAlbumsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.albums>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiAlbumsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiAlbumsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.albums>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.albums>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.albums>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.albums>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiAlbumsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.albums>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiAlbumsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteApiAlbumsIdMutationKey() {
  return ['api', '/api/albums/{id}', 'DELETE'] as const
}

export function getDeleteApiAlbumsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.albums>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.albums>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.albums>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.albums>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.albums>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiAlbumsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.albums(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiAlbumsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.albums>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.albums>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.albums>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.albums>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.albums>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiAlbumsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiAlbumsIdCommentsQueryKey(params: Parameters<typeof client.api.albums>[0]) {
  return ['api', '/api/albums/{id}/comments', params] as const
}

export function getApiAlbumsIdCommentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.albums>['comments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.albums>['comments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.albums>[0],
  options?: Parameters<ReturnType<typeof client.api.albums>['comments']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.albums>['comments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAlbumsIdCommentsQueryKey>
  >({
    queryKey: getApiAlbumsIdCommentsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .albums(params)
        .comments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiAlbumsIdComments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.albums>['comments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.albums>['comments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.albums>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.albums>['comments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiAlbumsIdCommentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.albums>['comments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiAlbumsIdCommentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiAlbumsIdComments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.albums>['comments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.albums>['comments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.albums>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.albums>['comments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiAlbumsIdCommentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.albums>['comments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiAlbumsIdCommentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiAlbumsIdCommentsMutationKey() {
  return ['api', '/api/albums/{id}/comments', 'POST'] as const
}

export function getPostApiAlbumsIdCommentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.albums>['comments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.albums>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.albums>['comments']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.albums>['comments']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.albums>['comments']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAlbumsIdCommentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.albums(params).comments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiAlbumsIdComments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.albums>['comments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.albums>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.albums>['comments']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.albums>['comments']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.albums>['comments']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiAlbumsIdCommentsMutationOptions<TError, TOnMutateResult>(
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

export function getApiAlbumsIdReviewsQueryKey(
  params: Parameters<typeof client.api.albums>[0],
  options?: Parameters<ReturnType<typeof client.api.albums>['reviews']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/albums/{id}/reviews', params, keyArgs] as const
}

export function getApiAlbumsIdReviewsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.albums>['reviews']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.albums>['reviews']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.albums>[0],
  options?: Parameters<ReturnType<typeof client.api.albums>['reviews']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.albums>['reviews']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAlbumsIdReviewsQueryKey>
  >({
    queryKey: getApiAlbumsIdReviewsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .albums(params)
        .reviews.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiAlbumsIdReviews<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.albums>['reviews']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.albums>['reviews']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.albums>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.albums>['reviews']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiAlbumsIdReviewsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.albums>['reviews']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiAlbumsIdReviewsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiAlbumsIdReviews<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.albums>['reviews']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.albums>['reviews']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.albums>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.albums>['reviews']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiAlbumsIdReviewsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.albums>['reviews']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiAlbumsIdReviewsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiAlbumsIdReviewsMutationKey() {
  return ['api', '/api/albums/{id}/reviews', 'POST'] as const
}

export function getPostApiAlbumsIdReviewsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.albums>['reviews']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.albums>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.albums>['reviews']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.albums>['reviews']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.albums>['reviews']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAlbumsIdReviewsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.albums(params).reviews.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiAlbumsIdReviews<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.albums>['reviews']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.albums>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.albums>['reviews']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.albums>['reviews']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.albums>['reviews']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiAlbumsIdReviewsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiAlbumsIdReviewsReviewIdMutationKey() {
  return ['api', '/api/albums/{id}/reviews/{reviewId}', 'DELETE'] as const
}

export function getDeleteApiAlbumsIdReviewsReviewIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.albums>['reviews']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.albums>[0],
  params2: Parameters<ReturnType<typeof client.api.albums>['reviews']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.albums>['reviews']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.api.albums>['reviews']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.api.albums>['reviews']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiAlbumsIdReviewsReviewIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.albums(params).reviews(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiAlbumsIdReviewsReviewId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.albums>['reviews']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.albums>[0],
  params2: Parameters<ReturnType<typeof client.api.albums>['reviews']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.albums>['reviews']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.api.albums>['reviews']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.albums>['reviews']>['delete']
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
  const mutationDefaults = getDeleteApiAlbumsIdReviewsReviewIdMutationOptions<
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

export function getApiAlbumsIdTracksQueryKey(
  params: Parameters<typeof client.api.albums>[0],
  options?: Parameters<ReturnType<typeof client.api.albums>['tracks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/albums/{id}/tracks', params, keyArgs] as const
}

export function getApiAlbumsIdTracksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.albums>['tracks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.albums>['tracks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.albums>[0],
  options?: Parameters<ReturnType<typeof client.api.albums>['tracks']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.albums>['tracks']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAlbumsIdTracksQueryKey>
  >({
    queryKey: getApiAlbumsIdTracksQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .albums(params)
        .tracks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiAlbumsIdTracks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.albums>['tracks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.albums>['tracks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.albums>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.albums>['tracks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiAlbumsIdTracksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.albums>['tracks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiAlbumsIdTracksQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiAlbumsIdTracks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.albums>['tracks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.albums>['tracks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.albums>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.albums>['tracks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiAlbumsIdTracksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.albums>['tracks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiAlbumsIdTracksQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiAlbumsIdTracksFieldsQueryKey(
  params: Parameters<typeof client.api.albums>[0],
  options?: Parameters<ReturnType<typeof client.api.albums>['tracks']['fields']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/albums/{id}/tracks/fields', params, keyArgs] as const
}

export function getApiAlbumsIdTracksFieldsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.albums>['tracks']['fields']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.albums>['tracks']['fields']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.albums>[0],
  options?: Parameters<ReturnType<typeof client.api.albums>['tracks']['fields']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.albums>['tracks']['fields']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAlbumsIdTracksFieldsQueryKey>
  >({
    queryKey: getApiAlbumsIdTracksFieldsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .albums(params)
        .tracks.fields.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiAlbumsIdTracksFields<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.albums>['tracks']['fields']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.albums>['tracks']['fields']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.albums>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.albums>['tracks']['fields']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiAlbumsIdTracksFieldsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.albums>['tracks']['fields']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiAlbumsIdTracksFieldsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiAlbumsIdTracksFields<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.albums>['tracks']['fields']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.albums>['tracks']['fields']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.albums>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.albums>['tracks']['fields']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiAlbumsIdTracksFieldsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.albums>['tracks']['fields']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiAlbumsIdTracksFieldsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiAlbumsIdUserCollectionsQueryKey(
  params: Parameters<typeof client.api.albums>[0],
  options?: Parameters<ReturnType<typeof client.api.albums>['user-collections']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/albums/{id}/user-collections', params, keyArgs] as const
}

export function getApiAlbumsIdUserCollectionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.albums>['user-collections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.albums>['user-collections']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.albums>[0],
  options?: Parameters<ReturnType<typeof client.api.albums>['user-collections']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.albums>['user-collections']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAlbumsIdUserCollectionsQueryKey>
  >({
    queryKey: getApiAlbumsIdUserCollectionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .albums(params)
        ['user-collections'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiAlbumsIdUserCollections<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.albums>['user-collections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.albums>['user-collections']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.albums>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.albums>['user-collections']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiAlbumsIdUserCollectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.albums>['user-collections']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiAlbumsIdUserCollectionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiAlbumsIdUserCollections<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.albums>['user-collections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.albums>['user-collections']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.albums>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.albums>['user-collections']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiAlbumsIdUserCollectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.albums>['user-collections']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiAlbumsIdUserCollectionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiArtistsQueryKey(options?: Parameters<typeof client.api.artists.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/artists', keyArgs] as const
}

export function getApiArtistsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.artists.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.artists.get>>['error'], null>,
>(options?: Parameters<typeof client.api.artists.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.artists.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiArtistsQueryKey>
  >({
    queryKey: getApiArtistsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.artists.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiArtists<
  TData = Extract<Awaited<ReturnType<typeof client.api.artists.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.artists.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.artists.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiArtistsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.artists.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiArtistsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiArtists<
  TData = Extract<Awaited<ReturnType<typeof client.api.artists.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.artists.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.artists.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiArtistsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.artists.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiArtistsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiArtistsCommentsCommentIdMutationKey() {
  return ['api', '/api/artists/comments/{commentId}', 'POST'] as const
}

export function getPostApiArtistsCommentsCommentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.artists.comments>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.artists.comments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.artists.comments>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.artists.comments>['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.artists.comments>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiArtistsCommentsCommentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.artists.comments(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiArtistsCommentsCommentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.artists.comments>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.artists.comments>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.artists.comments>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.artists.comments>['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.artists.comments>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiArtistsCommentsCommentIdMutationOptions<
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

export function getDeleteApiArtistsCommentsCommentIdMutationKey() {
  return ['api', '/api/artists/comments/{commentId}', 'DELETE'] as const
}

export function getDeleteApiArtistsCommentsCommentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.artists.comments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.artists.comments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.artists.comments>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.artists.comments>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.artists.comments>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiArtistsCommentsCommentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.artists.comments(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiArtistsCommentsCommentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.artists.comments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.artists.comments>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.artists.comments>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.artists.comments>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.artists.comments>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiArtistsCommentsCommentIdMutationOptions<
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

export function getApiArtistsNamesQueryKey(
  options?: Parameters<typeof client.api.artists.names.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/artists/names', keyArgs] as const
}

export function getApiArtistsNamesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.artists.names.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.artists.names.get>>['error'], null>,
>(options?: Parameters<typeof client.api.artists.names.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.artists.names.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiArtistsNamesQueryKey>
  >({
    queryKey: getApiArtistsNamesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.artists.names.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiArtistsNames<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.artists.names.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.artists.names.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.artists.names.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiArtistsNamesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.artists.names.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiArtistsNamesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiArtistsNames<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.artists.names.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.artists.names.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.artists.names.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiArtistsNamesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.artists.names.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiArtistsNamesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiArtistsIdQueryKey(
  params: Parameters<typeof client.api.artists>[0],
  options?: Parameters<ReturnType<typeof client.api.artists>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/artists/{id}', params, keyArgs] as const
}

export function getApiArtistsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.artists>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.artists>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.artists>[0],
  options?: Parameters<ReturnType<typeof client.api.artists>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.artists>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiArtistsIdQueryKey>
  >({
    queryKey: getApiArtistsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .artists(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiArtistsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.artists>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.artists>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.artists>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.artists>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiArtistsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.artists>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiArtistsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiArtistsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.artists>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.artists>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.artists>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.artists>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiArtistsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.artists>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiArtistsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteApiArtistsIdMutationKey() {
  return ['api', '/api/artists/{id}', 'DELETE'] as const
}

export function getDeleteApiArtistsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.artists>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.artists>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.artists>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.artists>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.artists>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiArtistsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.artists(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiArtistsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.artists>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.artists>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.artists>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.artists>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.artists>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiArtistsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiArtistsIdCommentsQueryKey(params: Parameters<typeof client.api.artists>[0]) {
  return ['api', '/api/artists/{id}/comments', params] as const
}

export function getApiArtistsIdCommentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.artists>['comments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.artists>['comments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.artists>[0],
  options?: Parameters<ReturnType<typeof client.api.artists>['comments']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.artists>['comments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiArtistsIdCommentsQueryKey>
  >({
    queryKey: getApiArtistsIdCommentsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .artists(params)
        .comments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiArtistsIdComments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.artists>['comments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.artists>['comments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.artists>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.artists>['comments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiArtistsIdCommentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.artists>['comments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiArtistsIdCommentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiArtistsIdComments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.artists>['comments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.artists>['comments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.artists>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.artists>['comments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiArtistsIdCommentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.artists>['comments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiArtistsIdCommentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiArtistsIdCommentsMutationKey() {
  return ['api', '/api/artists/{id}/comments', 'POST'] as const
}

export function getPostApiArtistsIdCommentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.artists>['comments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.artists>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.artists>['comments']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.artists>['comments']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.artists>['comments']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiArtistsIdCommentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.artists(params).comments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiArtistsIdComments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.artists>['comments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.artists>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.artists>['comments']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.artists>['comments']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.artists>['comments']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiArtistsIdCommentsMutationOptions<TError, TOnMutateResult>(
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

export function getApiCommentsQueryKey(options?: Parameters<typeof client.api.comments.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/comments', keyArgs] as const
}

export function getApiCommentsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.comments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.comments.get>>['error'], null>,
>(options?: Parameters<typeof client.api.comments.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.comments.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiCommentsQueryKey>
  >({
    queryKey: getApiCommentsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.comments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiComments<
  TData = Extract<Awaited<ReturnType<typeof client.api.comments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.comments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.comments.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiCommentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.comments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiCommentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiComments<
  TData = Extract<Awaited<ReturnType<typeof client.api.comments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.comments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.comments.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiCommentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.comments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiCommentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiDiscussionsCommentsCommentIdMutationKey() {
  return ['api', '/api/discussions/comments/{commentId}', 'POST'] as const
}

export function getPostApiDiscussionsCommentsCommentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.discussions.comments>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.discussions.comments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.discussions.comments>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.discussions.comments>['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.discussions.comments>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiDiscussionsCommentsCommentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.discussions.comments(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiDiscussionsCommentsCommentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.discussions.comments>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.discussions.comments>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.discussions.comments>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.discussions.comments>['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.discussions.comments>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiDiscussionsCommentsCommentIdMutationOptions<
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

export function getDeleteApiDiscussionsCommentsCommentIdMutationKey() {
  return ['api', '/api/discussions/comments/{commentId}', 'DELETE'] as const
}

export function getDeleteApiDiscussionsCommentsCommentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.discussions.comments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.discussions.comments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.discussions.comments>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.discussions.comments>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.discussions.comments>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiDiscussionsCommentsCommentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.discussions.comments(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiDiscussionsCommentsCommentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.discussions.comments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.discussions.comments>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.discussions.comments>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.discussions.comments>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.discussions.comments>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiDiscussionsCommentsCommentIdMutationOptions<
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

export function getApiDiscussionsFoldersQueryKey(
  options?: Parameters<typeof client.api.discussions.folders.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/discussions/folders', keyArgs] as const
}

export function getApiDiscussionsFoldersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.discussions.folders.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.discussions.folders.get>>['error'], null>,
>(options?: Parameters<typeof client.api.discussions.folders.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.discussions.folders.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiDiscussionsFoldersQueryKey>
  >({
    queryKey: getApiDiscussionsFoldersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.discussions.folders.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiDiscussionsFolders<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.discussions.folders.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.discussions.folders.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.discussions.folders.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiDiscussionsFoldersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.discussions.folders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiDiscussionsFoldersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiDiscussionsFolders<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.discussions.folders.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.discussions.folders.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.discussions.folders.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiDiscussionsFoldersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.discussions.folders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiDiscussionsFoldersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiDiscussionsFoldersMutationKey() {
  return ['api', '/api/discussions/folders', 'POST'] as const
}

export function getPostApiDiscussionsFoldersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.discussions.folders.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.discussions.folders.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.discussions.folders.post>[0]
      options?: Parameters<typeof client.api.discussions.folders.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiDiscussionsFoldersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.discussions.folders.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiDiscussionsFolders<
  TError = Exclude<Awaited<ReturnType<typeof client.api.discussions.folders.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.discussions.folders.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.discussions.folders.post>[0]
          options?: Parameters<typeof client.api.discussions.folders.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiDiscussionsFoldersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiDiscussionsFoldersFolderIdTopicsQueryKey(
  params: Parameters<typeof client.api.discussions.folders>[0],
  options?: Parameters<ReturnType<typeof client.api.discussions.folders>['topics']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/discussions/folders/{folderId}/topics', params, keyArgs] as const
}

export function getApiDiscussionsFoldersFolderIdTopicsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.discussions.folders>['topics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.discussions.folders>['topics']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.discussions.folders>[0],
  options?: Parameters<ReturnType<typeof client.api.discussions.folders>['topics']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.discussions.folders>['topics']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiDiscussionsFoldersFolderIdTopicsQueryKey>
  >({
    queryKey: getApiDiscussionsFoldersFolderIdTopicsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.discussions
        .folders(params)
        .topics.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiDiscussionsFoldersFolderIdTopics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.discussions.folders>['topics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.discussions.folders>['topics']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.discussions.folders>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.discussions.folders>['topics']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiDiscussionsFoldersFolderIdTopicsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.discussions.folders>['topics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiDiscussionsFoldersFolderIdTopicsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiDiscussionsFoldersFolderIdTopics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.discussions.folders>['topics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.discussions.folders>['topics']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.discussions.folders>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.discussions.folders>['topics']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiDiscussionsFoldersFolderIdTopicsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.discussions.folders>['topics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiDiscussionsFoldersFolderIdTopicsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiDiscussionsFoldersFolderIdTopicsMutationKey() {
  return ['api', '/api/discussions/folders/{folderId}/topics', 'POST'] as const
}

export function getPostApiDiscussionsFoldersFolderIdTopicsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.discussions.folders>['topics']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.discussions.folders>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.discussions.folders>['topics']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.discussions.folders>['topics']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.discussions.folders>['topics']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiDiscussionsFoldersFolderIdTopicsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.discussions
        .folders(params)
        .topics.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiDiscussionsFoldersFolderIdTopics<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.discussions.folders>['topics']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.discussions.folders>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.discussions.folders>['topics']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.discussions.folders>['topics']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.api.discussions.folders>['topics']['post']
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
  const mutationDefaults = getPostApiDiscussionsFoldersFolderIdTopicsMutationOptions<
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

export function getApiDiscussionsTopicsQueryKey(
  options?: Parameters<typeof client.api.discussions.topics.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/discussions/topics', keyArgs] as const
}

export function getApiDiscussionsTopicsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.discussions.topics.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.discussions.topics.get>>['error'], null>,
>(options?: Parameters<typeof client.api.discussions.topics.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.discussions.topics.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiDiscussionsTopicsQueryKey>
  >({
    queryKey: getApiDiscussionsTopicsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.discussions.topics.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiDiscussionsTopics<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.discussions.topics.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.discussions.topics.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.discussions.topics.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiDiscussionsTopicsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.discussions.topics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiDiscussionsTopicsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiDiscussionsTopics<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.discussions.topics.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.discussions.topics.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.discussions.topics.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiDiscussionsTopicsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.discussions.topics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiDiscussionsTopicsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiDiscussionsTopicsTopicIdQueryKey(
  params: Parameters<typeof client.api.discussions.topics>[0],
  options?: Parameters<ReturnType<typeof client.api.discussions.topics>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/discussions/topics/{topicId}', params, keyArgs] as const
}

export function getApiDiscussionsTopicsTopicIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.discussions.topics>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.discussions.topics>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.discussions.topics>[0],
  options?: Parameters<ReturnType<typeof client.api.discussions.topics>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.discussions.topics>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiDiscussionsTopicsTopicIdQueryKey>
  >({
    queryKey: getApiDiscussionsTopicsTopicIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.discussions
        .topics(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiDiscussionsTopicsTopicId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.discussions.topics>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.discussions.topics>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.discussions.topics>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.discussions.topics>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiDiscussionsTopicsTopicIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.discussions.topics>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiDiscussionsTopicsTopicIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiDiscussionsTopicsTopicId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.discussions.topics>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.discussions.topics>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.discussions.topics>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.discussions.topics>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiDiscussionsTopicsTopicIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.discussions.topics>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiDiscussionsTopicsTopicIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiDiscussionsTopicsTopicIdMutationKey() {
  return ['api', '/api/discussions/topics/{topicId}', 'POST'] as const
}

export function getPostApiDiscussionsTopicsTopicIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.discussions.topics>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.discussions.topics>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.discussions.topics>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.discussions.topics>['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.discussions.topics>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiDiscussionsTopicsTopicIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.discussions.topics(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiDiscussionsTopicsTopicId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.discussions.topics>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.discussions.topics>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.discussions.topics>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.discussions.topics>['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.discussions.topics>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiDiscussionsTopicsTopicIdMutationOptions<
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

export function getDeleteApiDiscussionsTopicsTopicIdMutationKey() {
  return ['api', '/api/discussions/topics/{topicId}', 'DELETE'] as const
}

export function getDeleteApiDiscussionsTopicsTopicIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.discussions.topics>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.discussions.topics>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.discussions.topics>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.discussions.topics>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.discussions.topics>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiDiscussionsTopicsTopicIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.discussions.topics(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiDiscussionsTopicsTopicId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.discussions.topics>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.discussions.topics>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.discussions.topics>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.discussions.topics>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.discussions.topics>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiDiscussionsTopicsTopicIdMutationOptions<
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

export function getPostApiDiscussionsTopicsTopicIdCommentsMutationKey() {
  return ['api', '/api/discussions/topics/{topicId}/comments', 'POST'] as const
}

export function getPostApiDiscussionsTopicsTopicIdCommentsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.discussions.topics>['comments']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.discussions.topics>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.discussions.topics>['comments']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.discussions.topics>['comments']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.discussions.topics>['comments']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiDiscussionsTopicsTopicIdCommentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.discussions
        .topics(params)
        .comments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiDiscussionsTopicsTopicIdComments<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.discussions.topics>['comments']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.discussions.topics>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.discussions.topics>['comments']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.discussions.topics>['comments']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.api.discussions.topics>['comments']['post']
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
  const mutationDefaults = getPostApiDiscussionsTopicsTopicIdCommentsMutationOptions<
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

export function getApiEntriesQueryKey(options?: Parameters<typeof client.api.entries.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/entries', keyArgs] as const
}

export function getApiEntriesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.entries.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.entries.get>>['error'], null>,
>(options?: Parameters<typeof client.api.entries.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.entries.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiEntriesQueryKey>
  >({
    queryKey: getApiEntriesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.entries.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiEntries<
  TData = Extract<Awaited<ReturnType<typeof client.api.entries.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.entries.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.entries.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiEntriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.entries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiEntriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiEntries<
  TData = Extract<Awaited<ReturnType<typeof client.api.entries.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.entries.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.entries.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiEntriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.entries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiEntriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiEntriesNamesQueryKey(
  options?: Parameters<typeof client.api.entries.names.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/entries/names', keyArgs] as const
}

export function getApiEntriesNamesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.entries.names.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.entries.names.get>>['error'], null>,
>(options?: Parameters<typeof client.api.entries.names.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.entries.names.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiEntriesNamesQueryKey>
  >({
    queryKey: getApiEntriesNamesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.entries.names.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiEntriesNames<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.entries.names.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.entries.names.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.entries.names.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiEntriesNamesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.entries.names.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiEntriesNamesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiEntriesNames<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.entries.names.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.entries.names.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.entries.names.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiEntriesNamesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.entries.names.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiEntriesNamesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiEntryTypesEntryTypeSubTypeTagQueryKey(
  params: Parameters<(typeof client.api)['entry-types']>[0],
  params2: Parameters<ReturnType<(typeof client.api)['entry-types']>>[0],
  options?: Parameters<ReturnType<ReturnType<(typeof client.api)['entry-types']>>['tag']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/entry-types/{entryType}/{subType}/tag', params, params2, keyArgs] as const
}

export function getApiEntryTypesEntryTypeSubTypeTagQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client.api)['entry-types']>>['tag']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.api)['entry-types']>>['tag']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['entry-types']>[0],
  params2: Parameters<ReturnType<(typeof client.api)['entry-types']>>[0],
  options?: Parameters<ReturnType<ReturnType<(typeof client.api)['entry-types']>>['tag']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<(typeof client.api)['entry-types']>>['tag']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiEntryTypesEntryTypeSubTypeTagQueryKey>
  >({
    queryKey: getApiEntryTypesEntryTypeSubTypeTagQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['entry-types'](params)(params2).tag.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiEntryTypesEntryTypeSubTypeTag<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client.api)['entry-types']>>['tag']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.api)['entry-types']>>['tag']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['entry-types']>[0],
  params2: Parameters<ReturnType<(typeof client.api)['entry-types']>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<(typeof client.api)['entry-types']>>['tag']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiEntryTypesEntryTypeSubTypeTagQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.api)['entry-types']>>['tag']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiEntryTypesEntryTypeSubTypeTagQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiEntryTypesEntryTypeSubTypeTag<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client.api)['entry-types']>>['tag']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.api)['entry-types']>>['tag']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['entry-types']>[0],
  params2: Parameters<ReturnType<(typeof client.api)['entry-types']>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<(typeof client.api)['entry-types']>>['tag']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiEntryTypesEntryTypeSubTypeTagQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.api)['entry-types']>>['tag']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiEntryTypesEntryTypeSubTypeTagQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiPvsForSongsQueryKey(
  options?: Parameters<(typeof client.api.pvs)['for-songs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/pvs/for-songs', keyArgs] as const
}

export function getApiPvsForSongsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.pvs)['for-songs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.api.pvs)['for-songs']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.api.pvs)['for-songs']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.pvs)['for-songs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiPvsForSongsQueryKey>
  >({
    queryKey: getApiPvsForSongsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.pvs['for-songs'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiPvsForSongs<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.pvs)['for-songs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.api.pvs)['for-songs']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.pvs)['for-songs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPvsForSongsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.pvs)['for-songs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiPvsForSongsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiPvsForSongs<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.pvs)['for-songs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.api.pvs)['for-songs']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.pvs)['for-songs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiPvsForSongsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.pvs)['for-songs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiPvsForSongsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiReleaseEventSeriesQueryKey(
  options?: Parameters<typeof client.api.releaseEventSeries.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/releaseEventSeries', keyArgs] as const
}

export function getApiReleaseEventSeriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.releaseEventSeries.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.releaseEventSeries.get>>['error'], null>,
>(options?: Parameters<typeof client.api.releaseEventSeries.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.releaseEventSeries.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiReleaseEventSeriesQueryKey>
  >({
    queryKey: getApiReleaseEventSeriesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.releaseEventSeries.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiReleaseEventSeries<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.releaseEventSeries.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.releaseEventSeries.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.releaseEventSeries.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiReleaseEventSeriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.releaseEventSeries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiReleaseEventSeriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiReleaseEventSeries<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.releaseEventSeries.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.releaseEventSeries.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.releaseEventSeries.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiReleaseEventSeriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.releaseEventSeries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiReleaseEventSeriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiReleaseEventSeriesIdQueryKey(
  params: Parameters<typeof client.api.releaseEventSeries>[0],
  options?: Parameters<ReturnType<typeof client.api.releaseEventSeries>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/releaseEventSeries/{id}', params, keyArgs] as const
}

export function getApiReleaseEventSeriesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.releaseEventSeries>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.releaseEventSeries>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.releaseEventSeries>[0],
  options?: Parameters<ReturnType<typeof client.api.releaseEventSeries>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.releaseEventSeries>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiReleaseEventSeriesIdQueryKey>
  >({
    queryKey: getApiReleaseEventSeriesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .releaseEventSeries(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiReleaseEventSeriesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.releaseEventSeries>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.releaseEventSeries>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.releaseEventSeries>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.releaseEventSeries>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiReleaseEventSeriesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.releaseEventSeries>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiReleaseEventSeriesIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiReleaseEventSeriesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.releaseEventSeries>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.releaseEventSeries>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.releaseEventSeries>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.releaseEventSeries>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiReleaseEventSeriesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.releaseEventSeries>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiReleaseEventSeriesIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteApiReleaseEventSeriesIdMutationKey() {
  return ['api', '/api/releaseEventSeries/{id}', 'DELETE'] as const
}

export function getDeleteApiReleaseEventSeriesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.releaseEventSeries>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.releaseEventSeries>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.releaseEventSeries>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.releaseEventSeries>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.releaseEventSeries>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiReleaseEventSeriesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.releaseEventSeries(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiReleaseEventSeriesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.releaseEventSeries>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.releaseEventSeries>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.releaseEventSeries>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.releaseEventSeries>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.releaseEventSeries>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiReleaseEventSeriesIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiReleaseEventSeriesIdForEditQueryKey(
  params: Parameters<typeof client.api.releaseEventSeries>[0],
) {
  return ['api', '/api/releaseEventSeries/{id}/for-edit', params] as const
}

export function getApiReleaseEventSeriesIdForEditQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.releaseEventSeries>['for-edit']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.releaseEventSeries>['for-edit']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.releaseEventSeries>[0],
  options?: Parameters<ReturnType<typeof client.api.releaseEventSeries>['for-edit']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.releaseEventSeries>['for-edit']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiReleaseEventSeriesIdForEditQueryKey>
  >({
    queryKey: getApiReleaseEventSeriesIdForEditQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .releaseEventSeries(params)
        ['for-edit'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiReleaseEventSeriesIdForEdit<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.releaseEventSeries>['for-edit']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.releaseEventSeries>['for-edit']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.releaseEventSeries>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.releaseEventSeries>['for-edit']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiReleaseEventSeriesIdForEditQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.releaseEventSeries>['for-edit']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiReleaseEventSeriesIdForEditQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiReleaseEventSeriesIdForEdit<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.releaseEventSeries>['for-edit']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.releaseEventSeries>['for-edit']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.releaseEventSeries>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.releaseEventSeries>['for-edit']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiReleaseEventSeriesIdForEditQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.releaseEventSeries>['for-edit']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiReleaseEventSeriesIdForEditQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiReleaseEventsQueryKey(
  options?: Parameters<typeof client.api.releaseEvents.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/releaseEvents', keyArgs] as const
}

export function getApiReleaseEventsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.releaseEvents.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.releaseEvents.get>>['error'], null>,
>(options?: Parameters<typeof client.api.releaseEvents.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.releaseEvents.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiReleaseEventsQueryKey>
  >({
    queryKey: getApiReleaseEventsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.releaseEvents.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiReleaseEvents<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.releaseEvents.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.releaseEvents.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.releaseEvents.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiReleaseEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.releaseEvents.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiReleaseEventsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiReleaseEvents<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.releaseEvents.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.releaseEvents.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.releaseEvents.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiReleaseEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.releaseEvents.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiReleaseEventsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiReleaseEventsNamesQueryKey(
  options?: Parameters<typeof client.api.releaseEvents.names.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/releaseEvents/names', keyArgs] as const
}

export function getApiReleaseEventsNamesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.releaseEvents.names.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.releaseEvents.names.get>>['error'], null>,
>(options?: Parameters<typeof client.api.releaseEvents.names.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.releaseEvents.names.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiReleaseEventsNamesQueryKey>
  >({
    queryKey: getApiReleaseEventsNamesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.releaseEvents.names.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiReleaseEventsNames<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.releaseEvents.names.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.releaseEvents.names.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.releaseEvents.names.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiReleaseEventsNamesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.releaseEvents.names.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiReleaseEventsNamesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiReleaseEventsNames<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.releaseEvents.names.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.releaseEvents.names.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.releaseEvents.names.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiReleaseEventsNamesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.releaseEvents.names.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiReleaseEventsNamesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiReleaseEventsEventIdAlbumsQueryKey(
  params: Parameters<typeof client.api.releaseEvents>[0],
  options?: Parameters<ReturnType<typeof client.api.releaseEvents>['albums']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/releaseEvents/{eventId}/albums', params, keyArgs] as const
}

export function getApiReleaseEventsEventIdAlbumsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.releaseEvents>['albums']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.releaseEvents>['albums']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.releaseEvents>[0],
  options?: Parameters<ReturnType<typeof client.api.releaseEvents>['albums']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.releaseEvents>['albums']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiReleaseEventsEventIdAlbumsQueryKey>
  >({
    queryKey: getApiReleaseEventsEventIdAlbumsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .releaseEvents(params)
        .albums.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiReleaseEventsEventIdAlbums<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.releaseEvents>['albums']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.releaseEvents>['albums']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.releaseEvents>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.releaseEvents>['albums']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiReleaseEventsEventIdAlbumsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.releaseEvents>['albums']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiReleaseEventsEventIdAlbumsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiReleaseEventsEventIdAlbums<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.releaseEvents>['albums']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.releaseEvents>['albums']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.releaseEvents>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.releaseEvents>['albums']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiReleaseEventsEventIdAlbumsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.releaseEvents>['albums']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiReleaseEventsEventIdAlbumsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiReleaseEventsEventIdPublishedSongsQueryKey(
  params: Parameters<typeof client.api.releaseEvents>[0],
  options?: Parameters<ReturnType<typeof client.api.releaseEvents>['published-songs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/releaseEvents/{eventId}/published-songs', params, keyArgs] as const
}

export function getApiReleaseEventsEventIdPublishedSongsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.releaseEvents>['published-songs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.releaseEvents>['published-songs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.releaseEvents>[0],
  options?: Parameters<ReturnType<typeof client.api.releaseEvents>['published-songs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.releaseEvents>['published-songs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiReleaseEventsEventIdPublishedSongsQueryKey>
  >({
    queryKey: getApiReleaseEventsEventIdPublishedSongsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .releaseEvents(params)
        ['published-songs'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiReleaseEventsEventIdPublishedSongs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.releaseEvents>['published-songs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.releaseEvents>['published-songs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.releaseEvents>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.releaseEvents>['published-songs']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiReleaseEventsEventIdPublishedSongsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.releaseEvents>['published-songs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiReleaseEventsEventIdPublishedSongsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiReleaseEventsEventIdPublishedSongs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.releaseEvents>['published-songs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.releaseEvents>['published-songs']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.releaseEvents>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.releaseEvents>['published-songs']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiReleaseEventsEventIdPublishedSongsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.releaseEvents>['published-songs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiReleaseEventsEventIdPublishedSongsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiReleaseEventsEventIdReportsMutationKey() {
  return ['api', '/api/releaseEvents/{eventId}/reports', 'POST'] as const
}

export function getPostApiReleaseEventsEventIdReportsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.releaseEvents>['reports']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.releaseEvents>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.releaseEvents>['reports']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.releaseEvents>['reports']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.releaseEvents>['reports']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiReleaseEventsEventIdReportsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.releaseEvents(params).reports.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiReleaseEventsEventIdReports<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.releaseEvents>['reports']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.releaseEvents>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.releaseEvents>['reports']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.releaseEvents>['reports']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.releaseEvents>['reports']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiReleaseEventsEventIdReportsMutationOptions<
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

export function getApiReleaseEventsIdQueryKey(
  params: Parameters<typeof client.api.releaseEvents>[0],
  options?: Parameters<ReturnType<typeof client.api.releaseEvents>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/releaseEvents/{id}', params, keyArgs] as const
}

export function getApiReleaseEventsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.releaseEvents>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.releaseEvents>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.releaseEvents>[0],
  options?: Parameters<ReturnType<typeof client.api.releaseEvents>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.releaseEvents>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiReleaseEventsIdQueryKey>
  >({
    queryKey: getApiReleaseEventsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .releaseEvents(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiReleaseEventsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.releaseEvents>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.releaseEvents>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.releaseEvents>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.releaseEvents>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiReleaseEventsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.releaseEvents>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiReleaseEventsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiReleaseEventsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.releaseEvents>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.releaseEvents>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.releaseEvents>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.releaseEvents>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiReleaseEventsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.releaseEvents>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiReleaseEventsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteApiReleaseEventsIdMutationKey() {
  return ['api', '/api/releaseEvents/{id}', 'DELETE'] as const
}

export function getDeleteApiReleaseEventsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.releaseEvents>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.releaseEvents>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.releaseEvents>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.releaseEvents>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.releaseEvents>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiReleaseEventsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.releaseEvents(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiReleaseEventsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.releaseEvents>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.releaseEvents>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.releaseEvents>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.releaseEvents>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.releaseEvents>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiReleaseEventsIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiResourcesCultureCodeQueryKey(
  params: Parameters<typeof client.api.resources>[0],
  options?: Parameters<ReturnType<typeof client.api.resources>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/resources/{cultureCode}', params, keyArgs] as const
}

export function getApiResourcesCultureCodeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.resources>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.resources>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.resources>[0],
  options?: Parameters<ReturnType<typeof client.api.resources>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.resources>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiResourcesCultureCodeQueryKey>
  >({
    queryKey: getApiResourcesCultureCodeQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .resources(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiResourcesCultureCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.resources>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.resources>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.resources>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.resources>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiResourcesCultureCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.resources>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiResourcesCultureCodeQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiResourcesCultureCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.resources>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.resources>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.resources>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.resources>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiResourcesCultureCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.resources>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiResourcesCultureCodeQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiSongListsMutationKey() {
  return ['api', '/api/songLists', 'POST'] as const
}

export function getPostApiSongListsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.songLists.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.songLists.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.songLists.post>[0]
      options?: Parameters<typeof client.api.songLists.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiSongListsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.songLists.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiSongLists<
  TError = Exclude<Awaited<ReturnType<typeof client.api.songLists.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.songLists.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.songLists.post>[0]
          options?: Parameters<typeof client.api.songLists.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiSongListsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiSongListsCommentsCommentIdMutationKey() {
  return ['api', '/api/songLists/comments/{commentId}', 'POST'] as const
}

export function getPostApiSongListsCommentsCommentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.songLists.comments>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.songLists.comments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.songLists.comments>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.songLists.comments>['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.songLists.comments>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiSongListsCommentsCommentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.songLists.comments(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiSongListsCommentsCommentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.songLists.comments>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.songLists.comments>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.songLists.comments>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.songLists.comments>['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.songLists.comments>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiSongListsCommentsCommentIdMutationOptions<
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

export function getDeleteApiSongListsCommentsCommentIdMutationKey() {
  return ['api', '/api/songLists/comments/{commentId}', 'DELETE'] as const
}

export function getDeleteApiSongListsCommentsCommentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.songLists.comments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.songLists.comments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.songLists.comments>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.songLists.comments>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.songLists.comments>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiSongListsCommentsCommentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.songLists.comments(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiSongListsCommentsCommentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.songLists.comments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.songLists.comments>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.songLists.comments>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.songLists.comments>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.songLists.comments>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiSongListsCommentsCommentIdMutationOptions<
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

export function getApiSongListsFeaturedQueryKey(
  options?: Parameters<typeof client.api.songLists.featured.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/songLists/featured', keyArgs] as const
}

export function getApiSongListsFeaturedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.songLists.featured.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.songLists.featured.get>>['error'], null>,
>(options?: Parameters<typeof client.api.songLists.featured.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.songLists.featured.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiSongListsFeaturedQueryKey>
  >({
    queryKey: getApiSongListsFeaturedQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.songLists.featured.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiSongListsFeatured<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.songLists.featured.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.songLists.featured.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.songLists.featured.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiSongListsFeaturedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.songLists.featured.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiSongListsFeaturedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiSongListsFeatured<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.songLists.featured.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.songLists.featured.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.songLists.featured.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiSongListsFeaturedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.songLists.featured.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiSongListsFeaturedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiSongListsFeaturedNamesQueryKey(
  options?: Parameters<typeof client.api.songLists.featured.names.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/songLists/featured/names', keyArgs] as const
}

export function getApiSongListsFeaturedNamesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.songLists.featured.names.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.songLists.featured.names.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.songLists.featured.names.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.songLists.featured.names.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiSongListsFeaturedNamesQueryKey>
  >({
    queryKey: getApiSongListsFeaturedNamesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.songLists.featured.names.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiSongListsFeaturedNames<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.songLists.featured.names.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.songLists.featured.names.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.songLists.featured.names.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiSongListsFeaturedNamesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.songLists.featured.names.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiSongListsFeaturedNamesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiSongListsFeaturedNames<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.songLists.featured.names.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.songLists.featured.names.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.songLists.featured.names.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiSongListsFeaturedNamesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.songLists.featured.names.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiSongListsFeaturedNamesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteApiSongListsIdMutationKey() {
  return ['api', '/api/songLists/{id}', 'DELETE'] as const
}

export function getDeleteApiSongListsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.songLists>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.songLists>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.songLists>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.songLists>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.songLists>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiSongListsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.songLists(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiSongListsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.songLists>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.songLists>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.songLists>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.songLists>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.songLists>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiSongListsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiSongListsListIdCommentsQueryKey(
  params: Parameters<typeof client.api.songLists>[0],
) {
  return ['api', '/api/songLists/{listId}/comments', params] as const
}

export function getApiSongListsListIdCommentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.songLists>['comments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.songLists>['comments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.songLists>[0],
  options?: Parameters<ReturnType<typeof client.api.songLists>['comments']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.songLists>['comments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiSongListsListIdCommentsQueryKey>
  >({
    queryKey: getApiSongListsListIdCommentsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .songLists(params)
        .comments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiSongListsListIdComments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.songLists>['comments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.songLists>['comments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.songLists>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.songLists>['comments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiSongListsListIdCommentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.songLists>['comments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiSongListsListIdCommentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiSongListsListIdComments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.songLists>['comments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.songLists>['comments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.songLists>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.songLists>['comments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiSongListsListIdCommentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.songLists>['comments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiSongListsListIdCommentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiSongListsListIdCommentsMutationKey() {
  return ['api', '/api/songLists/{listId}/comments', 'POST'] as const
}

export function getPostApiSongListsListIdCommentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.songLists>['comments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.songLists>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.songLists>['comments']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.songLists>['comments']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.songLists>['comments']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiSongListsListIdCommentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.songLists(params).comments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiSongListsListIdComments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.songLists>['comments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.songLists>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.songLists>['comments']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.songLists>['comments']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.songLists>['comments']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiSongListsListIdCommentsMutationOptions<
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

export function getApiSongListsListIdSongsQueryKey(
  params: Parameters<typeof client.api.songLists>[0],
  options?: Parameters<ReturnType<typeof client.api.songLists>['songs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/songLists/{listId}/songs', params, keyArgs] as const
}

export function getApiSongListsListIdSongsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.songLists>['songs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.songLists>['songs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.songLists>[0],
  options?: Parameters<ReturnType<typeof client.api.songLists>['songs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.songLists>['songs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiSongListsListIdSongsQueryKey>
  >({
    queryKey: getApiSongListsListIdSongsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .songLists(params)
        .songs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiSongListsListIdSongs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.songLists>['songs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.songLists>['songs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.songLists>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.songLists>['songs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiSongListsListIdSongsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.songLists>['songs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiSongListsListIdSongsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiSongListsListIdSongs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.songLists>['songs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.songLists>['songs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.songLists>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.songLists>['songs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiSongListsListIdSongsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.songLists>['songs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiSongListsListIdSongsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiSongsQueryKey(options?: Parameters<typeof client.api.songs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/songs', keyArgs] as const
}

export function getApiSongsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.songs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.songs.get>>['error'], null>,
>(options?: Parameters<typeof client.api.songs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.songs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiSongsQueryKey>
  >({
    queryKey: getApiSongsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.songs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiSongs<
  TData = Extract<Awaited<ReturnType<typeof client.api.songs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.songs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.songs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiSongsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.songs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiSongsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiSongs<
  TData = Extract<Awaited<ReturnType<typeof client.api.songs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.songs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.songs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiSongsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.songs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiSongsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiSongsByPvQueryKey(options?: Parameters<typeof client.api.songs.byPv.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/songs/byPv', keyArgs] as const
}

export function getApiSongsByPvQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.songs.byPv.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.songs.byPv.get>>['error'], null>,
>(options?: Parameters<typeof client.api.songs.byPv.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.songs.byPv.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiSongsByPvQueryKey>
  >({
    queryKey: getApiSongsByPvQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.songs.byPv.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiSongsByPv<
  TData = Extract<Awaited<ReturnType<typeof client.api.songs.byPv.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.songs.byPv.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.songs.byPv.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiSongsByPvQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.songs.byPv.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiSongsByPvQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiSongsByPv<
  TData = Extract<Awaited<ReturnType<typeof client.api.songs.byPv.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.songs.byPv.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.songs.byPv.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiSongsByPvQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.songs.byPv.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiSongsByPvQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiSongsCommentsCommentIdMutationKey() {
  return ['api', '/api/songs/comments/{commentId}', 'POST'] as const
}

export function getPostApiSongsCommentsCommentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.songs.comments>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.songs.comments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.songs.comments>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.songs.comments>['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.songs.comments>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiSongsCommentsCommentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.songs.comments(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiSongsCommentsCommentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.songs.comments>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.songs.comments>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.songs.comments>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.songs.comments>['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.songs.comments>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiSongsCommentsCommentIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiSongsCommentsCommentIdMutationKey() {
  return ['api', '/api/songs/comments/{commentId}', 'DELETE'] as const
}

export function getDeleteApiSongsCommentsCommentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.songs.comments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.songs.comments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.songs.comments>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.songs.comments>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.songs.comments>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiSongsCommentsCommentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.songs.comments(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiSongsCommentsCommentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.songs.comments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.songs.comments>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.songs.comments>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.songs.comments>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.songs.comments>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiSongsCommentsCommentIdMutationOptions<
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

export function getApiSongsHighlightedQueryKey(
  options?: Parameters<typeof client.api.songs.highlighted.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/songs/highlighted', keyArgs] as const
}

export function getApiSongsHighlightedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.songs.highlighted.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.songs.highlighted.get>>['error'], null>,
>(options?: Parameters<typeof client.api.songs.highlighted.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.songs.highlighted.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiSongsHighlightedQueryKey>
  >({
    queryKey: getApiSongsHighlightedQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.songs.highlighted.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiSongsHighlighted<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.songs.highlighted.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.songs.highlighted.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.songs.highlighted.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiSongsHighlightedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.songs.highlighted.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiSongsHighlightedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiSongsHighlighted<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.songs.highlighted.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.songs.highlighted.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.songs.highlighted.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiSongsHighlightedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.songs.highlighted.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiSongsHighlightedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiSongsLyricsLyricsIdQueryKey(
  params: Parameters<typeof client.api.songs.lyrics>[0],
) {
  return ['api', '/api/songs/lyrics/{lyricsId}', params] as const
}

export function getApiSongsLyricsLyricsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.songs.lyrics>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.songs.lyrics>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.songs.lyrics>[0],
  options?: Parameters<ReturnType<typeof client.api.songs.lyrics>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.songs.lyrics>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiSongsLyricsLyricsIdQueryKey>
  >({
    queryKey: getApiSongsLyricsLyricsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.songs
        .lyrics(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiSongsLyricsLyricsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.songs.lyrics>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.songs.lyrics>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.songs.lyrics>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.songs.lyrics>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiSongsLyricsLyricsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.songs.lyrics>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiSongsLyricsLyricsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiSongsLyricsLyricsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.songs.lyrics>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.songs.lyrics>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.songs.lyrics>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.songs.lyrics>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiSongsLyricsLyricsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.songs.lyrics>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiSongsLyricsLyricsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiSongsNamesQueryKey(
  options?: Parameters<typeof client.api.songs.names.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/songs/names', keyArgs] as const
}

export function getApiSongsNamesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.songs.names.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.songs.names.get>>['error'], null>,
>(options?: Parameters<typeof client.api.songs.names.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.songs.names.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiSongsNamesQueryKey>
  >({
    queryKey: getApiSongsNamesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.songs.names.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiSongsNames<
  TData = Extract<Awaited<ReturnType<typeof client.api.songs.names.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.songs.names.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.songs.names.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiSongsNamesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.songs.names.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiSongsNamesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiSongsNames<
  TData = Extract<Awaited<ReturnType<typeof client.api.songs.names.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.songs.names.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.songs.names.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiSongsNamesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.songs.names.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiSongsNamesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiSongsTopRatedQueryKey(
  options?: Parameters<(typeof client.api.songs)['top-rated']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/songs/top-rated', keyArgs] as const
}

export function getApiSongsTopRatedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.songs)['top-rated']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.songs)['top-rated']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.songs)['top-rated']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.songs)['top-rated']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiSongsTopRatedQueryKey>
  >({
    queryKey: getApiSongsTopRatedQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.songs['top-rated'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiSongsTopRated<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.songs)['top-rated']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.songs)['top-rated']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.songs)['top-rated']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiSongsTopRatedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.songs)['top-rated']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiSongsTopRatedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiSongsTopRated<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.songs)['top-rated']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.songs)['top-rated']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api.songs)['top-rated']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiSongsTopRatedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.songs)['top-rated']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiSongsTopRatedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiSongsIdQueryKey(
  params: Parameters<typeof client.api.songs>[0],
  options?: Parameters<ReturnType<typeof client.api.songs>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/songs/{id}', params, keyArgs] as const
}

export function getApiSongsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.songs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.songs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.songs>[0],
  options?: Parameters<ReturnType<typeof client.api.songs>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.songs>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiSongsIdQueryKey>
  >({
    queryKey: getApiSongsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .songs(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiSongsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.songs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.songs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.songs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.songs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiSongsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.songs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiSongsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiSongsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.songs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.songs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.songs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.songs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiSongsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.songs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiSongsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteApiSongsIdMutationKey() {
  return ['api', '/api/songs/{id}', 'DELETE'] as const
}

export function getDeleteApiSongsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.songs>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.songs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.songs>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.songs>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.songs>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiSongsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.songs(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiSongsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.songs>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.songs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.songs>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.songs>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.songs>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiSongsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiSongsIdCommentsQueryKey(params: Parameters<typeof client.api.songs>[0]) {
  return ['api', '/api/songs/{id}/comments', params] as const
}

export function getApiSongsIdCommentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.songs>['comments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.songs>['comments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.songs>[0],
  options?: Parameters<ReturnType<typeof client.api.songs>['comments']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.songs>['comments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiSongsIdCommentsQueryKey>
  >({
    queryKey: getApiSongsIdCommentsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .songs(params)
        .comments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiSongsIdComments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.songs>['comments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.songs>['comments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.songs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.songs>['comments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiSongsIdCommentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.songs>['comments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiSongsIdCommentsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiSongsIdComments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.songs>['comments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.songs>['comments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.songs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.songs>['comments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiSongsIdCommentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.songs>['comments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiSongsIdCommentsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiSongsIdCommentsMutationKey() {
  return ['api', '/api/songs/{id}/comments', 'POST'] as const
}

export function getPostApiSongsIdCommentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.songs>['comments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.songs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.songs>['comments']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.songs>['comments']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.songs>['comments']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiSongsIdCommentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.songs(params).comments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiSongsIdComments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.songs>['comments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.songs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.songs>['comments']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.songs>['comments']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.songs>['comments']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiSongsIdCommentsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiSongsIdDerivedQueryKey(
  params: Parameters<typeof client.api.songs>[0],
  options?: Parameters<ReturnType<typeof client.api.songs>['derived']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/songs/{id}/derived', params, keyArgs] as const
}

export function getApiSongsIdDerivedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.songs>['derived']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.songs>['derived']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.songs>[0],
  options?: Parameters<ReturnType<typeof client.api.songs>['derived']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.songs>['derived']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiSongsIdDerivedQueryKey>
  >({
    queryKey: getApiSongsIdDerivedQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .songs(params)
        .derived.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiSongsIdDerived<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.songs>['derived']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.songs>['derived']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.songs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.songs>['derived']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiSongsIdDerivedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.songs>['derived']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiSongsIdDerivedQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiSongsIdDerived<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.songs>['derived']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.songs>['derived']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.songs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.songs>['derived']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiSongsIdDerivedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.songs>['derived']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiSongsIdDerivedQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiSongsIdRatingsQueryKey(
  params: Parameters<typeof client.api.songs>[0],
  options?: Parameters<ReturnType<typeof client.api.songs>['ratings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/songs/{id}/ratings', params, keyArgs] as const
}

export function getApiSongsIdRatingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.songs>['ratings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.songs>['ratings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.songs>[0],
  options?: Parameters<ReturnType<typeof client.api.songs>['ratings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.songs>['ratings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiSongsIdRatingsQueryKey>
  >({
    queryKey: getApiSongsIdRatingsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .songs(params)
        .ratings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiSongsIdRatings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.songs>['ratings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.songs>['ratings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.songs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.songs>['ratings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiSongsIdRatingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.songs>['ratings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiSongsIdRatingsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiSongsIdRatings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.songs>['ratings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.songs>['ratings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.songs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.songs>['ratings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiSongsIdRatingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.songs>['ratings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiSongsIdRatingsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiSongsIdRatingsMutationKey() {
  return ['api', '/api/songs/{id}/ratings', 'POST'] as const
}

export function getPostApiSongsIdRatingsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.songs>['ratings']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.songs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.songs>['ratings']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.songs>['ratings']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.songs>['ratings']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiSongsIdRatingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.songs(params).ratings.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiSongsIdRatings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.songs>['ratings']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.songs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.songs>['ratings']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.songs>['ratings']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.songs>['ratings']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiSongsIdRatingsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiSongsIdRelatedQueryKey(
  params: Parameters<typeof client.api.songs>[0],
  options?: Parameters<ReturnType<typeof client.api.songs>['related']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/songs/{id}/related', params, keyArgs] as const
}

export function getApiSongsIdRelatedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.songs>['related']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.songs>['related']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.songs>[0],
  options?: Parameters<ReturnType<typeof client.api.songs>['related']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.songs>['related']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiSongsIdRelatedQueryKey>
  >({
    queryKey: getApiSongsIdRelatedQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .songs(params)
        .related.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiSongsIdRelated<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.songs>['related']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.songs>['related']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.songs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.songs>['related']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiSongsIdRelatedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.songs>['related']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiSongsIdRelatedQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiSongsIdRelated<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.songs>['related']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.songs>['related']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.songs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.songs>['related']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiSongsIdRelatedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.songs>['related']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiSongsIdRelatedQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiTagsQueryKey(options?: Parameters<typeof client.api.tags.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/tags', keyArgs] as const
}

export function getApiTagsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.tags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.tags.get>>['error'], null>,
>(options?: Parameters<typeof client.api.tags.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.tags.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiTagsQueryKey>
  >({
    queryKey: getApiTagsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.tags.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiTags<
  TData = Extract<Awaited<ReturnType<typeof client.api.tags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.tags.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.tags.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.tags.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiTagsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiTags<
  TData = Extract<Awaited<ReturnType<typeof client.api.tags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.tags.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.tags.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.tags.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiTagsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiTagsMutationKey() {
  return ['api', '/api/tags', 'POST'] as const
}

export function getPostApiTagsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.tags.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.tags.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.tags.post>[0]
      options?: Parameters<typeof client.api.tags.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.tags.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTags<
  TError = Exclude<Awaited<ReturnType<typeof client.api.tags.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.tags.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.api.tags.post>[0]
          options?: Parameters<typeof client.api.tags.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiTagsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiTagsByNameNameQueryKey(
  params: Parameters<typeof client.api.tags.byName>[0],
  options?: Parameters<ReturnType<typeof client.api.tags.byName>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/tags/byName/{name}', params, keyArgs] as const
}

export function getApiTagsByNameNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.tags.byName>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tags.byName>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.tags.byName>[0],
  options?: Parameters<ReturnType<typeof client.api.tags.byName>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.tags.byName>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTagsByNameNameQueryKey>
  >({
    queryKey: getApiTagsByNameNameQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.tags
        .byName(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiTagsByNameName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.tags.byName>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tags.byName>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.tags.byName>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.tags.byName>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiTagsByNameNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.tags.byName>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiTagsByNameNameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiTagsByNameName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.tags.byName>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tags.byName>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.tags.byName>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.tags.byName>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiTagsByNameNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.tags.byName>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiTagsByNameNameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiTagsCategoryNamesQueryKey(
  options?: Parameters<typeof client.api.tags.categoryNames.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/tags/categoryNames', keyArgs] as const
}

export function getApiTagsCategoryNamesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.tags.categoryNames.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.tags.categoryNames.get>>['error'], null>,
>(options?: Parameters<typeof client.api.tags.categoryNames.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.tags.categoryNames.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiTagsCategoryNamesQueryKey>
  >({
    queryKey: getApiTagsCategoryNamesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.tags.categoryNames.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiTagsCategoryNames<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.tags.categoryNames.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.tags.categoryNames.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.tags.categoryNames.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiTagsCategoryNamesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.tags.categoryNames.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiTagsCategoryNamesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiTagsCategoryNames<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.tags.categoryNames.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.tags.categoryNames.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.tags.categoryNames.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiTagsCategoryNamesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.tags.categoryNames.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiTagsCategoryNamesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiTagsCommentsCommentIdMutationKey() {
  return ['api', '/api/tags/comments/{commentId}', 'POST'] as const
}

export function getPostApiTagsCommentsCommentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tags.comments>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.tags.comments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.tags.comments>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.tags.comments>['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.tags.comments>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTagsCommentsCommentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.tags.comments(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTagsCommentsCommentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tags.comments>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.tags.comments>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.tags.comments>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.tags.comments>['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.tags.comments>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiTagsCommentsCommentIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiTagsCommentsCommentIdMutationKey() {
  return ['api', '/api/tags/comments/{commentId}', 'DELETE'] as const
}

export function getDeleteApiTagsCommentsCommentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tags.comments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.tags.comments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.tags.comments>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.tags.comments>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.tags.comments>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiTagsCommentsCommentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.tags.comments(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiTagsCommentsCommentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tags.comments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.tags.comments>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.tags.comments>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.tags.comments>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.tags.comments>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiTagsCommentsCommentIdMutationOptions<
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

export function getApiTagsNamesQueryKey(options?: Parameters<typeof client.api.tags.names.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/tags/names', keyArgs] as const
}

export function getApiTagsNamesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.tags.names.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.tags.names.get>>['error'], null>,
>(options?: Parameters<typeof client.api.tags.names.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.tags.names.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiTagsNamesQueryKey>
  >({
    queryKey: getApiTagsNamesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.tags.names.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiTagsNames<
  TData = Extract<Awaited<ReturnType<typeof client.api.tags.names.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.tags.names.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.tags.names.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiTagsNamesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.tags.names.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiTagsNamesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiTagsNames<
  TData = Extract<Awaited<ReturnType<typeof client.api.tags.names.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.tags.names.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.tags.names.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiTagsNamesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.tags.names.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiTagsNamesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiTagsTopQueryKey(options?: Parameters<typeof client.api.tags.top.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/tags/top', keyArgs] as const
}

export function getApiTagsTopQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.tags.top.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.tags.top.get>>['error'], null>,
>(options?: Parameters<typeof client.api.tags.top.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.tags.top.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiTagsTopQueryKey>
  >({
    queryKey: getApiTagsTopQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.tags.top.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiTagsTop<
  TData = Extract<Awaited<ReturnType<typeof client.api.tags.top.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.tags.top.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.tags.top.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiTagsTopQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.tags.top.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiTagsTopQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiTagsTop<
  TData = Extract<Awaited<ReturnType<typeof client.api.tags.top.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.tags.top.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.tags.top.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiTagsTopQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.tags.top.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiTagsTopQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiTagsIdQueryKey(
  params: Parameters<typeof client.api.tags>[0],
  options?: Parameters<ReturnType<typeof client.api.tags>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/tags/{id}', params, keyArgs] as const
}

export function getApiTagsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.tags>[0],
  options?: Parameters<ReturnType<typeof client.api.tags>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.tags>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTagsIdQueryKey>
  >({
    queryKey: getApiTagsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .tags(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiTagsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.tags>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.tags>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiTagsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiTagsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiTagsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.tags>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.tags>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiTagsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiTagsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteApiTagsIdMutationKey() {
  return ['api', '/api/tags/{id}', 'DELETE'] as const
}

export function getDeleteApiTagsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tags>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.tags>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.tags>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.tags>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.tags>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiTagsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.tags(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiTagsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tags>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.tags>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.tags>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.tags>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.tags>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiTagsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiTagsTagIdChildrenQueryKey(
  params: Parameters<typeof client.api.tags>[0],
  options?: Parameters<ReturnType<typeof client.api.tags>['children']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/tags/{tagId}/children', params, keyArgs] as const
}

export function getApiTagsTagIdChildrenQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.tags>['children']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tags>['children']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.tags>[0],
  options?: Parameters<ReturnType<typeof client.api.tags>['children']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.tags>['children']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTagsTagIdChildrenQueryKey>
  >({
    queryKey: getApiTagsTagIdChildrenQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .tags(params)
        .children.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiTagsTagIdChildren<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.tags>['children']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tags>['children']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.tags>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.tags>['children']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiTagsTagIdChildrenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.tags>['children']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiTagsTagIdChildrenQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiTagsTagIdChildren<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.tags>['children']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tags>['children']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.tags>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.tags>['children']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiTagsTagIdChildrenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.tags>['children']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiTagsTagIdChildrenQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiTagsTagIdCommentsQueryKey(params: Parameters<typeof client.api.tags>[0]) {
  return ['api', '/api/tags/{tagId}/comments', params] as const
}

export function getApiTagsTagIdCommentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.tags>['comments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tags>['comments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.tags>[0],
  options?: Parameters<ReturnType<typeof client.api.tags>['comments']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.tags>['comments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTagsTagIdCommentsQueryKey>
  >({
    queryKey: getApiTagsTagIdCommentsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .tags(params)
        .comments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiTagsTagIdComments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.tags>['comments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tags>['comments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.tags>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.tags>['comments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiTagsTagIdCommentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.tags>['comments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiTagsTagIdCommentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiTagsTagIdComments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.tags>['comments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tags>['comments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.tags>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.tags>['comments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiTagsTagIdCommentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.tags>['comments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiTagsTagIdCommentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiTagsTagIdCommentsMutationKey() {
  return ['api', '/api/tags/{tagId}/comments', 'POST'] as const
}

export function getPostApiTagsTagIdCommentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tags>['comments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.tags>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.tags>['comments']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.tags>['comments']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.tags>['comments']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTagsTagIdCommentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.tags(params).comments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTagsTagIdComments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tags>['comments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.tags>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.tags>['comments']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.tags>['comments']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.tags>['comments']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiTagsTagIdCommentsMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiTagsTagIdReportsMutationKey() {
  return ['api', '/api/tags/{tagId}/reports', 'POST'] as const
}

export function getPostApiTagsTagIdReportsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tags>['reports']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.tags>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.tags>['reports']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.tags>['reports']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.tags>['reports']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTagsTagIdReportsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.tags(params).reports.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiTagsTagIdReports<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.tags>['reports']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.tags>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.tags>['reports']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.tags>['reports']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.tags>['reports']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiTagsTagIdReportsMutationOptions<TError, TOnMutateResult>(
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

export function getApiUsersQueryKey(options?: Parameters<typeof client.api.users.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/users', keyArgs] as const
}

export function getApiUsersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.users.get>>['error'], null>,
>(options?: Parameters<typeof client.api.users.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.users.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiUsersQueryKey>
  >({
    queryKey: getApiUsersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiUsers<
  TData = Extract<Awaited<ReturnType<typeof client.api.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.users.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiUsersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiUsers<
  TData = Extract<Awaited<ReturnType<typeof client.api.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.users.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiUsersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiUsersCurrentQueryKey(
  options?: Parameters<typeof client.api.users.current.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/users/current', keyArgs] as const
}

export function getApiUsersCurrentQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.users.current.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.users.current.get>>['error'], null>,
>(options?: Parameters<typeof client.api.users.current.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.users.current.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiUsersCurrentQueryKey>
  >({
    queryKey: getApiUsersCurrentQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.users.current.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiUsersCurrent<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.users.current.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.users.current.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.users.current.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiUsersCurrentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.users.current.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiUsersCurrentQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiUsersCurrent<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.users.current.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.users.current.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.users.current.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiUsersCurrentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.users.current.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiUsersCurrentQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiUsersCurrentAlbumCollectionStatusesAlbumIdQueryKey(
  params: Parameters<(typeof client.api.users.current)['album-collection-statuses']>[0],
) {
  return ['api', '/api/users/current/album-collection-statuses/{albumId}', params] as const
}

export function getApiUsersCurrentAlbumCollectionStatusesAlbumIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.users.current)['album-collection-statuses']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.users.current)['album-collection-statuses']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.users.current)['album-collection-statuses']>[0],
  options?: Parameters<
    ReturnType<(typeof client.api.users.current)['album-collection-statuses']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.api.users.current)['album-collection-statuses']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiUsersCurrentAlbumCollectionStatusesAlbumIdQueryKey>
  >({
    queryKey: getApiUsersCurrentAlbumCollectionStatusesAlbumIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.users.current['album-collection-statuses'](
        params,
      ).get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiUsersCurrentAlbumCollectionStatusesAlbumId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.users.current)['album-collection-statuses']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.users.current)['album-collection-statuses']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.users.current)['album-collection-statuses']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.api.users.current)['album-collection-statuses']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiUsersCurrentAlbumCollectionStatusesAlbumIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.api.users.current)['album-collection-statuses']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiUsersCurrentAlbumCollectionStatusesAlbumIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiUsersCurrentAlbumCollectionStatusesAlbumId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.users.current)['album-collection-statuses']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.users.current)['album-collection-statuses']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.users.current)['album-collection-statuses']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.api.users.current)['album-collection-statuses']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiUsersCurrentAlbumCollectionStatusesAlbumIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.api.users.current)['album-collection-statuses']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiUsersCurrentAlbumCollectionStatusesAlbumIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiUsersCurrentAlbumsAlbumIdMutationKey() {
  return ['api', '/api/users/current/albums/{albumId}', 'POST'] as const
}

export function getPostApiUsersCurrentAlbumsAlbumIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users.current.albums>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.users.current.albums>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.users.current.albums>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.users.current.albums>['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.users.current.albums>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiUsersCurrentAlbumsAlbumIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.users.current.albums(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiUsersCurrentAlbumsAlbumId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users.current.albums>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.users.current.albums>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.users.current.albums>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.users.current.albums>['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.users.current.albums>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiUsersCurrentAlbumsAlbumIdMutationOptions<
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

export function getApiUsersCurrentFollowedArtistsArtistIdQueryKey(
  params: Parameters<typeof client.api.users.current.followedArtists>[0],
) {
  return ['api', '/api/users/current/followedArtists/{artistId}', params] as const
}

export function getApiUsersCurrentFollowedArtistsArtistIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.users.current.followedArtists>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.users.current.followedArtists>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.users.current.followedArtists>[0],
  options?: Parameters<ReturnType<typeof client.api.users.current.followedArtists>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.users.current.followedArtists>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiUsersCurrentFollowedArtistsArtistIdQueryKey>
  >({
    queryKey: getApiUsersCurrentFollowedArtistsArtistIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.users.current
        .followedArtists(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiUsersCurrentFollowedArtistsArtistId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.users.current.followedArtists>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.users.current.followedArtists>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.users.current.followedArtists>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.users.current.followedArtists>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiUsersCurrentFollowedArtistsArtistIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.users.current.followedArtists>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiUsersCurrentFollowedArtistsArtistIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiUsersCurrentFollowedArtistsArtistId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.users.current.followedArtists>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.users.current.followedArtists>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.users.current.followedArtists>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.users.current.followedArtists>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiUsersCurrentFollowedArtistsArtistIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.users.current.followedArtists>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiUsersCurrentFollowedArtistsArtistIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiUsersCurrentFollowedTagsTagIdMutationKey() {
  return ['api', '/api/users/current/followedTags/{tagId}', 'POST'] as const
}

export function getPostApiUsersCurrentFollowedTagsTagIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users.current.followedTags>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.users.current.followedTags>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.users.current.followedTags>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.users.current.followedTags>['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.users.current.followedTags>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiUsersCurrentFollowedTagsTagIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.users.current
        .followedTags(params)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiUsersCurrentFollowedTagsTagId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users.current.followedTags>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.users.current.followedTags>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.users.current.followedTags>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.users.current.followedTags>['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.users.current.followedTags>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiUsersCurrentFollowedTagsTagIdMutationOptions<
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

export function getDeleteApiUsersCurrentFollowedTagsTagIdMutationKey() {
  return ['api', '/api/users/current/followedTags/{tagId}', 'DELETE'] as const
}

export function getDeleteApiUsersCurrentFollowedTagsTagIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.users.current.followedTags>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.users.current.followedTags>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.users.current.followedTags>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.users.current.followedTags>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.users.current.followedTags>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiUsersCurrentFollowedTagsTagIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.users.current
        .followedTags(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiUsersCurrentFollowedTagsTagId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.users.current.followedTags>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.users.current.followedTags>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.users.current.followedTags>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.users.current.followedTags>['delete']>[0]
          options?: Parameters<
            ReturnType<typeof client.api.users.current.followedTags>['delete']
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
  const mutationDefaults = getDeleteApiUsersCurrentFollowedTagsTagIdMutationOptions<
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

export function getApiUsersCurrentRatedSongsSongIdQueryKey(
  params: Parameters<typeof client.api.users.current.ratedSongs>[0],
) {
  return ['api', '/api/users/current/ratedSongs/{songId}', params] as const
}

export function getApiUsersCurrentRatedSongsSongIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.users.current.ratedSongs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users.current.ratedSongs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.users.current.ratedSongs>[0],
  options?: Parameters<ReturnType<typeof client.api.users.current.ratedSongs>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.users.current.ratedSongs>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiUsersCurrentRatedSongsSongIdQueryKey>
  >({
    queryKey: getApiUsersCurrentRatedSongsSongIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.users.current
        .ratedSongs(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiUsersCurrentRatedSongsSongId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.users.current.ratedSongs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users.current.ratedSongs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.users.current.ratedSongs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.users.current.ratedSongs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiUsersCurrentRatedSongsSongIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.users.current.ratedSongs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiUsersCurrentRatedSongsSongIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiUsersCurrentRatedSongsSongId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.users.current.ratedSongs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users.current.ratedSongs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.users.current.ratedSongs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.users.current.ratedSongs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiUsersCurrentRatedSongsSongIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.users.current.ratedSongs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiUsersCurrentRatedSongsSongIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiUsersCurrentRefreshEntryEditMutationKey() {
  return ['api', '/api/users/current/refreshEntryEdit', 'POST'] as const
}

export function getPostApiUsersCurrentRefreshEntryEditMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.users.current.refreshEntryEdit.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.users.current.refreshEntryEdit.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.users.current.refreshEntryEdit.post>[0]
      options?: Parameters<typeof client.api.users.current.refreshEntryEdit.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiUsersCurrentRefreshEntryEditMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.users.current.refreshEntryEdit.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiUsersCurrentRefreshEntryEdit<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.users.current.refreshEntryEdit.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.users.current.refreshEntryEdit.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.api.users.current.refreshEntryEdit.post>[0]
          options?: Parameters<typeof client.api.users.current.refreshEntryEdit.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiUsersCurrentRefreshEntryEditMutationOptions<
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

export function getPostApiUsersCurrentSongTagsSongIdMutationKey() {
  return ['api', '/api/users/current/songTags/{songId}', 'POST'] as const
}

export function getPostApiUsersCurrentSongTagsSongIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users.current.songTags>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.users.current.songTags>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.users.current.songTags>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.users.current.songTags>['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.users.current.songTags>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiUsersCurrentSongTagsSongIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.users.current.songTags(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiUsersCurrentSongTagsSongId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users.current.songTags>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.users.current.songTags>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.users.current.songTags>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.users.current.songTags>['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.users.current.songTags>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiUsersCurrentSongTagsSongIdMutationOptions<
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

export function getApiUsersMessagesMessageIdQueryKey(
  params: Parameters<typeof client.api.users.messages>[0],
) {
  return ['api', '/api/users/messages/{messageId}', params] as const
}

export function getApiUsersMessagesMessageIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.users.messages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users.messages>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.users.messages>[0],
  options?: Parameters<ReturnType<typeof client.api.users.messages>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.users.messages>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiUsersMessagesMessageIdQueryKey>
  >({
    queryKey: getApiUsersMessagesMessageIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.users
        .messages(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiUsersMessagesMessageId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.users.messages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users.messages>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.users.messages>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.users.messages>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiUsersMessagesMessageIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.users.messages>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiUsersMessagesMessageIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiUsersMessagesMessageId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.users.messages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users.messages>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.users.messages>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.users.messages>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiUsersMessagesMessageIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.users.messages>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiUsersMessagesMessageIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiUsersNamesQueryKey(
  options?: Parameters<typeof client.api.users.names.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/users/names', keyArgs] as const
}

export function getApiUsersNamesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.users.names.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.users.names.get>>['error'], null>,
>(options?: Parameters<typeof client.api.users.names.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.users.names.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiUsersNamesQueryKey>
  >({
    queryKey: getApiUsersNamesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.users.names.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiUsersNames<
  TData = Extract<Awaited<ReturnType<typeof client.api.users.names.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.users.names.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.users.names.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiUsersNamesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.users.names.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiUsersNamesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiUsersNames<
  TData = Extract<Awaited<ReturnType<typeof client.api.users.names.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.users.names.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.users.names.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiUsersNamesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.users.names.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiUsersNamesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiUsersProfileCommentsCommentIdMutationKey() {
  return ['api', '/api/users/profileComments/{commentId}', 'POST'] as const
}

export function getPostApiUsersProfileCommentsCommentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users.profileComments>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.users.profileComments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.users.profileComments>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.users.profileComments>['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.users.profileComments>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiUsersProfileCommentsCommentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.users.profileComments(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiUsersProfileCommentsCommentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users.profileComments>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.users.profileComments>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.users.profileComments>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.users.profileComments>['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.users.profileComments>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiUsersProfileCommentsCommentIdMutationOptions<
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

export function getDeleteApiUsersProfileCommentsCommentIdMutationKey() {
  return ['api', '/api/users/profileComments/{commentId}', 'DELETE'] as const
}

export function getDeleteApiUsersProfileCommentsCommentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users.profileComments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.users.profileComments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.users.profileComments>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.users.profileComments>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.users.profileComments>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiUsersProfileCommentsCommentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.users.profileComments(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiUsersProfileCommentsCommentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users.profileComments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.users.profileComments>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.users.profileComments>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.users.profileComments>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.users.profileComments>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiUsersProfileCommentsCommentIdMutationOptions<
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

export function getApiUsersIdQueryKey(
  params: Parameters<typeof client.api.users>[0],
  options?: Parameters<ReturnType<typeof client.api.users>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/users/{id}', params, keyArgs] as const
}

export function getApiUsersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.users>[0],
  options?: Parameters<ReturnType<typeof client.api.users>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.users>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiUsersIdQueryKey>
  >({
    queryKey: getApiUsersIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .users(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiUsersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.users>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiUsersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiUsersIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiUsersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.users>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiUsersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiUsersIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiUsersIdAlbumCollectionStatusesAlbumIdQueryKey(
  params: Parameters<typeof client.api.users>[0],
  params2: Parameters<ReturnType<typeof client.api.users>['album-collection-statuses']>[0],
) {
  return ['api', '/api/users/{id}/album-collection-statuses/{albumId}', params, params2] as const
}

export function getApiUsersIdAlbumCollectionStatusesAlbumIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.users>['album-collection-statuses']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.users>['album-collection-statuses']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.users>[0],
  params2: Parameters<ReturnType<typeof client.api.users>['album-collection-statuses']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.users>['album-collection-statuses']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.users>['album-collection-statuses']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiUsersIdAlbumCollectionStatusesAlbumIdQueryKey>
  >({
    queryKey: getApiUsersIdAlbumCollectionStatusesAlbumIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .users(params)
        ['album-collection-statuses'](params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiUsersIdAlbumCollectionStatusesAlbumId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.users>['album-collection-statuses']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.users>['album-collection-statuses']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.users>[0],
  params2: Parameters<ReturnType<typeof client.api.users>['album-collection-statuses']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.users>['album-collection-statuses']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiUsersIdAlbumCollectionStatusesAlbumIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.users>['album-collection-statuses']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiUsersIdAlbumCollectionStatusesAlbumIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiUsersIdAlbumCollectionStatusesAlbumId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.users>['album-collection-statuses']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.users>['album-collection-statuses']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.users>[0],
  params2: Parameters<ReturnType<typeof client.api.users>['album-collection-statuses']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.users>['album-collection-statuses']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiUsersIdAlbumCollectionStatusesAlbumIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.users>['album-collection-statuses']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiUsersIdAlbumCollectionStatusesAlbumIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiUsersIdAlbumsQueryKey(
  params: Parameters<typeof client.api.users>[0],
  options?: Parameters<ReturnType<typeof client.api.users>['albums']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/users/{id}/albums', params, keyArgs] as const
}

export function getApiUsersIdAlbumsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['albums']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['albums']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.users>[0],
  options?: Parameters<ReturnType<typeof client.api.users>['albums']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.users>['albums']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiUsersIdAlbumsQueryKey>
  >({
    queryKey: getApiUsersIdAlbumsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .users(params)
        .albums.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiUsersIdAlbums<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['albums']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['albums']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.users>['albums']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiUsersIdAlbumsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.users>['albums']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiUsersIdAlbumsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiUsersIdAlbums<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['albums']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['albums']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.users>['albums']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiUsersIdAlbumsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.users>['albums']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiUsersIdAlbumsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiUsersIdEventsQueryKey(
  params: Parameters<typeof client.api.users>[0],
  options?: Parameters<ReturnType<typeof client.api.users>['events']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/users/{id}/events', params, keyArgs] as const
}

export function getApiUsersIdEventsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.users>[0],
  options?: Parameters<ReturnType<typeof client.api.users>['events']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.users>['events']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiUsersIdEventsQueryKey>
  >({
    queryKey: getApiUsersIdEventsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .users(params)
        .events.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiUsersIdEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.users>['events']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiUsersIdEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.users>['events']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiUsersIdEventsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiUsersIdEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.users>['events']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiUsersIdEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.users>['events']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiUsersIdEventsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiUsersIdFollowedArtistsQueryKey(
  params: Parameters<typeof client.api.users>[0],
  options?: Parameters<ReturnType<typeof client.api.users>['followedArtists']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/users/{id}/followedArtists', params, keyArgs] as const
}

export function getApiUsersIdFollowedArtistsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['followedArtists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['followedArtists']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.users>[0],
  options?: Parameters<ReturnType<typeof client.api.users>['followedArtists']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.users>['followedArtists']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiUsersIdFollowedArtistsQueryKey>
  >({
    queryKey: getApiUsersIdFollowedArtistsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .users(params)
        .followedArtists.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiUsersIdFollowedArtists<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['followedArtists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['followedArtists']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.users>['followedArtists']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiUsersIdFollowedArtistsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.users>['followedArtists']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiUsersIdFollowedArtistsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiUsersIdFollowedArtists<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['followedArtists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['followedArtists']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.users>['followedArtists']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiUsersIdFollowedArtistsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.users>['followedArtists']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiUsersIdFollowedArtistsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiUsersIdFollowedArtistsArtistIdQueryKey(
  params: Parameters<typeof client.api.users>[0],
  params2: Parameters<ReturnType<typeof client.api.users>['followedArtists']>[0],
) {
  return ['api', '/api/users/{id}/followedArtists/{artistId}', params, params2] as const
}

export function getApiUsersIdFollowedArtistsArtistIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.users>['followedArtists']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.users>['followedArtists']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.users>[0],
  params2: Parameters<ReturnType<typeof client.api.users>['followedArtists']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.users>['followedArtists']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.users>['followedArtists']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiUsersIdFollowedArtistsArtistIdQueryKey>
  >({
    queryKey: getApiUsersIdFollowedArtistsArtistIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .users(params)
        .followedArtists(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiUsersIdFollowedArtistsArtistId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.users>['followedArtists']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.users>['followedArtists']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.users>[0],
  params2: Parameters<ReturnType<typeof client.api.users>['followedArtists']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.users>['followedArtists']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiUsersIdFollowedArtistsArtistIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.users>['followedArtists']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiUsersIdFollowedArtistsArtistIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiUsersIdFollowedArtistsArtistId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.users>['followedArtists']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.users>['followedArtists']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.users>[0],
  params2: Parameters<ReturnType<typeof client.api.users>['followedArtists']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.users>['followedArtists']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiUsersIdFollowedArtistsArtistIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.users>['followedArtists']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiUsersIdFollowedArtistsArtistIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiUsersIdMessagesQueryKey(
  params: Parameters<typeof client.api.users>[0],
  options?: Parameters<ReturnType<typeof client.api.users>['messages']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/users/{id}/messages', params, keyArgs] as const
}

export function getApiUsersIdMessagesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['messages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['messages']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.users>[0],
  options?: Parameters<ReturnType<typeof client.api.users>['messages']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.users>['messages']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiUsersIdMessagesQueryKey>
  >({
    queryKey: getApiUsersIdMessagesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .users(params)
        .messages.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiUsersIdMessages<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['messages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['messages']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.users>['messages']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiUsersIdMessagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.users>['messages']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiUsersIdMessagesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiUsersIdMessages<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['messages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['messages']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.users>['messages']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiUsersIdMessagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.users>['messages']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiUsersIdMessagesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiUsersIdMessagesMutationKey() {
  return ['api', '/api/users/{id}/messages', 'POST'] as const
}

export function getPostApiUsersIdMessagesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['messages']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.users>['messages']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.users>['messages']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.users>['messages']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiUsersIdMessagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.users(params).messages.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiUsersIdMessages<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['messages']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.users>['messages']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.users>['messages']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.users>['messages']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiUsersIdMessagesMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiUsersIdMessagesMutationKey() {
  return ['api', '/api/users/{id}/messages', 'DELETE'] as const
}

export function getDeleteApiUsersIdMessagesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['messages']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.users>['messages']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.users>['messages']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.users>['messages']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiUsersIdMessagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.users(params).messages.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiUsersIdMessages<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['messages']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.users>['messages']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.users>['messages']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.users>['messages']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiUsersIdMessagesMutationOptions<TError, TOnMutateResult>(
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

export function getApiUsersIdProfileCommentsQueryKey(
  params: Parameters<typeof client.api.users>[0],
  options?: Parameters<ReturnType<typeof client.api.users>['profileComments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/users/{id}/profileComments', params, keyArgs] as const
}

export function getApiUsersIdProfileCommentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['profileComments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['profileComments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.users>[0],
  options?: Parameters<ReturnType<typeof client.api.users>['profileComments']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.users>['profileComments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiUsersIdProfileCommentsQueryKey>
  >({
    queryKey: getApiUsersIdProfileCommentsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .users(params)
        .profileComments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiUsersIdProfileComments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['profileComments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['profileComments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.users>['profileComments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiUsersIdProfileCommentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.users>['profileComments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiUsersIdProfileCommentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiUsersIdProfileComments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['profileComments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['profileComments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.users>['profileComments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiUsersIdProfileCommentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.users>['profileComments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiUsersIdProfileCommentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiUsersIdProfileCommentsMutationKey() {
  return ['api', '/api/users/{id}/profileComments', 'POST'] as const
}

export function getPostApiUsersIdProfileCommentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['profileComments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.users>['profileComments']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.users>['profileComments']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.users>['profileComments']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiUsersIdProfileCommentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.users(params).profileComments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiUsersIdProfileComments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['profileComments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.users>['profileComments']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.users>['profileComments']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.users>['profileComments']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiUsersIdProfileCommentsMutationOptions<TError, TOnMutateResult>(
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

export function getApiUsersIdRatedSongsQueryKey(
  params: Parameters<typeof client.api.users>[0],
  options?: Parameters<ReturnType<typeof client.api.users>['ratedSongs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/users/{id}/ratedSongs', params, keyArgs] as const
}

export function getApiUsersIdRatedSongsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['ratedSongs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['ratedSongs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.users>[0],
  options?: Parameters<ReturnType<typeof client.api.users>['ratedSongs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.users>['ratedSongs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiUsersIdRatedSongsQueryKey>
  >({
    queryKey: getApiUsersIdRatedSongsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .users(params)
        .ratedSongs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiUsersIdRatedSongs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['ratedSongs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['ratedSongs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.users>['ratedSongs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiUsersIdRatedSongsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.users>['ratedSongs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiUsersIdRatedSongsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiUsersIdRatedSongs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['ratedSongs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['ratedSongs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.users>['ratedSongs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiUsersIdRatedSongsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.users>['ratedSongs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiUsersIdRatedSongsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiUsersIdRatedSongsSongIdQueryKey(
  params: Parameters<typeof client.api.users>[0],
  params2: Parameters<ReturnType<typeof client.api.users>['ratedSongs']>[0],
) {
  return ['api', '/api/users/{id}/ratedSongs/{songId}', params, params2] as const
}

export function getApiUsersIdRatedSongsSongIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.users>['ratedSongs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.users>['ratedSongs']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.users>[0],
  params2: Parameters<ReturnType<typeof client.api.users>['ratedSongs']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.api.users>['ratedSongs']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.users>['ratedSongs']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiUsersIdRatedSongsSongIdQueryKey>
  >({
    queryKey: getApiUsersIdRatedSongsSongIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .users(params)
        .ratedSongs(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiUsersIdRatedSongsSongId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.users>['ratedSongs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.users>['ratedSongs']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.users>[0],
  params2: Parameters<ReturnType<typeof client.api.users>['ratedSongs']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.users>['ratedSongs']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiUsersIdRatedSongsSongIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.users>['ratedSongs']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiUsersIdRatedSongsSongIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiUsersIdRatedSongsSongId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.users>['ratedSongs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.users>['ratedSongs']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.users>[0],
  params2: Parameters<ReturnType<typeof client.api.users>['ratedSongs']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.users>['ratedSongs']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiUsersIdRatedSongsSongIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.users>['ratedSongs']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiUsersIdRatedSongsSongIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiUsersIdReportsMutationKey() {
  return ['api', '/api/users/{id}/reports', 'POST'] as const
}

export function getPostApiUsersIdReportsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['reports']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.users>['reports']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.users>['reports']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.users>['reports']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiUsersIdReportsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.users(params).reports.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiUsersIdReports<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['reports']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.users>['reports']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.users>['reports']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.users>['reports']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiUsersIdReportsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiUsersIdSettingsSettingNameMutationKey() {
  return ['api', '/api/users/{id}/settings/{settingName}', 'POST'] as const
}

export function getPostApiUsersIdSettingsSettingNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.users>['settings']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.users>[0],
  params2: Parameters<ReturnType<typeof client.api.users>['settings']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.users>['settings']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.api.users>['settings']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.api.users>['settings']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiUsersIdSettingsSettingNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.users(params).settings(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiUsersIdSettingsSettingName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.users>['settings']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.users>[0],
  params2: Parameters<ReturnType<typeof client.api.users>['settings']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.users>['settings']>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.api.users>['settings']>['post']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.users>['settings']>['post']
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
  const mutationDefaults = getPostApiUsersIdSettingsSettingNameMutationOptions<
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

export function getApiUsersIdSongListsQueryKey(
  params: Parameters<typeof client.api.users>[0],
  options?: Parameters<ReturnType<typeof client.api.users>['songLists']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/users/{id}/songLists', params, keyArgs] as const
}

export function getApiUsersIdSongListsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['songLists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['songLists']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.users>[0],
  options?: Parameters<ReturnType<typeof client.api.users>['songLists']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.users>['songLists']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiUsersIdSongListsQueryKey>
  >({
    queryKey: getApiUsersIdSongListsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .users(params)
        .songLists.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiUsersIdSongLists<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['songLists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['songLists']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.users>['songLists']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiUsersIdSongListsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.users>['songLists']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiUsersIdSongListsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiUsersIdSongLists<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['songLists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.users>['songLists']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.users>['songLists']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiUsersIdSongListsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.users>['songLists']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiUsersIdSongListsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiVenuesQueryKey(options?: Parameters<typeof client.api.venues.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/venues', keyArgs] as const
}

export function getApiVenuesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.venues.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.venues.get>>['error'], null>,
>(options?: Parameters<typeof client.api.venues.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.venues.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiVenuesQueryKey>
  >({
    queryKey: getApiVenuesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.venues.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiVenues<
  TData = Extract<Awaited<ReturnType<typeof client.api.venues.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.venues.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.venues.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiVenuesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.venues.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiVenuesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiVenues<
  TData = Extract<Awaited<ReturnType<typeof client.api.venues.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.venues.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.venues.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiVenuesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.venues.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiVenuesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteApiVenuesIdMutationKey() {
  return ['api', '/api/venues/{id}', 'DELETE'] as const
}

export function getDeleteApiVenuesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.venues>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.venues>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.venues>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.venues>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.venues>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiVenuesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.venues(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiVenuesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.venues>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.venues>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.venues>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.venues>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.venues>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiVenuesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiVenuesIdReportsMutationKey() {
  return ['api', '/api/venues/{id}/reports', 'POST'] as const
}

export function getPostApiVenuesIdReportsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.venues>['reports']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.venues>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.venues>['reports']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.venues>['reports']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.venues>['reports']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiVenuesIdReportsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.venues(params).reports.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiVenuesIdReports<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.venues>['reports']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.venues>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.venues>['reports']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.venues>['reports']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.venues>['reports']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiVenuesIdReportsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
