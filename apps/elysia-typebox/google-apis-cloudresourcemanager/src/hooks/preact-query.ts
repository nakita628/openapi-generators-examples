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

export function getV3Key() {
  return ['v3'] as const
}

export function getV3EffectiveTagsQueryKey(
  options?: Parameters<typeof client.v3.effectiveTags.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/effectiveTags', keyArgs] as const
}

export function getV3EffectiveTagsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v3.effectiveTags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.effectiveTags.get>>['error'], null>,
>(options?: Parameters<typeof client.v3.effectiveTags.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v3.effectiveTags.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV3EffectiveTagsQueryKey>
  >({
    queryKey: getV3EffectiveTagsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3.effectiveTags.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV3EffectiveTags<
  TData = Extract<Awaited<ReturnType<typeof client.v3.effectiveTags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.effectiveTags.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v3.effectiveTags.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV3EffectiveTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.effectiveTags.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV3EffectiveTagsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV3EffectiveTags<
  TData = Extract<Awaited<ReturnType<typeof client.v3.effectiveTags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.effectiveTags.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v3.effectiveTags.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV3EffectiveTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.effectiveTags.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV3EffectiveTagsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV3FoldersQueryKey(options?: Parameters<typeof client.v3.folders.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/folders', keyArgs] as const
}

export function getV3FoldersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v3.folders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.folders.get>>['error'], null>,
>(options?: Parameters<typeof client.v3.folders.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v3.folders.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV3FoldersQueryKey>
  >({
    queryKey: getV3FoldersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3.folders.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV3Folders<
  TData = Extract<Awaited<ReturnType<typeof client.v3.folders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.folders.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v3.folders.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV3FoldersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.folders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV3FoldersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV3Folders<
  TData = Extract<Awaited<ReturnType<typeof client.v3.folders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.folders.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v3.folders.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV3FoldersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.folders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV3FoldersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV3FoldersMutationKey() {
  return ['v3', '/v3/folders', 'POST'] as const
}

export function getPostV3FoldersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v3.folders.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v3.folders.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v3.folders.post>[0]
      options?: Parameters<typeof client.v3.folders.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3FoldersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3.folders.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV3Folders<
  TError = Exclude<Awaited<ReturnType<typeof client.v3.folders.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v3.folders.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v3.folders.post>[0]
          options?: Parameters<typeof client.v3.folders.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV3FoldersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV3FoldersSearchQueryKey(
  options?: Parameters<(typeof client.v3)['folders:search']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/folders:search', keyArgs] as const
}

export function getV3FoldersSearchQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v3)['folders:search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.v3)['folders:search']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.v3)['folders:search']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v3)['folders:search']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3FoldersSearchQueryKey>
  >({
    queryKey: getV3FoldersSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3['folders:search'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV3FoldersSearch<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v3)['folders:search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.v3)['folders:search']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v3)['folders:search']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3FoldersSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v3)['folders:search']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV3FoldersSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV3FoldersSearch<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v3)['folders:search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.v3)['folders:search']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v3)['folders:search']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3FoldersSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v3)['folders:search']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV3FoldersSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV3LiensQueryKey(options?: Parameters<typeof client.v3.liens.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/liens', keyArgs] as const
}

export function getV3LiensQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v3.liens.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.liens.get>>['error'], null>,
>(options?: Parameters<typeof client.v3.liens.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v3.liens.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV3LiensQueryKey>
  >({
    queryKey: getV3LiensQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3.liens.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV3Liens<
  TData = Extract<Awaited<ReturnType<typeof client.v3.liens.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.liens.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v3.liens.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV3LiensQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.liens.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV3LiensQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV3Liens<
  TData = Extract<Awaited<ReturnType<typeof client.v3.liens.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.liens.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v3.liens.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV3LiensQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.liens.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV3LiensQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV3LiensMutationKey() {
  return ['v3', '/v3/liens', 'POST'] as const
}

export function getPostV3LiensMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v3.liens.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v3.liens.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v3.liens.post>[0]
      options?: Parameters<typeof client.v3.liens.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3LiensMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3.liens.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV3Liens<
  TError = Exclude<Awaited<ReturnType<typeof client.v3.liens.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v3.liens.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v3.liens.post>[0]
          options?: Parameters<typeof client.v3.liens.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV3LiensMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV3OrganizationsSearchQueryKey(
  options?: Parameters<(typeof client.v3)['organizations:search']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/organizations:search', keyArgs] as const
}

export function getV3OrganizationsSearchQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v3)['organizations:search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v3)['organizations:search']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.v3)['organizations:search']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v3)['organizations:search']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3OrganizationsSearchQueryKey>
  >({
    queryKey: getV3OrganizationsSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3['organizations:search'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV3OrganizationsSearch<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v3)['organizations:search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v3)['organizations:search']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v3)['organizations:search']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3OrganizationsSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v3)['organizations:search']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV3OrganizationsSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV3OrganizationsSearch<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v3)['organizations:search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v3)['organizations:search']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v3)['organizations:search']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3OrganizationsSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v3)['organizations:search']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV3OrganizationsSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV3ProjectsQueryKey(options?: Parameters<typeof client.v3.projects.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/projects', keyArgs] as const
}

export function getV3ProjectsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v3.projects.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.projects.get>>['error'], null>,
>(options?: Parameters<typeof client.v3.projects.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v3.projects.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV3ProjectsQueryKey>
  >({
    queryKey: getV3ProjectsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3.projects.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV3Projects<
  TData = Extract<Awaited<ReturnType<typeof client.v3.projects.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.projects.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v3.projects.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV3ProjectsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.projects.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV3ProjectsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV3Projects<
  TData = Extract<Awaited<ReturnType<typeof client.v3.projects.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.projects.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v3.projects.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV3ProjectsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.projects.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV3ProjectsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV3ProjectsMutationKey() {
  return ['v3', '/v3/projects', 'POST'] as const
}

export function getPostV3ProjectsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v3.projects.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v3.projects.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v3.projects.post>[0]
      options?: Parameters<typeof client.v3.projects.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3ProjectsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3.projects.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV3Projects<
  TError = Exclude<Awaited<ReturnType<typeof client.v3.projects.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v3.projects.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v3.projects.post>[0]
          options?: Parameters<typeof client.v3.projects.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV3ProjectsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV3ProjectsSearchQueryKey(
  options?: Parameters<(typeof client.v3)['projects:search']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/projects:search', keyArgs] as const
}

export function getV3ProjectsSearchQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v3)['projects:search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v3)['projects:search']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.v3)['projects:search']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v3)['projects:search']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3ProjectsSearchQueryKey>
  >({
    queryKey: getV3ProjectsSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3['projects:search'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV3ProjectsSearch<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v3)['projects:search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v3)['projects:search']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v3)['projects:search']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3ProjectsSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v3)['projects:search']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV3ProjectsSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV3ProjectsSearch<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v3)['projects:search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v3)['projects:search']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v3)['projects:search']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3ProjectsSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v3)['projects:search']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV3ProjectsSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV3TagBindingsQueryKey(
  options?: Parameters<typeof client.v3.tagBindings.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/tagBindings', keyArgs] as const
}

export function getV3TagBindingsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v3.tagBindings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.tagBindings.get>>['error'], null>,
>(options?: Parameters<typeof client.v3.tagBindings.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v3.tagBindings.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV3TagBindingsQueryKey>
  >({
    queryKey: getV3TagBindingsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3.tagBindings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV3TagBindings<
  TData = Extract<Awaited<ReturnType<typeof client.v3.tagBindings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.tagBindings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v3.tagBindings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV3TagBindingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.tagBindings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV3TagBindingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV3TagBindings<
  TData = Extract<Awaited<ReturnType<typeof client.v3.tagBindings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.tagBindings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v3.tagBindings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV3TagBindingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.tagBindings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV3TagBindingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV3TagBindingsMutationKey() {
  return ['v3', '/v3/tagBindings', 'POST'] as const
}

export function getPostV3TagBindingsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v3.tagBindings.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v3.tagBindings.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v3.tagBindings.post>[0]
      options?: Parameters<typeof client.v3.tagBindings.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3TagBindingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3.tagBindings.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV3TagBindings<
  TError = Exclude<Awaited<ReturnType<typeof client.v3.tagBindings.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v3.tagBindings.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v3.tagBindings.post>[0]
          options?: Parameters<typeof client.v3.tagBindings.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV3TagBindingsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV3TagKeysQueryKey(options?: Parameters<typeof client.v3.tagKeys.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/tagKeys', keyArgs] as const
}

export function getV3TagKeysQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v3.tagKeys.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.tagKeys.get>>['error'], null>,
>(options?: Parameters<typeof client.v3.tagKeys.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v3.tagKeys.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV3TagKeysQueryKey>
  >({
    queryKey: getV3TagKeysQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3.tagKeys.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV3TagKeys<
  TData = Extract<Awaited<ReturnType<typeof client.v3.tagKeys.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.tagKeys.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v3.tagKeys.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV3TagKeysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.tagKeys.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV3TagKeysQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV3TagKeys<
  TData = Extract<Awaited<ReturnType<typeof client.v3.tagKeys.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.tagKeys.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v3.tagKeys.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV3TagKeysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.tagKeys.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV3TagKeysQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV3TagKeysMutationKey() {
  return ['v3', '/v3/tagKeys', 'POST'] as const
}

export function getPostV3TagKeysMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v3.tagKeys.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v3.tagKeys.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v3.tagKeys.post>[0]
      options?: Parameters<typeof client.v3.tagKeys.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3TagKeysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3.tagKeys.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV3TagKeys<
  TError = Exclude<Awaited<ReturnType<typeof client.v3.tagKeys.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v3.tagKeys.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v3.tagKeys.post>[0]
          options?: Parameters<typeof client.v3.tagKeys.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV3TagKeysMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV3TagKeysNamespacedQueryKey(
  options?: Parameters<typeof client.v3.tagKeys.namespaced.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/tagKeys/namespaced', keyArgs] as const
}

export function getV3TagKeysNamespacedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v3.tagKeys.namespaced.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.tagKeys.namespaced.get>>['error'], null>,
>(options?: Parameters<typeof client.v3.tagKeys.namespaced.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v3.tagKeys.namespaced.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV3TagKeysNamespacedQueryKey>
  >({
    queryKey: getV3TagKeysNamespacedQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3.tagKeys.namespaced.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV3TagKeysNamespaced<
  TData = Extract<
    Awaited<ReturnType<typeof client.v3.tagKeys.namespaced.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.tagKeys.namespaced.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v3.tagKeys.namespaced.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3TagKeysNamespacedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.tagKeys.namespaced.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV3TagKeysNamespacedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV3TagKeysNamespaced<
  TData = Extract<
    Awaited<ReturnType<typeof client.v3.tagKeys.namespaced.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.tagKeys.namespaced.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v3.tagKeys.namespaced.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3TagKeysNamespacedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.tagKeys.namespaced.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV3TagKeysNamespacedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV3TagValuesQueryKey(options?: Parameters<typeof client.v3.tagValues.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/tagValues', keyArgs] as const
}

export function getV3TagValuesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v3.tagValues.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.tagValues.get>>['error'], null>,
>(options?: Parameters<typeof client.v3.tagValues.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v3.tagValues.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV3TagValuesQueryKey>
  >({
    queryKey: getV3TagValuesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3.tagValues.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV3TagValues<
  TData = Extract<Awaited<ReturnType<typeof client.v3.tagValues.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.tagValues.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v3.tagValues.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV3TagValuesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.tagValues.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV3TagValuesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV3TagValues<
  TData = Extract<Awaited<ReturnType<typeof client.v3.tagValues.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.tagValues.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v3.tagValues.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV3TagValuesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.tagValues.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV3TagValuesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV3TagValuesMutationKey() {
  return ['v3', '/v3/tagValues', 'POST'] as const
}

export function getPostV3TagValuesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v3.tagValues.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v3.tagValues.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v3.tagValues.post>[0]
      options?: Parameters<typeof client.v3.tagValues.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3TagValuesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3.tagValues.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV3TagValues<
  TError = Exclude<Awaited<ReturnType<typeof client.v3.tagValues.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v3.tagValues.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v3.tagValues.post>[0]
          options?: Parameters<typeof client.v3.tagValues.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV3TagValuesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV3TagValuesNamespacedQueryKey(
  options?: Parameters<typeof client.v3.tagValues.namespaced.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/tagValues/namespaced', keyArgs] as const
}

export function getV3TagValuesNamespacedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v3.tagValues.namespaced.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.tagValues.namespaced.get>>['error'], null>,
>(options?: Parameters<typeof client.v3.tagValues.namespaced.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v3.tagValues.namespaced.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3TagValuesNamespacedQueryKey>
  >({
    queryKey: getV3TagValuesNamespacedQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v3.tagValues.namespaced.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV3TagValuesNamespaced<
  TData = Extract<
    Awaited<ReturnType<typeof client.v3.tagValues.namespaced.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.tagValues.namespaced.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v3.tagValues.namespaced.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3TagValuesNamespacedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.tagValues.namespaced.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV3TagValuesNamespacedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV3TagValuesNamespaced<
  TData = Extract<
    Awaited<ReturnType<typeof client.v3.tagValues.namespaced.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.tagValues.namespaced.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v3.tagValues.namespaced.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3TagValuesNamespacedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.tagValues.namespaced.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV3TagValuesNamespacedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV3NameQueryKey(params: Parameters<typeof client.v3>[0]) {
  return ['v3', '/v3/{name}', params] as const
}

export function getV3NameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v3>[0],
  options?: Parameters<ReturnType<typeof client.v3>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v3>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV3NameQueryKey>
  >({
    queryKey: getV3NameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v3(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV3Name<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v3>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<ReturnType<typeof client.v3>['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV3NameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV3NameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV3Name<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v3>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<ReturnType<typeof client.v3>['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV3NameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV3NameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteV3NameMutationKey() {
  return ['v3', '/v3/{name}', 'DELETE'] as const
}

export function getDeleteV3NameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v3>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v3>['delete']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v3>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v3>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV3NameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV3Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v3>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v3>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v3>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV3NameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchV3NameMutationKey() {
  return ['v3', '/v3/{name}', 'PATCH'] as const
}

export function getPatchV3NameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v3>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v3>['patch']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v3>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v3>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV3NameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV3Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v3>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v3>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.v3>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV3NameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV3ParentTagHoldsQueryKey(
  params: Parameters<typeof client.v3>[0],
  options?: Parameters<ReturnType<typeof client.v3>['tagHolds']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/{parent}/tagHolds', params, keyArgs] as const
}

export function getV3ParentTagHoldsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3>['tagHolds']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3>['tagHolds']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3>[0],
  options?: Parameters<ReturnType<typeof client.v3>['tagHolds']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3>['tagHolds']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV3ParentTagHoldsQueryKey>
  >({
    queryKey: getV3ParentTagHoldsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v3(params)
        .tagHolds.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV3ParentTagHolds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3>['tagHolds']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3>['tagHolds']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3>['tagHolds']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3ParentTagHoldsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3>['tagHolds']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV3ParentTagHoldsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV3ParentTagHolds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3>['tagHolds']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3>['tagHolds']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3>['tagHolds']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV3ParentTagHoldsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3>['tagHolds']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV3ParentTagHoldsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV3ParentTagHoldsMutationKey() {
  return ['v3', '/v3/{parent}/tagHolds', 'POST'] as const
}

export function getPostV3ParentTagHoldsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3>['tagHolds']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v3>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3>['tagHolds']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v3>['tagHolds']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v3>['tagHolds']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3ParentTagHoldsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3(params).tagHolds.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV3ParentTagHolds<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3>['tagHolds']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v3>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v3>['tagHolds']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v3>['tagHolds']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v3>['tagHolds']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV3ParentTagHoldsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
