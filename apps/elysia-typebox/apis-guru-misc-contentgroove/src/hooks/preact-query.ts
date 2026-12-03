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

export function getApiV1ClipsQueryKey(options?: Parameters<typeof client.api.v1.clips.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/clips', keyArgs] as const
}

export function getApiV1ClipsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.clips.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.clips.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.clips.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.clips.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ClipsQueryKey>
  >({
    queryKey: getApiV1ClipsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.clips.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1Clips<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.clips.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.clips.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.clips.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ClipsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.clips.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1ClipsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1Clips<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.clips.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.clips.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.clips.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ClipsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.clips.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1ClipsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV1ClipsMutationKey() {
  return ['api', '/api/v1/clips', 'POST'] as const
}

export function getPostApiV1ClipsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.clips.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.clips.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.clips.post>[0]
      options?: Parameters<typeof client.api.v1.clips.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ClipsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.clips.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1Clips<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.clips.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.clips.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.v1.clips.post>[0]
          options?: Parameters<typeof client.api.v1.clips.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1ClipsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1ClipsIdQueryKey(params: Parameters<typeof client.api.v1.clips>[0]) {
  return ['api', '/api/v1/clips/{id}', params] as const
}

export function getApiV1ClipsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.clips>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.clips>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.clips>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.clips>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.clips>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ClipsIdQueryKey>
  >({
    queryKey: getApiV1ClipsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .clips(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1ClipsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.clips>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.clips>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.clips>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.clips>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ClipsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.clips>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1ClipsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1ClipsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.clips>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.clips>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.clips>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.clips>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ClipsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.clips>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1ClipsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutApiV1ClipsIdMutationKey() {
  return ['api', '/api/v1/clips/{id}', 'PUT'] as const
}

export function getPutApiV1ClipsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.clips>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.clips>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.clips>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.clips>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.clips>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1ClipsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.clips(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1ClipsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.clips>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.clips>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.clips>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v1.clips>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.clips>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV1ClipsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV1ClipsIdMutationKey() {
  return ['api', '/api/v1/clips/{id}', 'DELETE'] as const
}

export function getDeleteApiV1ClipsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.clips>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.clips>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.clips>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.clips>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.clips>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1ClipsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.clips(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1ClipsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.clips>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.clips>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.clips>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v1.clips>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.clips>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV1ClipsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1DirectUploadsQueryKey() {
  return ['api', '/api/v1/direct_uploads'] as const
}

export function getApiV1DirectUploadsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.direct_uploads.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.direct_uploads.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.direct_uploads.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.direct_uploads.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1DirectUploadsQueryKey>
  >({
    queryKey: getApiV1DirectUploadsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.direct_uploads.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1DirectUploads<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.direct_uploads.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.direct_uploads.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.direct_uploads.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1DirectUploadsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.direct_uploads.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1DirectUploadsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1DirectUploads<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.direct_uploads.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.direct_uploads.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.direct_uploads.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1DirectUploadsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.direct_uploads.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1DirectUploadsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1MediasQueryKey(options?: Parameters<typeof client.api.v1.medias.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/medias', keyArgs] as const
}

export function getApiV1MediasQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.medias.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.medias.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.medias.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.medias.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1MediasQueryKey>
  >({
    queryKey: getApiV1MediasQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.medias.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1Medias<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.medias.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.medias.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.medias.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1MediasQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.medias.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1MediasQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1Medias<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.medias.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.medias.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.medias.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1MediasQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.medias.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1MediasQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV1MediasMutationKey() {
  return ['api', '/api/v1/medias', 'POST'] as const
}

export function getPostApiV1MediasMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.medias.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.medias.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.medias.post>[0]
      options?: Parameters<typeof client.api.v1.medias.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1MediasMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.medias.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1Medias<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.medias.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.medias.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.v1.medias.post>[0]
          options?: Parameters<typeof client.api.v1.medias.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1MediasMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1MediasIdQueryKey(params: Parameters<typeof client.api.v1.medias>[0]) {
  return ['api', '/api/v1/medias/{id}', params] as const
}

export function getApiV1MediasIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.medias>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.medias>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.medias>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.medias>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.medias>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1MediasIdQueryKey>
  >({
    queryKey: getApiV1MediasIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .medias(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1MediasId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.medias>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.medias>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.medias>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.medias>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1MediasIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.medias>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1MediasIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1MediasId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.medias>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.medias>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.medias>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.medias>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1MediasIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.medias>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1MediasIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutApiV1MediasIdMutationKey() {
  return ['api', '/api/v1/medias/{id}', 'PUT'] as const
}

export function getPutApiV1MediasIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.medias>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.medias>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.medias>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.medias>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.medias>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1MediasIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.medias(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1MediasId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.medias>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.medias>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.medias>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v1.medias>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.medias>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV1MediasIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV1MediasIdMutationKey() {
  return ['api', '/api/v1/medias/{id}', 'DELETE'] as const
}

export function getDeleteApiV1MediasIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.medias>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.medias>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.medias>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.medias>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.medias>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1MediasIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.medias(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1MediasId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.medias>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.medias>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.medias>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v1.medias>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.medias>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV1MediasIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1WebhookSubscriptionsQueryKey(
  options?: Parameters<typeof client.api.v1.webhook_subscriptions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/webhook_subscriptions', keyArgs] as const
}

export function getApiV1WebhookSubscriptionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.webhook_subscriptions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.webhook_subscriptions.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.v1.webhook_subscriptions.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.webhook_subscriptions.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1WebhookSubscriptionsQueryKey>
  >({
    queryKey: getApiV1WebhookSubscriptionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.webhook_subscriptions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1WebhookSubscriptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.webhook_subscriptions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.webhook_subscriptions.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.webhook_subscriptions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1WebhookSubscriptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.webhook_subscriptions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1WebhookSubscriptionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1WebhookSubscriptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.webhook_subscriptions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.webhook_subscriptions.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.webhook_subscriptions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1WebhookSubscriptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.webhook_subscriptions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1WebhookSubscriptionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV1WebhookSubscriptionsMutationKey() {
  return ['api', '/api/v1/webhook_subscriptions', 'POST'] as const
}

export function getPostApiV1WebhookSubscriptionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.webhook_subscriptions.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.webhook_subscriptions.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.webhook_subscriptions.post>[0]
      options?: Parameters<typeof client.api.v1.webhook_subscriptions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1WebhookSubscriptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.webhook_subscriptions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1WebhookSubscriptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.webhook_subscriptions.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.webhook_subscriptions.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v1.webhook_subscriptions.post>[0]
          options?: Parameters<typeof client.api.v1.webhook_subscriptions.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1WebhookSubscriptionsMutationOptions<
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

export function getApiV1WebhookSubscriptionsIdQueryKey(
  params: Parameters<typeof client.api.v1.webhook_subscriptions>[0],
) {
  return ['api', '/api/v1/webhook_subscriptions/{id}', params] as const
}

export function getApiV1WebhookSubscriptionsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.webhook_subscriptions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.webhook_subscriptions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.webhook_subscriptions>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.webhook_subscriptions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.webhook_subscriptions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1WebhookSubscriptionsIdQueryKey>
  >({
    queryKey: getApiV1WebhookSubscriptionsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .webhook_subscriptions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1WebhookSubscriptionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.webhook_subscriptions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.webhook_subscriptions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.webhook_subscriptions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.webhook_subscriptions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1WebhookSubscriptionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.webhook_subscriptions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1WebhookSubscriptionsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1WebhookSubscriptionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.webhook_subscriptions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.webhook_subscriptions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.webhook_subscriptions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.webhook_subscriptions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1WebhookSubscriptionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.webhook_subscriptions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1WebhookSubscriptionsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteApiV1WebhookSubscriptionsIdMutationKey() {
  return ['api', '/api/v1/webhook_subscriptions/{id}', 'DELETE'] as const
}

export function getDeleteApiV1WebhookSubscriptionsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.webhook_subscriptions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.webhook_subscriptions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.webhook_subscriptions>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.webhook_subscriptions>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.webhook_subscriptions>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1WebhookSubscriptionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .webhook_subscriptions(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1WebhookSubscriptionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.webhook_subscriptions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.webhook_subscriptions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.webhook_subscriptions>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v1.webhook_subscriptions>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.webhook_subscriptions>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV1WebhookSubscriptionsIdMutationOptions<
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
