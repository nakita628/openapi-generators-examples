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

export function getV2Key() {
  return ['v2'] as const
}

export function getV1FilesFileKeyQueryKey(
  params: Parameters<typeof client.v1.files>[0],
  options?: Parameters<ReturnType<typeof client.v1.files>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/files/{file_key}', params, keyArgs] as const
}

export function getV1FilesFileKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.files>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.files>[0],
  options?: Parameters<ReturnType<typeof client.v1.files>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.files>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1FilesFileKeyQueryKey>
  >({
    queryKey: getV1FilesFileKeyQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .files(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1FilesFileKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.files>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.files>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.files>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1FilesFileKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.files>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1FilesFileKeyQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1FilesFileKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.files>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.files>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.files>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1FilesFileKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.files>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1FilesFileKeyQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1FilesFileKeyNodesQueryKey(
  params: Parameters<typeof client.v1.files>[0],
  options: Parameters<ReturnType<typeof client.v1.files>['nodes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/files/{file_key}/nodes', params, keyArgs] as const
}

export function getV1FilesFileKeyNodesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['nodes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['nodes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.files>[0],
  options: Parameters<ReturnType<typeof client.v1.files>['nodes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.files>['nodes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1FilesFileKeyNodesQueryKey>
  >({
    queryKey: getV1FilesFileKeyNodesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .files(params)
        .nodes.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1FilesFileKeyNodes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['nodes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['nodes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.files>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.files>['nodes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1FilesFileKeyNodesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v1.files>['nodes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV1FilesFileKeyNodesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1FilesFileKeyNodes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['nodes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['nodes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.files>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.files>['nodes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1FilesFileKeyNodesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v1.files>['nodes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV1FilesFileKeyNodesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1ImagesFileKeyQueryKey(
  params: Parameters<typeof client.v1.images>[0],
  options: Parameters<ReturnType<typeof client.v1.images>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/images/{file_key}', params, keyArgs] as const
}

export function getV1ImagesFileKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.images>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.images>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.images>[0],
  options: Parameters<ReturnType<typeof client.v1.images>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.images>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ImagesFileKeyQueryKey>
  >({
    queryKey: getV1ImagesFileKeyQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .images(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1ImagesFileKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.images>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.images>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.images>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.images>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ImagesFileKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v1.images>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV1ImagesFileKeyQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1ImagesFileKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.images>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.images>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.images>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.images>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ImagesFileKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v1.images>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV1ImagesFileKeyQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1FilesFileKeyImagesQueryKey(params: Parameters<typeof client.v1.files>[0]) {
  return ['v1', '/v1/files/{file_key}/images', params] as const
}

export function getV1FilesFileKeyImagesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['images']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['images']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.files>[0],
  options?: Parameters<ReturnType<typeof client.v1.files>['images']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.files>['images']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1FilesFileKeyImagesQueryKey>
  >({
    queryKey: getV1FilesFileKeyImagesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .files(params)
        .images.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1FilesFileKeyImages<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['images']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['images']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.files>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.files>['images']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1FilesFileKeyImagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.files>['images']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1FilesFileKeyImagesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1FilesFileKeyImages<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['images']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['images']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.files>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.files>['images']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1FilesFileKeyImagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.files>['images']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1FilesFileKeyImagesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1FilesFileKeyMetaQueryKey(params: Parameters<typeof client.v1.files>[0]) {
  return ['v1', '/v1/files/{file_key}/meta', params] as const
}

export function getV1FilesFileKeyMetaQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['meta']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['meta']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.files>[0],
  options?: Parameters<ReturnType<typeof client.v1.files>['meta']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.files>['meta']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1FilesFileKeyMetaQueryKey>
  >({
    queryKey: getV1FilesFileKeyMetaQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .files(params)
        .meta.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1FilesFileKeyMeta<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['meta']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['meta']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.files>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.files>['meta']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1FilesFileKeyMetaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.files>['meta']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1FilesFileKeyMetaQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1FilesFileKeyMeta<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['meta']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['meta']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.files>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.files>['meta']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1FilesFileKeyMetaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.files>['meta']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1FilesFileKeyMetaQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1FilesFileKeyDuplicateMutationKey() {
  return ['v1', '/v1/files/{file_key}/duplicate', 'POST'] as const
}

export function getPostV1FilesFileKeyDuplicateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['duplicate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.files>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.files>['duplicate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.files>['duplicate']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.files>['duplicate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1FilesFileKeyDuplicateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.files(params).duplicate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1FilesFileKeyDuplicate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['duplicate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.files>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.files>['duplicate']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.files>['duplicate']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.files>['duplicate']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1FilesFileKeyDuplicateMutationOptions<TError, TOnMutateResult>(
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

export function getPostV1TeamsMutationKey() {
  return ['v1', '/v1/teams', 'POST'] as const
}

export function getPostV1TeamsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.teams.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.teams.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.teams.post>[0]
      options?: Parameters<typeof client.v1.teams.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1TeamsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.teams.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Teams<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.teams.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.teams.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.teams.post>[0]
          options?: Parameters<typeof client.v1.teams.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1TeamsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1TeamsTeamIdQueryKey(params: Parameters<typeof client.v1.teams>[0]) {
  return ['v1', '/v1/teams/{team_id}', params] as const
}

export function getV1TeamsTeamIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.teams>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.teams>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.teams>[0],
  options?: Parameters<ReturnType<typeof client.v1.teams>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.teams>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1TeamsTeamIdQueryKey>
  >({
    queryKey: getV1TeamsTeamIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .teams(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1TeamsTeamId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.teams>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.teams>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.teams>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.teams>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1TeamsTeamIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.teams>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1TeamsTeamIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1TeamsTeamId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.teams>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.teams>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.teams>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.teams>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1TeamsTeamIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.teams>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1TeamsTeamIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1TeamsTeamIdInvitesMutationKey() {
  return ['v1', '/v1/teams/{team_id}/invites', 'POST'] as const
}

export function getPostV1TeamsTeamIdInvitesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.teams>['invites']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.teams>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.teams>['invites']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.teams>['invites']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.teams>['invites']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1TeamsTeamIdInvitesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.teams(params).invites.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1TeamsTeamIdInvites<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.teams>['invites']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.teams>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.teams>['invites']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.teams>['invites']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.teams>['invites']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1TeamsTeamIdInvitesMutationOptions<TError, TOnMutateResult>(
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

export function getV1TeamsTeamIdProjectsQueryKey(params: Parameters<typeof client.v1.teams>[0]) {
  return ['v1', '/v1/teams/{team_id}/projects', params] as const
}

export function getV1TeamsTeamIdProjectsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.teams>['projects']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.teams>['projects']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.teams>[0],
  options?: Parameters<ReturnType<typeof client.v1.teams>['projects']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.teams>['projects']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1TeamsTeamIdProjectsQueryKey>
  >({
    queryKey: getV1TeamsTeamIdProjectsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .teams(params)
        .projects.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1TeamsTeamIdProjects<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.teams>['projects']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.teams>['projects']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.teams>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.teams>['projects']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1TeamsTeamIdProjectsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.teams>['projects']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1TeamsTeamIdProjectsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1TeamsTeamIdProjects<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.teams>['projects']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.teams>['projects']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.teams>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.teams>['projects']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1TeamsTeamIdProjectsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.teams>['projects']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1TeamsTeamIdProjectsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1ProjectsProjectIdMetaQueryKey(
  params: Parameters<typeof client.v1.projects>[0],
) {
  return ['v1', '/v1/projects/{project_id}/meta', params] as const
}

export function getV1ProjectsProjectIdMetaQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['meta']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['meta']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  options?: Parameters<ReturnType<typeof client.v1.projects>['meta']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.projects>['meta']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ProjectsProjectIdMetaQueryKey>
  >({
    queryKey: getV1ProjectsProjectIdMetaQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .projects(params)
        .meta.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1ProjectsProjectIdMeta<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['meta']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['meta']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.projects>['meta']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ProjectsProjectIdMetaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.projects>['meta']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1ProjectsProjectIdMetaQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1ProjectsProjectIdMeta<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['meta']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['meta']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.projects>['meta']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ProjectsProjectIdMetaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.projects>['meta']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1ProjectsProjectIdMetaQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1ProjectsProjectIdFilesQueryKey(
  params: Parameters<typeof client.v1.projects>[0],
  options?: Parameters<ReturnType<typeof client.v1.projects>['files']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/projects/{project_id}/files', params, keyArgs] as const
}

export function getV1ProjectsProjectIdFilesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['files']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['files']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  options?: Parameters<ReturnType<typeof client.v1.projects>['files']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.projects>['files']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ProjectsProjectIdFilesQueryKey>
  >({
    queryKey: getV1ProjectsProjectIdFilesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .projects(params)
        .files.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1ProjectsProjectIdFiles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['files']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['files']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.projects>['files']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ProjectsProjectIdFilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.projects>['files']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1ProjectsProjectIdFilesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1ProjectsProjectIdFiles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['files']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['files']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.projects>['files']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ProjectsProjectIdFilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.projects>['files']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1ProjectsProjectIdFilesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1TeamsTeamIdFoldersMutationKey() {
  return ['v1', '/v1/teams/{team_id}/folders', 'POST'] as const
}

export function getPostV1TeamsTeamIdFoldersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.teams>['folders']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.teams>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.teams>['folders']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.teams>['folders']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.teams>['folders']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1TeamsTeamIdFoldersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.teams(params).folders.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1TeamsTeamIdFolders<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.teams>['folders']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.teams>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.teams>['folders']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.teams>['folders']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.teams>['folders']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1TeamsTeamIdFoldersMutationOptions<TError, TOnMutateResult>(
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

export function getV2TeamsTeamIdFoldersQueryKey(params: Parameters<typeof client.v2.teams>[0]) {
  return ['v2', '/v2/teams/{team_id}/folders', params] as const
}

export function getV2TeamsTeamIdFoldersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.teams>['folders']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.teams>['folders']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.teams>[0],
  options?: Parameters<ReturnType<typeof client.v2.teams>['folders']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.teams>['folders']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2TeamsTeamIdFoldersQueryKey>
  >({
    queryKey: getV2TeamsTeamIdFoldersQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .teams(params)
        .folders.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2TeamsTeamIdFolders<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.teams>['folders']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.teams>['folders']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.teams>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.teams>['folders']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2TeamsTeamIdFoldersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.teams>['folders']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2TeamsTeamIdFoldersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2TeamsTeamIdFolders<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.teams>['folders']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.teams>['folders']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.teams>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.teams>['folders']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2TeamsTeamIdFoldersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.teams>['folders']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2TeamsTeamIdFoldersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2FoldersFolderIdFoldersQueryKey(
  params: Parameters<typeof client.v2.folders>[0],
) {
  return ['v2', '/v2/folders/{folder_id}/folders', params] as const
}

export function getV2FoldersFolderIdFoldersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.folders>['folders']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.folders>['folders']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.folders>[0],
  options?: Parameters<ReturnType<typeof client.v2.folders>['folders']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.folders>['folders']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2FoldersFolderIdFoldersQueryKey>
  >({
    queryKey: getV2FoldersFolderIdFoldersQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .folders(params)
        .folders.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2FoldersFolderIdFolders<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.folders>['folders']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.folders>['folders']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.folders>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.folders>['folders']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2FoldersFolderIdFoldersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.folders>['folders']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2FoldersFolderIdFoldersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2FoldersFolderIdFolders<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.folders>['folders']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.folders>['folders']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.folders>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.folders>['folders']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2FoldersFolderIdFoldersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.folders>['folders']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2FoldersFolderIdFoldersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2FoldersFolderIdFilesQueryKey(
  params: Parameters<typeof client.v2.folders>[0],
  options?: Parameters<ReturnType<typeof client.v2.folders>['files']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/folders/{folder_id}/files', params, keyArgs] as const
}

export function getV2FoldersFolderIdFilesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.folders>['files']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.folders>['files']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.folders>[0],
  options?: Parameters<ReturnType<typeof client.v2.folders>['files']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.folders>['files']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2FoldersFolderIdFilesQueryKey>
  >({
    queryKey: getV2FoldersFolderIdFilesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .folders(params)
        .files.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2FoldersFolderIdFiles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.folders>['files']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.folders>['files']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.folders>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.folders>['files']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2FoldersFolderIdFilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.folders>['files']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2FoldersFolderIdFilesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2FoldersFolderIdFiles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.folders>['files']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.folders>['files']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.folders>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.folders>['files']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2FoldersFolderIdFilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.folders>['files']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2FoldersFolderIdFilesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2FoldersFolderIdMetaQueryKey(params: Parameters<typeof client.v2.folders>[0]) {
  return ['v2', '/v2/folders/{folder_id}/meta', params] as const
}

export function getV2FoldersFolderIdMetaQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.folders>['meta']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.folders>['meta']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.folders>[0],
  options?: Parameters<ReturnType<typeof client.v2.folders>['meta']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.folders>['meta']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2FoldersFolderIdMetaQueryKey>
  >({
    queryKey: getV2FoldersFolderIdMetaQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .folders(params)
        .meta.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2FoldersFolderIdMeta<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.folders>['meta']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.folders>['meta']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.folders>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.folders>['meta']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2FoldersFolderIdMetaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.folders>['meta']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2FoldersFolderIdMetaQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2FoldersFolderIdMeta<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.folders>['meta']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.folders>['meta']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.folders>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.folders>['meta']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2FoldersFolderIdMetaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.folders>['meta']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2FoldersFolderIdMetaQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1FilesFileKeyVersionsQueryKey(
  params: Parameters<typeof client.v1.files>[0],
  options?: Parameters<ReturnType<typeof client.v1.files>['versions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/files/{file_key}/versions', params, keyArgs] as const
}

export function getV1FilesFileKeyVersionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.files>[0],
  options?: Parameters<ReturnType<typeof client.v1.files>['versions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.files>['versions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1FilesFileKeyVersionsQueryKey>
  >({
    queryKey: getV1FilesFileKeyVersionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .files(params)
        .versions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1FilesFileKeyVersions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.files>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.files>['versions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1FilesFileKeyVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.files>['versions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1FilesFileKeyVersionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1FilesFileKeyVersions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.files>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.files>['versions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1FilesFileKeyVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.files>['versions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1FilesFileKeyVersionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1FilesFileKeyCommentsQueryKey(
  params: Parameters<typeof client.v1.files>[0],
  options?: Parameters<ReturnType<typeof client.v1.files>['comments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/files/{file_key}/comments', params, keyArgs] as const
}

export function getV1FilesFileKeyCommentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['comments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['comments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.files>[0],
  options?: Parameters<ReturnType<typeof client.v1.files>['comments']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.files>['comments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1FilesFileKeyCommentsQueryKey>
  >({
    queryKey: getV1FilesFileKeyCommentsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .files(params)
        .comments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1FilesFileKeyComments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['comments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['comments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.files>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.files>['comments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1FilesFileKeyCommentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.files>['comments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1FilesFileKeyCommentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1FilesFileKeyComments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['comments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['comments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.files>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.files>['comments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1FilesFileKeyCommentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.files>['comments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1FilesFileKeyCommentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1FilesFileKeyCommentsMutationKey() {
  return ['v1', '/v1/files/{file_key}/comments', 'POST'] as const
}

export function getPostV1FilesFileKeyCommentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['comments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.files>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.files>['comments']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.files>['comments']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.files>['comments']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1FilesFileKeyCommentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.files(params).comments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1FilesFileKeyComments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['comments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.files>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.files>['comments']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.files>['comments']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.files>['comments']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1FilesFileKeyCommentsMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteV1FilesFileKeyCommentsCommentIdMutationKey() {
  return ['v1', '/v1/files/{file_key}/comments/{comment_id}', 'DELETE'] as const
}

export function getDeleteV1FilesFileKeyCommentsCommentIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.files>['comments']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.files>[0],
  params2: Parameters<ReturnType<typeof client.v1.files>['comments']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.files>['comments']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.v1.files>['comments']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v1.files>['comments']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1FilesFileKeyCommentsCommentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.files(params).comments(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1FilesFileKeyCommentsCommentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.files>['comments']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.files>[0],
  params2: Parameters<ReturnType<typeof client.v1.files>['comments']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.files>['comments']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.v1.files>['comments']>['delete']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v1.files>['comments']>['delete']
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
  const mutationDefaults = getDeleteV1FilesFileKeyCommentsCommentIdMutationOptions<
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

export function getV1FilesFileKeyCommentsCommentIdReactionsQueryKey(
  params: Parameters<typeof client.v1.files>[0],
  params2: Parameters<ReturnType<typeof client.v1.files>['comments']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.files>['comments']>['reactions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/files/{file_key}/comments/{comment_id}/reactions',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getV1FilesFileKeyCommentsCommentIdReactionsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.files>['comments']>['reactions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.files>['comments']>['reactions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.files>[0],
  params2: Parameters<ReturnType<typeof client.v1.files>['comments']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.files>['comments']>['reactions']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.files>['comments']>['reactions']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1FilesFileKeyCommentsCommentIdReactionsQueryKey>
  >({
    queryKey: getV1FilesFileKeyCommentsCommentIdReactionsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .files(params)
        .comments(params2)
        .reactions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1FilesFileKeyCommentsCommentIdReactions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.files>['comments']>['reactions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.files>['comments']>['reactions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.files>[0],
  params2: Parameters<ReturnType<typeof client.v1.files>['comments']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.files>['comments']>['reactions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1FilesFileKeyCommentsCommentIdReactionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.files>['comments']>['reactions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1FilesFileKeyCommentsCommentIdReactionsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1FilesFileKeyCommentsCommentIdReactions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.files>['comments']>['reactions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.files>['comments']>['reactions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.files>[0],
  params2: Parameters<ReturnType<typeof client.v1.files>['comments']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.files>['comments']>['reactions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1FilesFileKeyCommentsCommentIdReactionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.files>['comments']>['reactions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1FilesFileKeyCommentsCommentIdReactionsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1FilesFileKeyCommentsCommentIdReactionsMutationKey() {
  return ['v1', '/v1/files/{file_key}/comments/{comment_id}/reactions', 'POST'] as const
}

export function getPostV1FilesFileKeyCommentsCommentIdReactionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.files>['comments']>['reactions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.files>[0],
  params2: Parameters<ReturnType<typeof client.v1.files>['comments']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.files>['comments']>['reactions']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v1.files>['comments']>['reactions']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.files>['comments']>['reactions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1FilesFileKeyCommentsCommentIdReactionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .files(params)
        .comments(params2)
        .reactions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1FilesFileKeyCommentsCommentIdReactions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.files>['comments']>['reactions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.files>[0],
  params2: Parameters<ReturnType<typeof client.v1.files>['comments']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.files>['comments']>['reactions']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.v1.files>['comments']>['reactions']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v1.files>['comments']>['reactions']['post']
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
  const mutationDefaults = getPostV1FilesFileKeyCommentsCommentIdReactionsMutationOptions<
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

export function getDeleteV1FilesFileKeyCommentsCommentIdReactionsMutationKey() {
  return ['v1', '/v1/files/{file_key}/comments/{comment_id}/reactions', 'DELETE'] as const
}

export function getDeleteV1FilesFileKeyCommentsCommentIdReactionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.files>['comments']>['reactions']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.files>[0],
  params2: Parameters<ReturnType<typeof client.v1.files>['comments']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.files>['comments']>['reactions']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v1.files>['comments']>['reactions']['delete']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.v1.files>['comments']>['reactions']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1FilesFileKeyCommentsCommentIdReactionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .files(params)
        .comments(params2)
        .reactions.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1FilesFileKeyCommentsCommentIdReactions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.files>['comments']>['reactions']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.files>[0],
  params2: Parameters<ReturnType<typeof client.v1.files>['comments']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.files>['comments']>['reactions']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.v1.files>['comments']>['reactions']['delete']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client.v1.files>['comments']>['reactions']['delete']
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
  const mutationDefaults = getDeleteV1FilesFileKeyCommentsCommentIdReactionsMutationOptions<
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

export function getV1MeQueryKey() {
  return ['v1', '/v1/me'] as const
}

export function getV1MeQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.me.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.me.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.me.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1MeQueryKey>
  >({
    queryKey: getV1MeQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.me.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1Me<
  TData = Extract<Awaited<ReturnType<typeof client.v1.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.me.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.me.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1MeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1MeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Me<
  TData = Extract<Awaited<ReturnType<typeof client.v1.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.me.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.me.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1MeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1MeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1TeamsTeamIdComponentsQueryKey(
  params: Parameters<typeof client.v1.teams>[0],
  options?: Parameters<ReturnType<typeof client.v1.teams>['components']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/teams/{team_id}/components', params, keyArgs] as const
}

export function getV1TeamsTeamIdComponentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.teams>['components']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.teams>['components']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.teams>[0],
  options?: Parameters<ReturnType<typeof client.v1.teams>['components']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.teams>['components']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1TeamsTeamIdComponentsQueryKey>
  >({
    queryKey: getV1TeamsTeamIdComponentsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .teams(params)
        .components.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1TeamsTeamIdComponents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.teams>['components']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.teams>['components']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.teams>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.teams>['components']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1TeamsTeamIdComponentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.teams>['components']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1TeamsTeamIdComponentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1TeamsTeamIdComponents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.teams>['components']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.teams>['components']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.teams>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.teams>['components']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1TeamsTeamIdComponentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.teams>['components']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1TeamsTeamIdComponentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1FilesFileKeyComponentsQueryKey(params: Parameters<typeof client.v1.files>[0]) {
  return ['v1', '/v1/files/{file_key}/components', params] as const
}

export function getV1FilesFileKeyComponentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['components']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['components']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.files>[0],
  options?: Parameters<ReturnType<typeof client.v1.files>['components']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.files>['components']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1FilesFileKeyComponentsQueryKey>
  >({
    queryKey: getV1FilesFileKeyComponentsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .files(params)
        .components.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1FilesFileKeyComponents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['components']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['components']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.files>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.files>['components']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1FilesFileKeyComponentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.files>['components']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1FilesFileKeyComponentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1FilesFileKeyComponents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['components']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['components']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.files>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.files>['components']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1FilesFileKeyComponentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.files>['components']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1FilesFileKeyComponentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1ComponentsKeyQueryKey(params: Parameters<typeof client.v1.components>[0]) {
  return ['v1', '/v1/components/{key}', params] as const
}

export function getV1ComponentsKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.components>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.components>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.components>[0],
  options?: Parameters<ReturnType<typeof client.v1.components>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.components>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ComponentsKeyQueryKey>
  >({
    queryKey: getV1ComponentsKeyQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .components(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1ComponentsKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.components>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.components>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.components>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.components>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ComponentsKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.components>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1ComponentsKeyQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1ComponentsKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.components>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.components>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.components>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.components>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ComponentsKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.components>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1ComponentsKeyQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1TeamsTeamIdComponentSetsQueryKey(
  params: Parameters<typeof client.v1.teams>[0],
  options?: Parameters<ReturnType<typeof client.v1.teams>['component_sets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/teams/{team_id}/component_sets', params, keyArgs] as const
}

export function getV1TeamsTeamIdComponentSetsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.teams>['component_sets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.teams>['component_sets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.teams>[0],
  options?: Parameters<ReturnType<typeof client.v1.teams>['component_sets']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.teams>['component_sets']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1TeamsTeamIdComponentSetsQueryKey>
  >({
    queryKey: getV1TeamsTeamIdComponentSetsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .teams(params)
        .component_sets.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1TeamsTeamIdComponentSets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.teams>['component_sets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.teams>['component_sets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.teams>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.teams>['component_sets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1TeamsTeamIdComponentSetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.teams>['component_sets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1TeamsTeamIdComponentSetsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1TeamsTeamIdComponentSets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.teams>['component_sets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.teams>['component_sets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.teams>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.teams>['component_sets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1TeamsTeamIdComponentSetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.teams>['component_sets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1TeamsTeamIdComponentSetsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1FilesFileKeyComponentSetsQueryKey(
  params: Parameters<typeof client.v1.files>[0],
) {
  return ['v1', '/v1/files/{file_key}/component_sets', params] as const
}

export function getV1FilesFileKeyComponentSetsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['component_sets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['component_sets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.files>[0],
  options?: Parameters<ReturnType<typeof client.v1.files>['component_sets']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.files>['component_sets']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1FilesFileKeyComponentSetsQueryKey>
  >({
    queryKey: getV1FilesFileKeyComponentSetsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .files(params)
        .component_sets.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1FilesFileKeyComponentSets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['component_sets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['component_sets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.files>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.files>['component_sets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1FilesFileKeyComponentSetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.files>['component_sets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1FilesFileKeyComponentSetsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1FilesFileKeyComponentSets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['component_sets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['component_sets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.files>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.files>['component_sets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1FilesFileKeyComponentSetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.files>['component_sets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1FilesFileKeyComponentSetsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1ComponentSetsKeyQueryKey(
  params: Parameters<typeof client.v1.component_sets>[0],
) {
  return ['v1', '/v1/component_sets/{key}', params] as const
}

export function getV1ComponentSetsKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.component_sets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.component_sets>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.component_sets>[0],
  options?: Parameters<ReturnType<typeof client.v1.component_sets>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.component_sets>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ComponentSetsKeyQueryKey>
  >({
    queryKey: getV1ComponentSetsKeyQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .component_sets(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1ComponentSetsKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.component_sets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.component_sets>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.component_sets>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.component_sets>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ComponentSetsKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.component_sets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1ComponentSetsKeyQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1ComponentSetsKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.component_sets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.component_sets>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.component_sets>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.component_sets>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ComponentSetsKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.component_sets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1ComponentSetsKeyQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1TeamsTeamIdStylesQueryKey(
  params: Parameters<typeof client.v1.teams>[0],
  options?: Parameters<ReturnType<typeof client.v1.teams>['styles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/teams/{team_id}/styles', params, keyArgs] as const
}

export function getV1TeamsTeamIdStylesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.teams>['styles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.teams>['styles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.teams>[0],
  options?: Parameters<ReturnType<typeof client.v1.teams>['styles']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.teams>['styles']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1TeamsTeamIdStylesQueryKey>
  >({
    queryKey: getV1TeamsTeamIdStylesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .teams(params)
        .styles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1TeamsTeamIdStyles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.teams>['styles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.teams>['styles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.teams>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.teams>['styles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1TeamsTeamIdStylesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.teams>['styles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1TeamsTeamIdStylesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1TeamsTeamIdStyles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.teams>['styles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.teams>['styles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.teams>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.teams>['styles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1TeamsTeamIdStylesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.teams>['styles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1TeamsTeamIdStylesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1FilesFileKeyStylesQueryKey(params: Parameters<typeof client.v1.files>[0]) {
  return ['v1', '/v1/files/{file_key}/styles', params] as const
}

export function getV1FilesFileKeyStylesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['styles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['styles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.files>[0],
  options?: Parameters<ReturnType<typeof client.v1.files>['styles']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.files>['styles']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1FilesFileKeyStylesQueryKey>
  >({
    queryKey: getV1FilesFileKeyStylesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .files(params)
        .styles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1FilesFileKeyStyles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['styles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['styles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.files>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.files>['styles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1FilesFileKeyStylesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.files>['styles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1FilesFileKeyStylesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1FilesFileKeyStyles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['styles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['styles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.files>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.files>['styles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1FilesFileKeyStylesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.files>['styles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1FilesFileKeyStylesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1StylesKeyQueryKey(params: Parameters<typeof client.v1.styles>[0]) {
  return ['v1', '/v1/styles/{key}', params] as const
}

export function getV1StylesKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.styles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.styles>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.styles>[0],
  options?: Parameters<ReturnType<typeof client.v1.styles>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.styles>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1StylesKeyQueryKey>
  >({
    queryKey: getV1StylesKeyQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .styles(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1StylesKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.styles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.styles>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.styles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.styles>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1StylesKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.styles>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1StylesKeyQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1StylesKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.styles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.styles>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.styles>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.styles>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1StylesKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.styles>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1StylesKeyQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2WebhooksQueryKey(options?: Parameters<typeof client.v2.webhooks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/webhooks', keyArgs] as const
}

export function getV2WebhooksQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.webhooks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.webhooks.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.webhooks.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.webhooks.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2WebhooksQueryKey>
  >({
    queryKey: getV2WebhooksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.webhooks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2Webhooks<
  TData = Extract<Awaited<ReturnType<typeof client.v2.webhooks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.webhooks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.webhooks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2WebhooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.webhooks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2WebhooksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2Webhooks<
  TData = Extract<Awaited<ReturnType<typeof client.v2.webhooks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.webhooks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.webhooks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2WebhooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.webhooks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2WebhooksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV2WebhooksMutationKey() {
  return ['v2', '/v2/webhooks', 'POST'] as const
}

export function getPostV2WebhooksMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.webhooks.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.webhooks.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.webhooks.post>[0]
      options?: Parameters<typeof client.v2.webhooks.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2WebhooksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.webhooks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2Webhooks<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.webhooks.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v2.webhooks.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v2.webhooks.post>[0]
          options?: Parameters<typeof client.v2.webhooks.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2WebhooksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2WebhooksWebhookIdQueryKey(params: Parameters<typeof client.v2.webhooks>[0]) {
  return ['v2', '/v2/webhooks/{webhook_id}', params] as const
}

export function getV2WebhooksWebhookIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.webhooks>[0],
  options?: Parameters<ReturnType<typeof client.v2.webhooks>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2WebhooksWebhookIdQueryKey>
  >({
    queryKey: getV2WebhooksWebhookIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .webhooks(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2WebhooksWebhookId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.webhooks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2WebhooksWebhookIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.webhooks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2WebhooksWebhookIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2WebhooksWebhookId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.webhooks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2WebhooksWebhookIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.webhooks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2WebhooksWebhookIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV2WebhooksWebhookIdMutationKey() {
  return ['v2', '/v2/webhooks/{webhook_id}', 'PUT'] as const
}

export function getPutV2WebhooksWebhookIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.webhooks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.webhooks>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v2.webhooks>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2WebhooksWebhookIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.webhooks(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2WebhooksWebhookId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.webhooks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.webhooks>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v2.webhooks>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2WebhooksWebhookIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV2WebhooksWebhookIdMutationKey() {
  return ['v2', '/v2/webhooks/{webhook_id}', 'DELETE'] as const
}

export function getDeleteV2WebhooksWebhookIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.webhooks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.webhooks>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v2.webhooks>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2WebhooksWebhookIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.webhooks(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2WebhooksWebhookId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.webhooks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v2.webhooks>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v2.webhooks>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV2WebhooksWebhookIdMutationOptions<TError, TOnMutateResult>(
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

export function getV2TeamsTeamIdWebhooksQueryKey(params: Parameters<typeof client.v2.teams>[0]) {
  return ['v2', '/v2/teams/{team_id}/webhooks', params] as const
}

export function getV2TeamsTeamIdWebhooksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.teams>['webhooks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.teams>['webhooks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.teams>[0],
  options?: Parameters<ReturnType<typeof client.v2.teams>['webhooks']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.teams>['webhooks']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2TeamsTeamIdWebhooksQueryKey>
  >({
    queryKey: getV2TeamsTeamIdWebhooksQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .teams(params)
        .webhooks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2TeamsTeamIdWebhooks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.teams>['webhooks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.teams>['webhooks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.teams>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.teams>['webhooks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2TeamsTeamIdWebhooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.teams>['webhooks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2TeamsTeamIdWebhooksQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2TeamsTeamIdWebhooks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.teams>['webhooks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.teams>['webhooks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.teams>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.teams>['webhooks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2TeamsTeamIdWebhooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.teams>['webhooks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2TeamsTeamIdWebhooksQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2WebhooksWebhookIdRequestsQueryKey(
  params: Parameters<typeof client.v2.webhooks>[0],
) {
  return ['v2', '/v2/webhooks/{webhook_id}/requests', params] as const
}

export function getV2WebhooksWebhookIdRequestsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['requests']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['requests']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.webhooks>[0],
  options?: Parameters<ReturnType<typeof client.v2.webhooks>['requests']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['requests']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2WebhooksWebhookIdRequestsQueryKey>
  >({
    queryKey: getV2WebhooksWebhookIdRequestsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .webhooks(params)
        .requests.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2WebhooksWebhookIdRequests<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['requests']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['requests']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.webhooks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['requests']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2WebhooksWebhookIdRequestsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.webhooks>['requests']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2WebhooksWebhookIdRequestsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2WebhooksWebhookIdRequests<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['requests']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['requests']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.webhooks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['requests']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2WebhooksWebhookIdRequestsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.webhooks>['requests']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2WebhooksWebhookIdRequestsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1ActivityLogsQueryKey(
  options?: Parameters<typeof client.v1.activity_logs.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/activity_logs', keyArgs] as const
}

export function getV1ActivityLogsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.activity_logs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.activity_logs.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.activity_logs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.activity_logs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1ActivityLogsQueryKey>
  >({
    queryKey: getV1ActivityLogsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.activity_logs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1ActivityLogs<
  TData = Extract<Awaited<ReturnType<typeof client.v1.activity_logs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.activity_logs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.activity_logs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1ActivityLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.activity_logs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1ActivityLogsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1ActivityLogs<
  TData = Extract<Awaited<ReturnType<typeof client.v1.activity_logs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.activity_logs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.activity_logs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1ActivityLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.activity_logs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1ActivityLogsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1DeveloperLogsMutationKey() {
  return ['v1', '/v1/developer_logs', 'POST'] as const
}

export function getPostV1DeveloperLogsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.developer_logs.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.developer_logs.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.developer_logs.post>[0]
      options?: Parameters<typeof client.v1.developer_logs.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1DeveloperLogsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.developer_logs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1DeveloperLogs<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.developer_logs.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.developer_logs.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.developer_logs.post>[0]
          options?: Parameters<typeof client.v1.developer_logs.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1DeveloperLogsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1AiUsageDailyQueryKey(
  options: Parameters<typeof client.v1.ai_usage.daily.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/ai_usage/daily', keyArgs] as const
}

export function getV1AiUsageDailyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.ai_usage.daily.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.ai_usage.daily.get>>['error'], null>,
>(options: Parameters<typeof client.v1.ai_usage.daily.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.ai_usage.daily.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1AiUsageDailyQueryKey>
  >({
    queryKey: getV1AiUsageDailyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.ai_usage.daily.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1AiUsageDaily<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.ai_usage.daily.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.ai_usage.daily.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.ai_usage.daily.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1AiUsageDailyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.ai_usage.daily.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV1AiUsageDailyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1AiUsageDaily<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.ai_usage.daily.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.ai_usage.daily.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.ai_usage.daily.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1AiUsageDailyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.ai_usage.daily.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV1AiUsageDailyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1PaymentsQueryKey(options?: Parameters<typeof client.v1.payments.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/payments', keyArgs] as const
}

export function getV1PaymentsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.payments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.payments.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.payments.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.payments.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1PaymentsQueryKey>
  >({
    queryKey: getV1PaymentsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.payments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1Payments<
  TData = Extract<Awaited<ReturnType<typeof client.v1.payments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.payments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.payments.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1PaymentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.payments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1PaymentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Payments<
  TData = Extract<Awaited<ReturnType<typeof client.v1.payments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.payments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.payments.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1PaymentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.payments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1PaymentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1FilesFileKeyVariablesLocalQueryKey(
  params: Parameters<typeof client.v1.files>[0],
) {
  return ['v1', '/v1/files/{file_key}/variables/local', params] as const
}

export function getV1FilesFileKeyVariablesLocalQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['variables']['local']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['variables']['local']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.files>[0],
  options?: Parameters<ReturnType<typeof client.v1.files>['variables']['local']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.files>['variables']['local']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1FilesFileKeyVariablesLocalQueryKey>
  >({
    queryKey: getV1FilesFileKeyVariablesLocalQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .files(params)
        .variables.local.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1FilesFileKeyVariablesLocal<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['variables']['local']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['variables']['local']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.files>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.files>['variables']['local']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1FilesFileKeyVariablesLocalQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.files>['variables']['local']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1FilesFileKeyVariablesLocalQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1FilesFileKeyVariablesLocal<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['variables']['local']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['variables']['local']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.files>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.files>['variables']['local']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1FilesFileKeyVariablesLocalQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.files>['variables']['local']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1FilesFileKeyVariablesLocalQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1FilesFileKeyVariablesPublishedQueryKey(
  params: Parameters<typeof client.v1.files>[0],
) {
  return ['v1', '/v1/files/{file_key}/variables/published', params] as const
}

export function getV1FilesFileKeyVariablesPublishedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['variables']['published']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.files>['variables']['published']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.files>[0],
  options?: Parameters<ReturnType<typeof client.v1.files>['variables']['published']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.files>['variables']['published']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1FilesFileKeyVariablesPublishedQueryKey>
  >({
    queryKey: getV1FilesFileKeyVariablesPublishedQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .files(params)
        .variables.published.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1FilesFileKeyVariablesPublished<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['variables']['published']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.files>['variables']['published']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.files>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.files>['variables']['published']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1FilesFileKeyVariablesPublishedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.files>['variables']['published']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1FilesFileKeyVariablesPublishedQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1FilesFileKeyVariablesPublished<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['variables']['published']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.files>['variables']['published']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.files>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.files>['variables']['published']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1FilesFileKeyVariablesPublishedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.files>['variables']['published']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1FilesFileKeyVariablesPublishedQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1FilesFileKeyVariablesMutationKey() {
  return ['v1', '/v1/files/{file_key}/variables', 'POST'] as const
}

export function getPostV1FilesFileKeyVariablesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['variables']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.files>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.files>['variables']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.files>['variables']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.files>['variables']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1FilesFileKeyVariablesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.files(params).variables.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1FilesFileKeyVariables<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['variables']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.files>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.files>['variables']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.files>['variables']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.files>['variables']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1FilesFileKeyVariablesMutationOptions<TError, TOnMutateResult>(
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

export function getV1FilesFileKeyDevResourcesQueryKey(
  params: Parameters<typeof client.v1.files>[0],
  options?: Parameters<ReturnType<typeof client.v1.files>['dev_resources']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/files/{file_key}/dev_resources', params, keyArgs] as const
}

export function getV1FilesFileKeyDevResourcesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['dev_resources']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['dev_resources']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.files>[0],
  options?: Parameters<ReturnType<typeof client.v1.files>['dev_resources']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.files>['dev_resources']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1FilesFileKeyDevResourcesQueryKey>
  >({
    queryKey: getV1FilesFileKeyDevResourcesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .files(params)
        .dev_resources.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1FilesFileKeyDevResources<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['dev_resources']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['dev_resources']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.files>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.files>['dev_resources']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1FilesFileKeyDevResourcesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.files>['dev_resources']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1FilesFileKeyDevResourcesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1FilesFileKeyDevResources<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['dev_resources']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['dev_resources']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.files>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.files>['dev_resources']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1FilesFileKeyDevResourcesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.files>['dev_resources']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1FilesFileKeyDevResourcesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV1DevResourcesMutationKey() {
  return ['v1', '/v1/dev_resources', 'PUT'] as const
}

export function getPutV1DevResourcesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.dev_resources.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.dev_resources.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.dev_resources.put>[0]
      options?: Parameters<typeof client.v1.dev_resources.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1DevResourcesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.dev_resources.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1DevResources<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.dev_resources.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.dev_resources.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.dev_resources.put>[0]
          options?: Parameters<typeof client.v1.dev_resources.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1DevResourcesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1DevResourcesMutationKey() {
  return ['v1', '/v1/dev_resources', 'POST'] as const
}

export function getPostV1DevResourcesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.dev_resources.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.dev_resources.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.dev_resources.post>[0]
      options?: Parameters<typeof client.v1.dev_resources.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1DevResourcesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.dev_resources.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1DevResources<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.dev_resources.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.dev_resources.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.dev_resources.post>[0]
          options?: Parameters<typeof client.v1.dev_resources.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1DevResourcesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1FilesFileKeyDevResourcesDevResourceIdMutationKey() {
  return ['v1', '/v1/files/{file_key}/dev_resources/{dev_resource_id}', 'DELETE'] as const
}

export function getDeleteV1FilesFileKeyDevResourcesDevResourceIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.files>['dev_resources']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.files>[0],
  params2: Parameters<ReturnType<typeof client.v1.files>['dev_resources']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.files>['dev_resources']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v1.files>['dev_resources']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.files>['dev_resources']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1FilesFileKeyDevResourcesDevResourceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .files(params)
        .dev_resources(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1FilesFileKeyDevResourcesDevResourceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.files>['dev_resources']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.files>[0],
  params2: Parameters<ReturnType<typeof client.v1.files>['dev_resources']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.files>['dev_resources']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.v1.files>['dev_resources']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v1.files>['dev_resources']>['delete']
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
  const mutationDefaults = getDeleteV1FilesFileKeyDevResourcesDevResourceIdMutationOptions<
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

export function getV1AnalyticsLibrariesFileKeyComponentActionsQueryKey(
  params: Parameters<typeof client.v1.analytics.libraries>[0],
  options: Parameters<
    ReturnType<typeof client.v1.analytics.libraries>['component']['actions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/analytics/libraries/{file_key}/component/actions', params, keyArgs] as const
}

export function getV1AnalyticsLibrariesFileKeyComponentActionsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.analytics.libraries>['component']['actions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.analytics.libraries>['component']['actions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.analytics.libraries>[0],
  options: Parameters<
    ReturnType<typeof client.v1.analytics.libraries>['component']['actions']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.analytics.libraries>['component']['actions']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AnalyticsLibrariesFileKeyComponentActionsQueryKey>
  >({
    queryKey: getV1AnalyticsLibrariesFileKeyComponentActionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.analytics
        .libraries(params)
        .component.actions.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1AnalyticsLibrariesFileKeyComponentActions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.analytics.libraries>['component']['actions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.analytics.libraries>['component']['actions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.analytics.libraries>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v1.analytics.libraries>['component']['actions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AnalyticsLibrariesFileKeyComponentActionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.v1.analytics.libraries>['component']['actions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV1AnalyticsLibrariesFileKeyComponentActionsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1AnalyticsLibrariesFileKeyComponentActions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.analytics.libraries>['component']['actions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.analytics.libraries>['component']['actions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.analytics.libraries>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v1.analytics.libraries>['component']['actions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AnalyticsLibrariesFileKeyComponentActionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.v1.analytics.libraries>['component']['actions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV1AnalyticsLibrariesFileKeyComponentActionsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1AnalyticsLibrariesFileKeyComponentUsagesQueryKey(
  params: Parameters<typeof client.v1.analytics.libraries>[0],
  options: Parameters<
    ReturnType<typeof client.v1.analytics.libraries>['component']['usages']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/analytics/libraries/{file_key}/component/usages', params, keyArgs] as const
}

export function getV1AnalyticsLibrariesFileKeyComponentUsagesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.analytics.libraries>['component']['usages']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.analytics.libraries>['component']['usages']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.analytics.libraries>[0],
  options: Parameters<
    ReturnType<typeof client.v1.analytics.libraries>['component']['usages']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.analytics.libraries>['component']['usages']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AnalyticsLibrariesFileKeyComponentUsagesQueryKey>
  >({
    queryKey: getV1AnalyticsLibrariesFileKeyComponentUsagesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.analytics
        .libraries(params)
        .component.usages.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1AnalyticsLibrariesFileKeyComponentUsages<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.analytics.libraries>['component']['usages']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.analytics.libraries>['component']['usages']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.analytics.libraries>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v1.analytics.libraries>['component']['usages']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AnalyticsLibrariesFileKeyComponentUsagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.v1.analytics.libraries>['component']['usages']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV1AnalyticsLibrariesFileKeyComponentUsagesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1AnalyticsLibrariesFileKeyComponentUsages<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.analytics.libraries>['component']['usages']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.analytics.libraries>['component']['usages']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.analytics.libraries>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v1.analytics.libraries>['component']['usages']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AnalyticsLibrariesFileKeyComponentUsagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.v1.analytics.libraries>['component']['usages']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV1AnalyticsLibrariesFileKeyComponentUsagesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1AnalyticsLibrariesFileKeyStyleActionsQueryKey(
  params: Parameters<typeof client.v1.analytics.libraries>[0],
  options: Parameters<
    ReturnType<typeof client.v1.analytics.libraries>['style']['actions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/analytics/libraries/{file_key}/style/actions', params, keyArgs] as const
}

export function getV1AnalyticsLibrariesFileKeyStyleActionsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.analytics.libraries>['style']['actions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.analytics.libraries>['style']['actions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.analytics.libraries>[0],
  options: Parameters<
    ReturnType<typeof client.v1.analytics.libraries>['style']['actions']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.analytics.libraries>['style']['actions']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AnalyticsLibrariesFileKeyStyleActionsQueryKey>
  >({
    queryKey: getV1AnalyticsLibrariesFileKeyStyleActionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.analytics
        .libraries(params)
        .style.actions.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1AnalyticsLibrariesFileKeyStyleActions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.analytics.libraries>['style']['actions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.analytics.libraries>['style']['actions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.analytics.libraries>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.analytics.libraries>['style']['actions']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AnalyticsLibrariesFileKeyStyleActionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.v1.analytics.libraries>['style']['actions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV1AnalyticsLibrariesFileKeyStyleActionsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1AnalyticsLibrariesFileKeyStyleActions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.analytics.libraries>['style']['actions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.analytics.libraries>['style']['actions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.analytics.libraries>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.analytics.libraries>['style']['actions']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AnalyticsLibrariesFileKeyStyleActionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.v1.analytics.libraries>['style']['actions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV1AnalyticsLibrariesFileKeyStyleActionsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1AnalyticsLibrariesFileKeyStyleUsagesQueryKey(
  params: Parameters<typeof client.v1.analytics.libraries>[0],
  options: Parameters<
    ReturnType<typeof client.v1.analytics.libraries>['style']['usages']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/analytics/libraries/{file_key}/style/usages', params, keyArgs] as const
}

export function getV1AnalyticsLibrariesFileKeyStyleUsagesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.analytics.libraries>['style']['usages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.analytics.libraries>['style']['usages']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.analytics.libraries>[0],
  options: Parameters<
    ReturnType<typeof client.v1.analytics.libraries>['style']['usages']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.analytics.libraries>['style']['usages']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AnalyticsLibrariesFileKeyStyleUsagesQueryKey>
  >({
    queryKey: getV1AnalyticsLibrariesFileKeyStyleUsagesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.analytics
        .libraries(params)
        .style.usages.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1AnalyticsLibrariesFileKeyStyleUsages<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.analytics.libraries>['style']['usages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.analytics.libraries>['style']['usages']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.analytics.libraries>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.analytics.libraries>['style']['usages']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AnalyticsLibrariesFileKeyStyleUsagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.v1.analytics.libraries>['style']['usages']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV1AnalyticsLibrariesFileKeyStyleUsagesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1AnalyticsLibrariesFileKeyStyleUsages<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.analytics.libraries>['style']['usages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.analytics.libraries>['style']['usages']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.analytics.libraries>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.analytics.libraries>['style']['usages']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AnalyticsLibrariesFileKeyStyleUsagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.v1.analytics.libraries>['style']['usages']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV1AnalyticsLibrariesFileKeyStyleUsagesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1AnalyticsLibrariesFileKeyVariableActionsQueryKey(
  params: Parameters<typeof client.v1.analytics.libraries>[0],
  options: Parameters<
    ReturnType<typeof client.v1.analytics.libraries>['variable']['actions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/analytics/libraries/{file_key}/variable/actions', params, keyArgs] as const
}

export function getV1AnalyticsLibrariesFileKeyVariableActionsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.analytics.libraries>['variable']['actions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.analytics.libraries>['variable']['actions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.analytics.libraries>[0],
  options: Parameters<
    ReturnType<typeof client.v1.analytics.libraries>['variable']['actions']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.analytics.libraries>['variable']['actions']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AnalyticsLibrariesFileKeyVariableActionsQueryKey>
  >({
    queryKey: getV1AnalyticsLibrariesFileKeyVariableActionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.analytics
        .libraries(params)
        .variable.actions.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1AnalyticsLibrariesFileKeyVariableActions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.analytics.libraries>['variable']['actions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.analytics.libraries>['variable']['actions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.analytics.libraries>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v1.analytics.libraries>['variable']['actions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AnalyticsLibrariesFileKeyVariableActionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.v1.analytics.libraries>['variable']['actions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV1AnalyticsLibrariesFileKeyVariableActionsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1AnalyticsLibrariesFileKeyVariableActions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.analytics.libraries>['variable']['actions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.analytics.libraries>['variable']['actions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.analytics.libraries>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v1.analytics.libraries>['variable']['actions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AnalyticsLibrariesFileKeyVariableActionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.v1.analytics.libraries>['variable']['actions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV1AnalyticsLibrariesFileKeyVariableActionsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1AnalyticsLibrariesFileKeyVariableUsagesQueryKey(
  params: Parameters<typeof client.v1.analytics.libraries>[0],
  options: Parameters<
    ReturnType<typeof client.v1.analytics.libraries>['variable']['usages']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/analytics/libraries/{file_key}/variable/usages', params, keyArgs] as const
}

export function getV1AnalyticsLibrariesFileKeyVariableUsagesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.analytics.libraries>['variable']['usages']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.analytics.libraries>['variable']['usages']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.analytics.libraries>[0],
  options: Parameters<
    ReturnType<typeof client.v1.analytics.libraries>['variable']['usages']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.analytics.libraries>['variable']['usages']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AnalyticsLibrariesFileKeyVariableUsagesQueryKey>
  >({
    queryKey: getV1AnalyticsLibrariesFileKeyVariableUsagesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.analytics
        .libraries(params)
        .variable.usages.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1AnalyticsLibrariesFileKeyVariableUsages<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.analytics.libraries>['variable']['usages']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.analytics.libraries>['variable']['usages']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.analytics.libraries>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v1.analytics.libraries>['variable']['usages']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AnalyticsLibrariesFileKeyVariableUsagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.v1.analytics.libraries>['variable']['usages']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV1AnalyticsLibrariesFileKeyVariableUsagesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1AnalyticsLibrariesFileKeyVariableUsages<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.analytics.libraries>['variable']['usages']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.analytics.libraries>['variable']['usages']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.analytics.libraries>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v1.analytics.libraries>['variable']['usages']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AnalyticsLibrariesFileKeyVariableUsagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.v1.analytics.libraries>['variable']['usages']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV1AnalyticsLibrariesFileKeyVariableUsagesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1OembedQueryKey(options: Parameters<typeof client.v1.oembed.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/oembed', keyArgs] as const
}

export function getV1OembedQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.oembed.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.oembed.get>>['error'], null>,
>(options: Parameters<typeof client.v1.oembed.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.oembed.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1OembedQueryKey>
  >({
    queryKey: getV1OembedQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.oembed.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1Oembed<
  TData = Extract<Awaited<ReturnType<typeof client.v1.oembed.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.oembed.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.oembed.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1OembedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.oembed.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV1OembedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Oembed<
  TData = Extract<Awaited<ReturnType<typeof client.v1.oembed.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.oembed.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.oembed.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1OembedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.oembed.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV1OembedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
