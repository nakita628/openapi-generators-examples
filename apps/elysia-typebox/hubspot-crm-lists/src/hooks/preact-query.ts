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

export function getCrmKey() {
  return ['crm'] as const
}

export function getCrmLists202609QueryKey(
  options?: Parameters<(typeof client.crm.lists)['2026-09']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['crm', '/crm/lists/2026-09', keyArgs] as const
}

export function getCrmLists202609QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.crm.lists)['2026-09']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.crm.lists)['2026-09']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.crm.lists)['2026-09']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.crm.lists)['2026-09']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCrmLists202609QueryKey>
  >({
    queryKey: getCrmLists202609QueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.crm.lists['2026-09'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCrmLists202609<
  TData = Extract<
    Awaited<ReturnType<(typeof client.crm.lists)['2026-09']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.crm.lists)['2026-09']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.crm.lists)['2026-09']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmLists202609QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.crm.lists)['2026-09']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCrmLists202609QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCrmLists202609<
  TData = Extract<
    Awaited<ReturnType<(typeof client.crm.lists)['2026-09']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.crm.lists)['2026-09']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.crm.lists)['2026-09']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmLists202609QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.crm.lists)['2026-09']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCrmLists202609QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostCrmLists202609MutationKey() {
  return ['crm', '/crm/lists/2026-09', 'POST'] as const
}

export function getPostCrmLists202609MutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.crm.lists)['2026-09']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.crm.lists)['2026-09']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.crm.lists)['2026-09']['post']>[0]
      options?: Parameters<(typeof client.crm.lists)['2026-09']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCrmLists202609MutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.lists['2026-09'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCrmLists202609<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.crm.lists)['2026-09']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.crm.lists)['2026-09']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.crm.lists)['2026-09']['post']>[0]
          options?: Parameters<(typeof client.crm.lists)['2026-09']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCrmLists202609MutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCrmLists202609FoldersQueryKey(
  options?: Parameters<(typeof client.crm.lists)['2026-09']['folders']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['crm', '/crm/lists/2026-09/folders', keyArgs] as const
}

export function getCrmLists202609FoldersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.crm.lists)['2026-09']['folders']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.crm.lists)['2026-09']['folders']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.crm.lists)['2026-09']['folders']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.crm.lists)['2026-09']['folders']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCrmLists202609FoldersQueryKey>
  >({
    queryKey: getCrmLists202609FoldersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.crm.lists['2026-09'].folders.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCrmLists202609Folders<
  TData = Extract<
    Awaited<ReturnType<(typeof client.crm.lists)['2026-09']['folders']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.crm.lists)['2026-09']['folders']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.crm.lists)['2026-09']['folders']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmLists202609FoldersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.crm.lists)['2026-09']['folders']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCrmLists202609FoldersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCrmLists202609Folders<
  TData = Extract<
    Awaited<ReturnType<(typeof client.crm.lists)['2026-09']['folders']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.crm.lists)['2026-09']['folders']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.crm.lists)['2026-09']['folders']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmLists202609FoldersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.crm.lists)['2026-09']['folders']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCrmLists202609FoldersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostCrmLists202609FoldersMutationKey() {
  return ['crm', '/crm/lists/2026-09/folders', 'POST'] as const
}

export function getPostCrmLists202609FoldersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.crm.lists)['2026-09']['folders']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.crm.lists)['2026-09']['folders']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.crm.lists)['2026-09']['folders']['post']>[0]
      options?: Parameters<(typeof client.crm.lists)['2026-09']['folders']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCrmLists202609FoldersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.lists['2026-09'].folders.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCrmLists202609Folders<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.crm.lists)['2026-09']['folders']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.crm.lists)['2026-09']['folders']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.crm.lists)['2026-09']['folders']['post']>[0]
          options?: Parameters<(typeof client.crm.lists)['2026-09']['folders']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCrmLists202609FoldersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutCrmLists202609FoldersMoveListMutationKey() {
  return ['crm', '/crm/lists/2026-09/folders/move-list', 'PUT'] as const
}

export function getPutCrmLists202609FoldersMoveListMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.lists)['2026-09']['folders']['move-list']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.crm.lists)['2026-09']['folders']['move-list']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.crm.lists)['2026-09']['folders']['move-list']['put']>[0]
      options?: Parameters<(typeof client.crm.lists)['2026-09']['folders']['move-list']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCrmLists202609FoldersMoveListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.lists['2026-09'].folders['move-list'].put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutCrmLists202609FoldersMoveList<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.lists)['2026-09']['folders']['move-list']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.crm.lists)['2026-09']['folders']['move-list']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.crm.lists)['2026-09']['folders']['move-list']['put']>[0]
          options?: Parameters<
            (typeof client.crm.lists)['2026-09']['folders']['move-list']['put']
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
  const mutationDefaults = getPutCrmLists202609FoldersMoveListMutationOptions<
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

export function getDeleteCrmLists202609FoldersFolderIdMutationKey() {
  return ['crm', '/crm/lists/2026-09/folders/{folderId}', 'DELETE'] as const
}

export function getDeleteCrmLists202609FoldersFolderIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']['folders']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.crm.lists)['2026-09']['folders']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']['folders']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.crm.lists)['2026-09']['folders']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.crm.lists)['2026-09']['folders']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCrmLists202609FoldersFolderIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.lists['2026-09']
        .folders(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCrmLists202609FoldersFolderId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']['folders']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.crm.lists)['2026-09']['folders']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']['folders']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client.crm.lists)['2026-09']['folders']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.crm.lists)['2026-09']['folders']>['delete']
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
  const mutationDefaults = getDeleteCrmLists202609FoldersFolderIdMutationOptions<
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

export function getPutCrmLists202609FoldersFolderIdMoveNewParentFolderIdMutationKey() {
  return ['crm', '/crm/lists/2026-09/folders/{folderId}/move/{newParentFolderId}', 'PUT'] as const
}

export function getPutCrmLists202609FoldersFolderIdMoveNewParentFolderIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']['folders']>['move']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.crm.lists)['2026-09']['folders']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.lists)['2026-09']['folders']>['move']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']['folders']>['move']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']['folders']>['move']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']['folders']>['move']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCrmLists202609FoldersFolderIdMoveNewParentFolderIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.lists['2026-09']
        .folders(params)
        .move(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCrmLists202609FoldersFolderIdMoveNewParentFolderId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']['folders']>['move']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.crm.lists)['2026-09']['folders']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.lists)['2026-09']['folders']>['move']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']['folders']>['move']>['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']['folders']>['move']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']['folders']>['move']>['put']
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
  const mutationDefaults = getPutCrmLists202609FoldersFolderIdMoveNewParentFolderIdMutationOptions<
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

export function getPutCrmLists202609FoldersFolderIdRenameMutationKey() {
  return ['crm', '/crm/lists/2026-09/folders/{folderId}/rename', 'PUT'] as const
}

export function getPutCrmLists202609FoldersFolderIdRenameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']['folders']>['rename']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.crm.lists)['2026-09']['folders']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']['folders']>['rename']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client.crm.lists)['2026-09']['folders']>['rename']['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.crm.lists)['2026-09']['folders']>['rename']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCrmLists202609FoldersFolderIdRenameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.lists['2026-09']
        .folders(params)
        .rename.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCrmLists202609FoldersFolderIdRename<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']['folders']>['rename']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.crm.lists)['2026-09']['folders']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']['folders']>['rename']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client.crm.lists)['2026-09']['folders']>['rename']['put']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.crm.lists)['2026-09']['folders']>['rename']['put']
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
  const mutationDefaults = getPutCrmLists202609FoldersFolderIdRenameMutationOptions<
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

export function getCrmLists202609IdmappingQueryKey(
  options?: Parameters<(typeof client.crm.lists)['2026-09']['idmapping']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['crm', '/crm/lists/2026-09/idmapping', keyArgs] as const
}

export function getCrmLists202609IdmappingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.crm.lists)['2026-09']['idmapping']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.crm.lists)['2026-09']['idmapping']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.crm.lists)['2026-09']['idmapping']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.crm.lists)['2026-09']['idmapping']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCrmLists202609IdmappingQueryKey>
  >({
    queryKey: getCrmLists202609IdmappingQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.crm.lists['2026-09'].idmapping.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCrmLists202609Idmapping<
  TData = Extract<
    Awaited<ReturnType<(typeof client.crm.lists)['2026-09']['idmapping']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.crm.lists)['2026-09']['idmapping']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.crm.lists)['2026-09']['idmapping']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmLists202609IdmappingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.crm.lists)['2026-09']['idmapping']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCrmLists202609IdmappingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCrmLists202609Idmapping<
  TData = Extract<
    Awaited<ReturnType<(typeof client.crm.lists)['2026-09']['idmapping']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.crm.lists)['2026-09']['idmapping']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.crm.lists)['2026-09']['idmapping']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmLists202609IdmappingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.crm.lists)['2026-09']['idmapping']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCrmLists202609IdmappingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostCrmLists202609IdmappingMutationKey() {
  return ['crm', '/crm/lists/2026-09/idmapping', 'POST'] as const
}

export function getPostCrmLists202609IdmappingMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.crm.lists)['2026-09']['idmapping']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.crm.lists)['2026-09']['idmapping']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.crm.lists)['2026-09']['idmapping']['post']>[0]
      options?: Parameters<(typeof client.crm.lists)['2026-09']['idmapping']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCrmLists202609IdmappingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.lists['2026-09'].idmapping.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCrmLists202609Idmapping<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.crm.lists)['2026-09']['idmapping']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.crm.lists)['2026-09']['idmapping']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.crm.lists)['2026-09']['idmapping']['post']>[0]
          options?: Parameters<(typeof client.crm.lists)['2026-09']['idmapping']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCrmLists202609IdmappingMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCrmLists202609ObjectTypeIdObjectTypeIdNameListNameQueryKey(
  params: Parameters<(typeof client.crm.lists)['2026-09']['object-type-id']>[0],
  params2: Parameters<
    ReturnType<(typeof client.crm.lists)['2026-09']['object-type-id']>['name']
  >[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']['object-type-id']>['name']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'crm',
    '/crm/lists/2026-09/object-type-id/{objectTypeId}/name/{listName}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getCrmLists202609ObjectTypeIdObjectTypeIdNameListNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.crm.lists)['2026-09']['object-type-id']>['name']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.crm.lists)['2026-09']['object-type-id']>['name']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.lists)['2026-09']['object-type-id']>[0],
  params2: Parameters<
    ReturnType<(typeof client.crm.lists)['2026-09']['object-type-id']>['name']
  >[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']['object-type-id']>['name']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.crm.lists)['2026-09']['object-type-id']>['name']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCrmLists202609ObjectTypeIdObjectTypeIdNameListNameQueryKey>
  >({
    queryKey: getCrmLists202609ObjectTypeIdObjectTypeIdNameListNameQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.crm.lists['2026-09']
        ['object-type-id'](params)
        .name(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCrmLists202609ObjectTypeIdObjectTypeIdNameListName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.crm.lists)['2026-09']['object-type-id']>['name']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.crm.lists)['2026-09']['object-type-id']>['name']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.lists)['2026-09']['object-type-id']>[0],
  params2: Parameters<
    ReturnType<(typeof client.crm.lists)['2026-09']['object-type-id']>['name']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.crm.lists)['2026-09']['object-type-id']>['name']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmLists202609ObjectTypeIdObjectTypeIdNameListNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']['object-type-id']>['name']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCrmLists202609ObjectTypeIdObjectTypeIdNameListNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCrmLists202609ObjectTypeIdObjectTypeIdNameListName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.crm.lists)['2026-09']['object-type-id']>['name']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.crm.lists)['2026-09']['object-type-id']>['name']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.lists)['2026-09']['object-type-id']>[0],
  params2: Parameters<
    ReturnType<(typeof client.crm.lists)['2026-09']['object-type-id']>['name']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.crm.lists)['2026-09']['object-type-id']>['name']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmLists202609ObjectTypeIdObjectTypeIdNameListNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']['object-type-id']>['name']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCrmLists202609ObjectTypeIdObjectTypeIdNameListNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostCrmLists202609RecordsMembershipsBatchReadMutationKey() {
  return ['crm', '/crm/lists/2026-09/records/memberships/batch/read', 'POST'] as const
}

export function getPostCrmLists202609RecordsMembershipsBatchReadMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.crm.lists)['2026-09']['records']['memberships']['batch']['read']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.crm.lists)['2026-09']['records']['memberships']['batch']['read']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.crm.lists)['2026-09']['records']['memberships']['batch']['read']['post']
      >[0]
      options?: Parameters<
        (typeof client.crm.lists)['2026-09']['records']['memberships']['batch']['read']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCrmLists202609RecordsMembershipsBatchReadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.lists['2026-09'].records.memberships.batch.read.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostCrmLists202609RecordsMembershipsBatchRead<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.crm.lists)['2026-09']['records']['memberships']['batch']['read']['post']
      >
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
              (typeof client.crm.lists)['2026-09']['records']['memberships']['batch']['read']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.crm.lists)['2026-09']['records']['memberships']['batch']['read']['post']
          >[0]
          options?: Parameters<
            (typeof client.crm.lists)['2026-09']['records']['memberships']['batch']['read']['post']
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
  const mutationDefaults = getPostCrmLists202609RecordsMembershipsBatchReadMutationOptions<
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

export function getCrmLists202609RecordsObjectTypeIdRecordIdMembershipsQueryKey(
  params: Parameters<(typeof client.crm.lists)['2026-09']['records']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.lists)['2026-09']['records']>>[0],
) {
  return [
    'crm',
    '/crm/lists/2026-09/records/{objectTypeId}/{recordId}/memberships',
    params,
    params2,
  ] as const
}

export function getCrmLists202609RecordsObjectTypeIdRecordIdMembershipsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.crm.lists)['2026-09']['records']>
        >['memberships']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.crm.lists)['2026-09']['records']>
        >['memberships']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.lists)['2026-09']['records']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.lists)['2026-09']['records']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']['records']>>['memberships']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.crm.lists)['2026-09']['records']>
          >['memberships']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCrmLists202609RecordsObjectTypeIdRecordIdMembershipsQueryKey>
  >({
    queryKey: getCrmLists202609RecordsObjectTypeIdRecordIdMembershipsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.crm.lists['2026-09']
        .records(params)(params2)
        .memberships.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCrmLists202609RecordsObjectTypeIdRecordIdMemberships<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.crm.lists)['2026-09']['records']>
        >['memberships']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.crm.lists)['2026-09']['records']>
        >['memberships']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.lists)['2026-09']['records']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.lists)['2026-09']['records']>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.crm.lists)['2026-09']['records']>
              >['memberships']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmLists202609RecordsObjectTypeIdRecordIdMembershipsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']['records']>>['memberships']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCrmLists202609RecordsObjectTypeIdRecordIdMembershipsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCrmLists202609RecordsObjectTypeIdRecordIdMemberships<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.crm.lists)['2026-09']['records']>
        >['memberships']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.crm.lists)['2026-09']['records']>
        >['memberships']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.lists)['2026-09']['records']>[0],
  params2: Parameters<ReturnType<(typeof client.crm.lists)['2026-09']['records']>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.crm.lists)['2026-09']['records']>
              >['memberships']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmLists202609RecordsObjectTypeIdRecordIdMembershipsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']['records']>>['memberships']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCrmLists202609RecordsObjectTypeIdRecordIdMembershipsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostCrmLists202609SearchMutationKey() {
  return ['crm', '/crm/lists/2026-09/search', 'POST'] as const
}

export function getPostCrmLists202609SearchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.crm.lists)['2026-09']['search']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.crm.lists)['2026-09']['search']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.crm.lists)['2026-09']['search']['post']>[0]
      options?: Parameters<(typeof client.crm.lists)['2026-09']['search']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCrmLists202609SearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.lists['2026-09'].search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCrmLists202609Search<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.crm.lists)['2026-09']['search']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.crm.lists)['2026-09']['search']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.crm.lists)['2026-09']['search']['post']>[0]
          options?: Parameters<(typeof client.crm.lists)['2026-09']['search']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCrmLists202609SearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCrmLists202609ListIdQueryKey(
  params: Parameters<(typeof client.crm.lists)['2026-09']>[0],
  options?: Parameters<ReturnType<(typeof client.crm.lists)['2026-09']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['crm', '/crm/lists/2026-09/{listId}', params, keyArgs] as const
}

export function getCrmLists202609ListIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.lists)['2026-09']>[0],
  options?: Parameters<ReturnType<(typeof client.crm.lists)['2026-09']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCrmLists202609ListIdQueryKey>
  >({
    queryKey: getCrmLists202609ListIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.crm.lists['2026-09'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCrmLists202609ListId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.lists)['2026-09']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmLists202609ListIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.crm.lists)['2026-09']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCrmLists202609ListIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCrmLists202609ListId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.lists)['2026-09']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmLists202609ListIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.crm.lists)['2026-09']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCrmLists202609ListIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteCrmLists202609ListIdMutationKey() {
  return ['crm', '/crm/lists/2026-09/{listId}', 'DELETE'] as const
}

export function getDeleteCrmLists202609ListIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.crm.lists)['2026-09']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.crm.lists)['2026-09']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.crm.lists)['2026-09']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCrmLists202609ListIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.lists['2026-09'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCrmLists202609ListId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.crm.lists)['2026-09']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.crm.lists)['2026-09']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client.crm.lists)['2026-09']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteCrmLists202609ListIdMutationOptions<TError, TOnMutateResult>(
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

export function getCrmLists202609ListIdMembershipsQueryKey(
  params: Parameters<(typeof client.crm.lists)['2026-09']>[0],
  options?: Parameters<ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['crm', '/crm/lists/2026-09/{listId}/memberships', params, keyArgs] as const
}

export function getCrmLists202609ListIdMembershipsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.lists)['2026-09']>[0],
  options?: Parameters<ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCrmLists202609ListIdMembershipsQueryKey>
  >({
    queryKey: getCrmLists202609ListIdMembershipsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.crm.lists['2026-09'](params).memberships.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCrmLists202609ListIdMemberships<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.lists)['2026-09']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmLists202609ListIdMembershipsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCrmLists202609ListIdMembershipsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCrmLists202609ListIdMemberships<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.lists)['2026-09']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmLists202609ListIdMembershipsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCrmLists202609ListIdMembershipsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteCrmLists202609ListIdMembershipsMutationKey() {
  return ['crm', '/crm/lists/2026-09/{listId}/memberships', 'DELETE'] as const
}

export function getDeleteCrmLists202609ListIdMembershipsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.crm.lists)['2026-09']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCrmLists202609ListIdMembershipsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.lists['2026-09'](params).memberships.delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCrmLists202609ListIdMemberships<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.crm.lists)['2026-09']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['delete']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['delete']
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
  const mutationDefaults = getDeleteCrmLists202609ListIdMembershipsMutationOptions<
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

export function getPutCrmLists202609ListIdMembershipsAddMutationKey() {
  return ['crm', '/crm/lists/2026-09/{listId}/memberships/add', 'PUT'] as const
}

export function getPutCrmLists202609ListIdMembershipsAddMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['add']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.crm.lists)['2026-09']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['add']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['add']['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['add']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCrmLists202609ListIdMembershipsAddMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.lists['2026-09'](params).memberships.add.put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutCrmLists202609ListIdMembershipsAdd<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['add']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.crm.lists)['2026-09']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['add']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['add']['put']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['add']['put']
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
  const mutationDefaults = getPutCrmLists202609ListIdMembershipsAddMutationOptions<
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

export function getPutCrmLists202609ListIdMembershipsAddAndRemoveMutationKey() {
  return ['crm', '/crm/lists/2026-09/{listId}/memberships/add-and-remove', 'PUT'] as const
}

export function getPutCrmLists202609ListIdMembershipsAddAndRemoveMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['add-and-remove']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.crm.lists)['2026-09']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['add-and-remove']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['add-and-remove']['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['add-and-remove']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCrmLists202609ListIdMembershipsAddAndRemoveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.lists['2026-09'](params).memberships[
        'add-and-remove'
      ].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCrmLists202609ListIdMembershipsAddAndRemove<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['add-and-remove']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.crm.lists)['2026-09']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.crm.lists)['2026-09']
              >['memberships']['add-and-remove']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['add-and-remove']['put']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['add-and-remove']['put']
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
  const mutationDefaults = getPutCrmLists202609ListIdMembershipsAddAndRemoveMutationOptions<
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

export function getPutCrmLists202609ListIdMembershipsAddFromSourceListIdMutationKey() {
  return ['crm', '/crm/lists/2026-09/{listId}/memberships/add-from/{sourceListId}', 'PUT'] as const
}

export function getPutCrmLists202609ListIdMembershipsAddFromSourceListIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['add-from']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.crm.lists)['2026-09']>[0],
  params2: Parameters<
    ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['add-from']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['add-from']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['add-from']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['add-from']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCrmLists202609ListIdMembershipsAddFromSourceListIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.lists['2026-09'](params)
        .memberships['add-from'](params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCrmLists202609ListIdMembershipsAddFromSourceListId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['add-from']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.crm.lists)['2026-09']>[0],
  params2: Parameters<
    ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['add-from']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['add-from']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['add-from']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['add-from']
            >['put']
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
  const mutationDefaults = getPutCrmLists202609ListIdMembershipsAddFromSourceListIdMutationOptions<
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

export function getCrmLists202609ListIdMembershipsJoinOrderQueryKey(
  params: Parameters<(typeof client.crm.lists)['2026-09']>[0],
  options?: Parameters<
    ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['join-order']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['crm', '/crm/lists/2026-09/{listId}/memberships/join-order', params, keyArgs] as const
}

export function getCrmLists202609ListIdMembershipsJoinOrderQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['join-order']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['join-order']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.lists)['2026-09']>[0],
  options?: Parameters<
    ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['join-order']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['join-order']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCrmLists202609ListIdMembershipsJoinOrderQueryKey>
  >({
    queryKey: getCrmLists202609ListIdMembershipsJoinOrderQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.crm.lists['2026-09'](params).memberships[
        'join-order'
      ].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCrmLists202609ListIdMembershipsJoinOrder<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['join-order']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['join-order']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.lists)['2026-09']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['join-order']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmLists202609ListIdMembershipsJoinOrderQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['join-order']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCrmLists202609ListIdMembershipsJoinOrderQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCrmLists202609ListIdMembershipsJoinOrder<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['join-order']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['join-order']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.lists)['2026-09']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['join-order']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmLists202609ListIdMembershipsJoinOrderQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['join-order']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCrmLists202609ListIdMembershipsJoinOrderQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutCrmLists202609ListIdMembershipsRemoveMutationKey() {
  return ['crm', '/crm/lists/2026-09/{listId}/memberships/remove', 'PUT'] as const
}

export function getPutCrmLists202609ListIdMembershipsRemoveMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['remove']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.crm.lists)['2026-09']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['remove']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['remove']['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['remove']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCrmLists202609ListIdMembershipsRemoveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.lists['2026-09'](params).memberships.remove.put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutCrmLists202609ListIdMembershipsRemove<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['remove']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.crm.lists)['2026-09']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['remove']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['remove']['put']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.crm.lists)['2026-09']>['memberships']['remove']['put']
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
  const mutationDefaults = getPutCrmLists202609ListIdMembershipsRemoveMutationOptions<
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

export function getPutCrmLists202609ListIdRestoreMutationKey() {
  return ['crm', '/crm/lists/2026-09/{listId}/restore', 'PUT'] as const
}

export function getPutCrmLists202609ListIdRestoreMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']>['restore']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.crm.lists)['2026-09']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']>['restore']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.crm.lists)['2026-09']>['restore']['put']>[0]
      options?: Parameters<ReturnType<(typeof client.crm.lists)['2026-09']>['restore']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCrmLists202609ListIdRestoreMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.lists['2026-09'](params).restore.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCrmLists202609ListIdRestore<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']>['restore']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.crm.lists)['2026-09']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']>['restore']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.crm.lists)['2026-09']>['restore']['put']>[0]
          options?: Parameters<
            ReturnType<(typeof client.crm.lists)['2026-09']>['restore']['put']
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
  const mutationDefaults = getPutCrmLists202609ListIdRestoreMutationOptions<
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

export function getCrmLists202609ListIdScheduleConversionQueryKey(
  params: Parameters<(typeof client.crm.lists)['2026-09']>[0],
) {
  return ['crm', '/crm/lists/2026-09/{listId}/schedule-conversion', params] as const
}

export function getCrmLists202609ListIdScheduleConversionQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']>['schedule-conversion']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']>['schedule-conversion']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.lists)['2026-09']>[0],
  options?: Parameters<
    ReturnType<(typeof client.crm.lists)['2026-09']>['schedule-conversion']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']>['schedule-conversion']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCrmLists202609ListIdScheduleConversionQueryKey>
  >({
    queryKey: getCrmLists202609ListIdScheduleConversionQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.crm.lists['2026-09'](params)['schedule-conversion'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCrmLists202609ListIdScheduleConversion<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']>['schedule-conversion']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']>['schedule-conversion']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.lists)['2026-09']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.crm.lists)['2026-09']>['schedule-conversion']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmLists202609ListIdScheduleConversionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.crm.lists)['2026-09']>['schedule-conversion']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCrmLists202609ListIdScheduleConversionQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCrmLists202609ListIdScheduleConversion<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']>['schedule-conversion']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']>['schedule-conversion']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.lists)['2026-09']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.crm.lists)['2026-09']>['schedule-conversion']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmLists202609ListIdScheduleConversionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.crm.lists)['2026-09']>['schedule-conversion']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCrmLists202609ListIdScheduleConversionQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutCrmLists202609ListIdScheduleConversionMutationKey() {
  return ['crm', '/crm/lists/2026-09/{listId}/schedule-conversion', 'PUT'] as const
}

export function getPutCrmLists202609ListIdScheduleConversionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']>['schedule-conversion']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.crm.lists)['2026-09']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']>['schedule-conversion']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.crm.lists)['2026-09']>['schedule-conversion']['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.crm.lists)['2026-09']>['schedule-conversion']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCrmLists202609ListIdScheduleConversionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.lists['2026-09'](params)['schedule-conversion'].put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutCrmLists202609ListIdScheduleConversion<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']>['schedule-conversion']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.crm.lists)['2026-09']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.crm.lists)['2026-09']>['schedule-conversion']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.crm.lists)['2026-09']>['schedule-conversion']['put']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.crm.lists)['2026-09']>['schedule-conversion']['put']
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
  const mutationDefaults = getPutCrmLists202609ListIdScheduleConversionMutationOptions<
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

export function getDeleteCrmLists202609ListIdScheduleConversionMutationKey() {
  return ['crm', '/crm/lists/2026-09/{listId}/schedule-conversion', 'DELETE'] as const
}

export function getDeleteCrmLists202609ListIdScheduleConversionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']>['schedule-conversion']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.crm.lists)['2026-09']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.crm.lists)['2026-09']>['schedule-conversion']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client.crm.lists)['2026-09']>['schedule-conversion']['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.crm.lists)['2026-09']>['schedule-conversion']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCrmLists202609ListIdScheduleConversionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.lists['2026-09'](params)[
        'schedule-conversion'
      ].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCrmLists202609ListIdScheduleConversion<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']>['schedule-conversion']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.crm.lists)['2026-09']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.crm.lists)['2026-09']>['schedule-conversion']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client.crm.lists)['2026-09']>['schedule-conversion']['delete']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.crm.lists)['2026-09']>['schedule-conversion']['delete']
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
  const mutationDefaults = getDeleteCrmLists202609ListIdScheduleConversionMutationOptions<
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

export function getCrmLists202609ListIdSizeAndEditsHistoryBetweenQueryKey(
  params: Parameters<(typeof client.crm.lists)['2026-09']>[0],
  options?: Parameters<
    ReturnType<(typeof client.crm.lists)['2026-09']>['size-and-edits-history']['between']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'crm',
    '/crm/lists/2026-09/{listId}/size-and-edits-history/between',
    params,
    keyArgs,
  ] as const
}

export function getCrmLists202609ListIdSizeAndEditsHistoryBetweenQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.crm.lists)['2026-09']>['size-and-edits-history']['between']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.crm.lists)['2026-09']>['size-and-edits-history']['between']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.lists)['2026-09']>[0],
  options?: Parameters<
    ReturnType<(typeof client.crm.lists)['2026-09']>['size-and-edits-history']['between']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.crm.lists)['2026-09']
          >['size-and-edits-history']['between']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCrmLists202609ListIdSizeAndEditsHistoryBetweenQueryKey>
  >({
    queryKey: getCrmLists202609ListIdSizeAndEditsHistoryBetweenQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.crm.lists['2026-09'](params)[
        'size-and-edits-history'
      ].between.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCrmLists202609ListIdSizeAndEditsHistoryBetween<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.crm.lists)['2026-09']>['size-and-edits-history']['between']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.crm.lists)['2026-09']>['size-and-edits-history']['between']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.lists)['2026-09']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.crm.lists)['2026-09']
              >['size-and-edits-history']['between']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmLists202609ListIdSizeAndEditsHistoryBetweenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.crm.lists)['2026-09']>['size-and-edits-history']['between']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCrmLists202609ListIdSizeAndEditsHistoryBetweenQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCrmLists202609ListIdSizeAndEditsHistoryBetween<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.crm.lists)['2026-09']>['size-and-edits-history']['between']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.crm.lists)['2026-09']>['size-and-edits-history']['between']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.lists)['2026-09']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.crm.lists)['2026-09']
              >['size-and-edits-history']['between']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmLists202609ListIdSizeAndEditsHistoryBetweenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.crm.lists)['2026-09']>['size-and-edits-history']['between']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCrmLists202609ListIdSizeAndEditsHistoryBetweenQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutCrmLists202609ListIdUpdateListFiltersMutationKey() {
  return ['crm', '/crm/lists/2026-09/{listId}/update-list-filters', 'PUT'] as const
}

export function getPutCrmLists202609ListIdUpdateListFiltersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']>['update-list-filters']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.crm.lists)['2026-09']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']>['update-list-filters']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.crm.lists)['2026-09']>['update-list-filters']['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.crm.lists)['2026-09']>['update-list-filters']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCrmLists202609ListIdUpdateListFiltersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.lists['2026-09'](params)['update-list-filters'].put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutCrmLists202609ListIdUpdateListFilters<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']>['update-list-filters']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.crm.lists)['2026-09']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.crm.lists)['2026-09']>['update-list-filters']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.crm.lists)['2026-09']>['update-list-filters']['put']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.crm.lists)['2026-09']>['update-list-filters']['put']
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
  const mutationDefaults = getPutCrmLists202609ListIdUpdateListFiltersMutationOptions<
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

export function getPutCrmLists202609ListIdUpdateListNameMutationKey() {
  return ['crm', '/crm/lists/2026-09/{listId}/update-list-name', 'PUT'] as const
}

export function getPutCrmLists202609ListIdUpdateListNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']>['update-list-name']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.crm.lists)['2026-09']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']>['update-list-name']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client.crm.lists)['2026-09']>['update-list-name']['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.crm.lists)['2026-09']>['update-list-name']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCrmLists202609ListIdUpdateListNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.lists['2026-09'](params)['update-list-name'].put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutCrmLists202609ListIdUpdateListName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']>['update-list-name']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.crm.lists)['2026-09']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.crm.lists)['2026-09']>['update-list-name']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client.crm.lists)['2026-09']>['update-list-name']['put']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.crm.lists)['2026-09']>['update-list-name']['put']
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
  const mutationDefaults = getPutCrmLists202609ListIdUpdateListNameMutationOptions<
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
