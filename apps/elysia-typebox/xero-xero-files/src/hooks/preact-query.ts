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

export function getAssociationsKey() {
  return ['Associations'] as const
}

export function getFilesKey() {
  return ['Files'] as const
}

export function getFoldersKey() {
  return ['Folders'] as const
}

export function getInboxKey() {
  return ['Inbox'] as const
}

export function getFilesQueryKey(options?: Parameters<typeof client.Files.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Files', '/Files', keyArgs] as const
}

export function getFilesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.Files.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Files.get>>['error'], null>,
>(options?: Parameters<typeof client.Files.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Files.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFilesQueryKey>
  >({
    queryKey: getFilesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Files.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFiles<
  TData = Extract<Awaited<ReturnType<typeof client.Files.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Files.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.Files.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Files.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFilesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFiles<
  TData = Extract<Awaited<ReturnType<typeof client.Files.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Files.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.Files.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Files.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFilesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostFilesMutationKey() {
  return ['Files', '/Files', 'POST'] as const
}

export function getPostFilesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.Files.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.Files.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.Files.post>[0]
      options?: Parameters<typeof client.Files.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFilesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Files.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFiles<
  TError = Exclude<Awaited<ReturnType<typeof client.Files.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.Files.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.Files.post>[0]
          options?: Parameters<typeof client.Files.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFilesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getFilesFileIdQueryKey(params: Parameters<typeof client.Files>[0]) {
  return ['Files', '/Files/{FileId}', params] as const
}

export function getFilesFileIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Files>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Files>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Files>[0],
  options?: Parameters<ReturnType<typeof client.Files>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.Files>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFilesFileIdQueryKey>
  >({
    queryKey: getFilesFileIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Files(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useFilesFileId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Files>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Files>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Files>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Files>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFilesFileIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Files>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFilesFileIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFilesFileId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Files>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Files>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Files>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Files>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFilesFileIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Files>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFilesFileIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutFilesFileIdMutationKey() {
  return ['Files', '/Files/{FileId}', 'PUT'] as const
}

export function getPutFilesFileIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Files>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.Files>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.Files>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.Files>['put']>[0]
      options?: Parameters<ReturnType<typeof client.Files>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutFilesFileIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Files(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutFilesFileId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Files>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Files>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Files>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.Files>['put']>[0]
          options?: Parameters<ReturnType<typeof client.Files>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutFilesFileIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteFilesFileIdMutationKey() {
  return ['Files', '/Files/{FileId}', 'DELETE'] as const
}

export function getDeleteFilesFileIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Files>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.Files>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Files>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.Files>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.Files>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteFilesFileIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Files(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteFilesFileId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Files>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Files>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Files>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.Files>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.Files>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteFilesFileIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostFilesFolderIdMutationKey() {
  return ['Files', '/Files/{FolderId}', 'POST'] as const
}

export function getPostFilesFolderIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Files>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.Files>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.Files>['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.Files>['post']>[0]
      options?: Parameters<ReturnType<typeof client.Files>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFilesFolderIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Files(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFilesFolderId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Files>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Files>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Files>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.Files>['post']>[0]
          options?: Parameters<ReturnType<typeof client.Files>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFilesFolderIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getFilesFileIdContentQueryKey(params: Parameters<typeof client.Files>[0]) {
  return ['Files', '/Files/{FileId}/Content', params] as const
}

export function getFilesFileIdContentQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Files>['Content']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Files>['Content']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Files>[0],
  options?: Parameters<ReturnType<typeof client.Files>['Content']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Files>['Content']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFilesFileIdContentQueryKey>
  >({
    queryKey: getFilesFileIdContentQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Files(params)
        .Content.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useFilesFileIdContent<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Files>['Content']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Files>['Content']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Files>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Files>['Content']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFilesFileIdContentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Files>['Content']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFilesFileIdContentQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFilesFileIdContent<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Files>['Content']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Files>['Content']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Files>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Files>['Content']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFilesFileIdContentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Files>['Content']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFilesFileIdContentQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getFilesFileIdAssociationsQueryKey(params: Parameters<typeof client.Files>[0]) {
  return ['Files', '/Files/{FileId}/Associations', params] as const
}

export function getFilesFileIdAssociationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Files>['Associations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Files>['Associations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Files>[0],
  options?: Parameters<ReturnType<typeof client.Files>['Associations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Files>['Associations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFilesFileIdAssociationsQueryKey>
  >({
    queryKey: getFilesFileIdAssociationsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Files(params)
        .Associations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useFilesFileIdAssociations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Files>['Associations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Files>['Associations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Files>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Files>['Associations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFilesFileIdAssociationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Files>['Associations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getFilesFileIdAssociationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFilesFileIdAssociations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Files>['Associations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Files>['Associations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Files>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Files>['Associations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFilesFileIdAssociationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Files>['Associations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFilesFileIdAssociationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostFilesFileIdAssociationsMutationKey() {
  return ['Files', '/Files/{FileId}/Associations', 'POST'] as const
}

export function getPostFilesFileIdAssociationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Files>['Associations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.Files>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Files>['Associations']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.Files>['Associations']['post']>[0]
      options?: Parameters<ReturnType<typeof client.Files>['Associations']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFilesFileIdAssociationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Files(params).Associations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFilesFileIdAssociations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Files>['Associations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Files>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Files>['Associations']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.Files>['Associations']['post']>[0]
          options?: Parameters<ReturnType<typeof client.Files>['Associations']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFilesFileIdAssociationsMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteFilesFileIdAssociationsObjectIdMutationKey() {
  return ['Files', '/Files/{FileId}/Associations/{ObjectId}', 'DELETE'] as const
}

export function getDeleteFilesFileIdAssociationsObjectIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Files>['Associations']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Files>[0],
  params2: Parameters<ReturnType<typeof client.Files>['Associations']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.Files>['Associations']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.Files>['Associations']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.Files>['Associations']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteFilesFileIdAssociationsObjectIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Files(params).Associations(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteFilesFileIdAssociationsObjectId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Files>['Associations']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Files>[0],
  params2: Parameters<ReturnType<typeof client.Files>['Associations']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.Files>['Associations']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.Files>['Associations']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.Files>['Associations']>['delete']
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
  const mutationDefaults = getDeleteFilesFileIdAssociationsObjectIdMutationOptions<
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

export function getAssociationsObjectIdQueryKey(
  params: Parameters<typeof client.Associations>[0],
  options?: Parameters<ReturnType<typeof client.Associations>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Associations', '/Associations/{ObjectId}', params, keyArgs] as const
}

export function getAssociationsObjectIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Associations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Associations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Associations>[0],
  options?: Parameters<ReturnType<typeof client.Associations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Associations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAssociationsObjectIdQueryKey>
  >({
    queryKey: getAssociationsObjectIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Associations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAssociationsObjectId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Associations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Associations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Associations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Associations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAssociationsObjectIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Associations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAssociationsObjectIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAssociationsObjectId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Associations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Associations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Associations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Associations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAssociationsObjectIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Associations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAssociationsObjectIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAssociationsCountQueryKey(
  options: Parameters<typeof client.Associations.Count.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Associations', '/Associations/Count', keyArgs] as const
}

export function getAssociationsCountQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.Associations.Count.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Associations.Count.get>>['error'], null>,
>(options: Parameters<typeof client.Associations.Count.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Associations.Count.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAssociationsCountQueryKey>
  >({
    queryKey: getAssociationsCountQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Associations.Count.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAssociationsCount<
  TData = Extract<
    Awaited<ReturnType<typeof client.Associations.Count.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Associations.Count.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.Associations.Count.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAssociationsCountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.Associations.Count.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getAssociationsCountQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAssociationsCount<
  TData = Extract<
    Awaited<ReturnType<typeof client.Associations.Count.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Associations.Count.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.Associations.Count.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAssociationsCountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.Associations.Count.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getAssociationsCountQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getFoldersQueryKey(options?: Parameters<typeof client.Folders.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Folders', '/Folders', keyArgs] as const
}

export function getFoldersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.Folders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Folders.get>>['error'], null>,
>(options?: Parameters<typeof client.Folders.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Folders.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFoldersQueryKey>
  >({
    queryKey: getFoldersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Folders.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFolders<
  TData = Extract<Awaited<ReturnType<typeof client.Folders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Folders.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.Folders.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFoldersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Folders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFoldersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFolders<
  TData = Extract<Awaited<ReturnType<typeof client.Folders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Folders.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.Folders.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFoldersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Folders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFoldersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostFoldersMutationKey() {
  return ['Folders', '/Folders', 'POST'] as const
}

export function getPostFoldersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.Folders.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.Folders.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.Folders.post>[0]
      options?: Parameters<typeof client.Folders.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFoldersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Folders.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFolders<
  TError = Exclude<Awaited<ReturnType<typeof client.Folders.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.Folders.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.Folders.post>[0]
          options?: Parameters<typeof client.Folders.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFoldersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getFoldersFolderIdQueryKey(params: Parameters<typeof client.Folders>[0]) {
  return ['Folders', '/Folders/{FolderId}', params] as const
}

export function getFoldersFolderIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Folders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Folders>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Folders>[0],
  options?: Parameters<ReturnType<typeof client.Folders>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.Folders>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFoldersFolderIdQueryKey>
  >({
    queryKey: getFoldersFolderIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Folders(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useFoldersFolderId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Folders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Folders>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Folders>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Folders>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFoldersFolderIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Folders>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFoldersFolderIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFoldersFolderId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Folders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Folders>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Folders>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Folders>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFoldersFolderIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Folders>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFoldersFolderIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutFoldersFolderIdMutationKey() {
  return ['Folders', '/Folders/{FolderId}', 'PUT'] as const
}

export function getPutFoldersFolderIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Folders>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.Folders>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.Folders>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.Folders>['put']>[0]
      options?: Parameters<ReturnType<typeof client.Folders>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutFoldersFolderIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Folders(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutFoldersFolderId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Folders>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Folders>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Folders>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.Folders>['put']>[0]
          options?: Parameters<ReturnType<typeof client.Folders>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutFoldersFolderIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteFoldersFolderIdMutationKey() {
  return ['Folders', '/Folders/{FolderId}', 'DELETE'] as const
}

export function getDeleteFoldersFolderIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Folders>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.Folders>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Folders>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.Folders>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.Folders>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteFoldersFolderIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Folders(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteFoldersFolderId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Folders>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Folders>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Folders>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.Folders>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.Folders>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteFoldersFolderIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getInboxQueryKey() {
  return ['Inbox', '/Inbox'] as const
}

export function getInboxQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.Inbox.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Inbox.get>>['error'], null>,
>(options?: Parameters<typeof client.Inbox.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Inbox.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getInboxQueryKey>
  >({
    queryKey: getInboxQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Inbox.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useInbox<
  TData = Extract<Awaited<ReturnType<typeof client.Inbox.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Inbox.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.Inbox.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getInboxQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Inbox.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getInboxQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseInbox<
  TData = Extract<Awaited<ReturnType<typeof client.Inbox.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Inbox.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.Inbox.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getInboxQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Inbox.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getInboxQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
