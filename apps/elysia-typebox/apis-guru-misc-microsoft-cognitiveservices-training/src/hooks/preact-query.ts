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

export function getDomainsKey() {
  return ['domains'] as const
}

export function getProjectsKey() {
  return ['projects'] as const
}

export function getDomainsQueryKey() {
  return ['domains', '/domains'] as const
}

export function getDomainsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.domains.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.domains.get>>['error'], null>,
>(options?: Parameters<typeof client.domains.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.domains.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDomainsQueryKey>
  >({
    queryKey: getDomainsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.domains.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDomains<
  TData = Extract<Awaited<ReturnType<typeof client.domains.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.domains.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.domains.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDomainsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.domains.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDomainsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDomains<
  TData = Extract<Awaited<ReturnType<typeof client.domains.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.domains.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.domains.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDomainsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.domains.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDomainsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDomainsDomainIdQueryKey(params: Parameters<typeof client.domains>[0]) {
  return ['domains', '/domains/{domainId}', params] as const
}

export function getDomainsDomainIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.domains>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.domains>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.domains>[0],
  options?: Parameters<ReturnType<typeof client.domains>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.domains>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDomainsDomainIdQueryKey>
  >({
    queryKey: getDomainsDomainIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .domains(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDomainsDomainId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.domains>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.domains>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.domains>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.domains>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDomainsDomainIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.domains>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDomainsDomainIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDomainsDomainId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.domains>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.domains>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.domains>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.domains>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDomainsDomainIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.domains>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDomainsDomainIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getProjectsQueryKey() {
  return ['projects', '/projects'] as const
}

export function getProjectsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.projects.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.projects.get>>['error'], null>,
>(options?: Parameters<typeof client.projects.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.projects.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsQueryKey>
  >({
    queryKey: getProjectsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.projects.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useProjects<
  TData = Extract<Awaited<ReturnType<typeof client.projects.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.projects.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.projects.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.projects.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getProjectsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseProjects<
  TData = Extract<Awaited<ReturnType<typeof client.projects.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.projects.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.projects.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.projects.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getProjectsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostProjectsMutationKey() {
  return ['projects', '/projects', 'POST'] as const
}

export function getPostProjectsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.projects.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.projects.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.projects.post>[0]
      options: Parameters<typeof client.projects.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjects<
  TError = Exclude<Awaited<ReturnType<typeof client.projects.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.projects.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.projects.post>[0]
          options: Parameters<typeof client.projects.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProjectsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostProjectsImportMutationKey() {
  return ['projects', '/projects/import', 'POST'] as const
}

export function getPostProjectsImportMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.projects.import.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.projects.import.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.projects.import.post>[0]
      options: Parameters<typeof client.projects.import.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsImportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects.import.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectsImport<
  TError = Exclude<Awaited<ReturnType<typeof client.projects.import.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.projects.import.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.projects.import.post>[0]
          options: Parameters<typeof client.projects.import.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProjectsImportMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getProjectsProjectIdQueryKey(params: Parameters<typeof client.projects>[0]) {
  return ['projects', '/projects/{projectId}', params] as const
}

export function getProjectsProjectIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsProjectIdQueryKey>
  >({
    queryKey: getProjectsProjectIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProjectsProjectId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getProjectsProjectIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseProjectsProjectId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getProjectsProjectIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteProjectsProjectIdMutationKey() {
  return ['projects', '/projects/{projectId}', 'DELETE'] as const
}

export function getDeleteProjectsProjectIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.projects>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.projects>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteProjectsProjectIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteProjectsProjectId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.projects>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.projects>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteProjectsProjectIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchProjectsProjectIdMutationKey() {
  return ['projects', '/projects/{projectId}', 'PATCH'] as const
}

export function getPatchProjectsProjectIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.projects>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.projects>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.projects>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchProjectsProjectIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchProjectsProjectId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.projects>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.projects>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.projects>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchProjectsProjectIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getProjectsProjectIdExportQueryKey(params: Parameters<typeof client.projects>[0]) {
  return ['projects', '/projects/{projectId}/export', params] as const
}

export function getProjectsProjectIdExportQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['export']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['export']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['export']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['export']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsProjectIdExportQueryKey>
  >({
    queryKey: getProjectsProjectIdExportQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        .export.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProjectsProjectIdExport<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['export']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['export']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['export']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdExportQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['export']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProjectsProjectIdExportQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProjectsProjectIdExport<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['export']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['export']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['export']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdExportQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['export']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProjectsProjectIdExportQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostProjectsProjectIdImagesMutationKey() {
  return ['projects', '/projects/{projectId}/images', 'POST'] as const
}

export function getPostProjectsProjectIdImagesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['images']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['images']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.projects>['images']['post']>[0]
      options?: Parameters<ReturnType<typeof client.projects>['images']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsProjectIdImagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(params).images.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectsProjectIdImages<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['images']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['images']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.projects>['images']['post']>[0]
          options?: Parameters<ReturnType<typeof client.projects>['images']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProjectsProjectIdImagesMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteProjectsProjectIdImagesMutationKey() {
  return ['projects', '/projects/{projectId}/images', 'DELETE'] as const
}

export function getDeleteProjectsProjectIdImagesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['images']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['images']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.projects>['images']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.projects>['images']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteProjectsProjectIdImagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(params).images.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteProjectsProjectIdImages<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['images']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['images']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.projects>['images']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.projects>['images']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteProjectsProjectIdImagesMutationOptions<TError, TOnMutateResult>(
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

export function getPostProjectsProjectIdImagesFilesMutationKey() {
  return ['projects', '/projects/{projectId}/images/files', 'POST'] as const
}

export function getPostProjectsProjectIdImagesFilesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['images']['files']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['images']['files']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.projects>['images']['files']['post']>[0]
      options?: Parameters<ReturnType<typeof client.projects>['images']['files']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsProjectIdImagesFilesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(params).images.files.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectsProjectIdImagesFiles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['images']['files']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['images']['files']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.projects>['images']['files']['post']>[0]
          options?: Parameters<ReturnType<typeof client.projects>['images']['files']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProjectsProjectIdImagesFilesMutationOptions<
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

export function getProjectsProjectIdImagesIdQueryKey(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['images']['id']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['projects', '/projects/{projectId}/images/id', params, keyArgs] as const
}

export function getProjectsProjectIdImagesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['images']['id']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['images']['id']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['images']['id']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['images']['id']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsProjectIdImagesIdQueryKey>
  >({
    queryKey: getProjectsProjectIdImagesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        .images.id.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProjectsProjectIdImagesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['images']['id']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['images']['id']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['images']['id']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdImagesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['images']['id']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProjectsProjectIdImagesIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProjectsProjectIdImagesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['images']['id']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['images']['id']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['images']['id']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdImagesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['images']['id']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProjectsProjectIdImagesIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostProjectsProjectIdImagesPredictionsMutationKey() {
  return ['projects', '/projects/{projectId}/images/predictions', 'POST'] as const
}

export function getPostProjectsProjectIdImagesPredictionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.projects>['images']['predictions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['images']['predictions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.projects>['images']['predictions']['post']>[0]
      options?: Parameters<ReturnType<typeof client.projects>['images']['predictions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsProjectIdImagesPredictionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(params).images.predictions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectsProjectIdImagesPredictions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.projects>['images']['predictions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['images']['predictions']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.projects>['images']['predictions']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.projects>['images']['predictions']['post']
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
  const mutationDefaults = getPostProjectsProjectIdImagesPredictionsMutationOptions<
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

export function getPostProjectsProjectIdImagesRegionsMutationKey() {
  return ['projects', '/projects/{projectId}/images/regions', 'POST'] as const
}

export function getPostProjectsProjectIdImagesRegionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['images']['regions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['images']['regions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.projects>['images']['regions']['post']>[0]
      options?: Parameters<ReturnType<typeof client.projects>['images']['regions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsProjectIdImagesRegionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(params).images.regions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectsProjectIdImagesRegions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['images']['regions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['images']['regions']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.projects>['images']['regions']['post']>[0]
          options?: Parameters<ReturnType<typeof client.projects>['images']['regions']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProjectsProjectIdImagesRegionsMutationOptions<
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

export function getDeleteProjectsProjectIdImagesRegionsMutationKey() {
  return ['projects', '/projects/{projectId}/images/regions', 'DELETE'] as const
}

export function getDeleteProjectsProjectIdImagesRegionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['images']['regions']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['images']['regions']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.projects>['images']['regions']['delete']>[0]
      options: Parameters<ReturnType<typeof client.projects>['images']['regions']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteProjectsProjectIdImagesRegionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(params).images.regions.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteProjectsProjectIdImagesRegions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['images']['regions']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['images']['regions']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.projects>['images']['regions']['delete']>[0]
          options: Parameters<ReturnType<typeof client.projects>['images']['regions']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteProjectsProjectIdImagesRegionsMutationOptions<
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

export function getPostProjectsProjectIdImagesSuggestedMutationKey() {
  return ['projects', '/projects/{projectId}/images/suggested', 'POST'] as const
}

export function getPostProjectsProjectIdImagesSuggestedMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['images']['suggested']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['images']['suggested']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.projects>['images']['suggested']['post']>[0]
      options: Parameters<ReturnType<typeof client.projects>['images']['suggested']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsProjectIdImagesSuggestedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(params).images.suggested.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectsProjectIdImagesSuggested<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['images']['suggested']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['images']['suggested']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.projects>['images']['suggested']['post']>[0]
          options: Parameters<ReturnType<typeof client.projects>['images']['suggested']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProjectsProjectIdImagesSuggestedMutationOptions<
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

export function getPostProjectsProjectIdImagesSuggestedCountMutationKey() {
  return ['projects', '/projects/{projectId}/images/suggested/count', 'POST'] as const
}

export function getPostProjectsProjectIdImagesSuggestedCountMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.projects>['images']['suggested']['count']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.projects>['images']['suggested']['count']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.projects>['images']['suggested']['count']['post']
      >[0]
      options: Parameters<
        ReturnType<typeof client.projects>['images']['suggested']['count']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsProjectIdImagesSuggestedCountMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .projects(params)
        .images.suggested.count.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectsProjectIdImagesSuggestedCount<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.projects>['images']['suggested']['count']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.projects>['images']['suggested']['count']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.projects>['images']['suggested']['count']['post']
          >[0]
          options: Parameters<
            ReturnType<typeof client.projects>['images']['suggested']['count']['post']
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
  const mutationDefaults = getPostProjectsProjectIdImagesSuggestedCountMutationOptions<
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

export function getProjectsProjectIdImagesTaggedQueryKey(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['images']['tagged']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['projects', '/projects/{projectId}/images/tagged', params, keyArgs] as const
}

export function getProjectsProjectIdImagesTaggedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['images']['tagged']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['images']['tagged']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['images']['tagged']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['images']['tagged']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsProjectIdImagesTaggedQueryKey>
  >({
    queryKey: getProjectsProjectIdImagesTaggedQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        .images.tagged.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProjectsProjectIdImagesTagged<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['images']['tagged']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['images']['tagged']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['images']['tagged']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdImagesTaggedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['images']['tagged']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProjectsProjectIdImagesTaggedQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProjectsProjectIdImagesTagged<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['images']['tagged']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['images']['tagged']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['images']['tagged']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdImagesTaggedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['images']['tagged']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProjectsProjectIdImagesTaggedQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getProjectsProjectIdImagesTaggedCountQueryKey(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['images']['tagged']['count']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['projects', '/projects/{projectId}/images/tagged/count', params, keyArgs] as const
}

export function getProjectsProjectIdImagesTaggedCountQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['images']['tagged']['count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.projects>['images']['tagged']['count']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['images']['tagged']['count']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['images']['tagged']['count']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsProjectIdImagesTaggedCountQueryKey>
  >({
    queryKey: getProjectsProjectIdImagesTaggedCountQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        .images.tagged.count.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProjectsProjectIdImagesTaggedCount<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['images']['tagged']['count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.projects>['images']['tagged']['count']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.projects>['images']['tagged']['count']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdImagesTaggedCountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['images']['tagged']['count']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProjectsProjectIdImagesTaggedCountQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProjectsProjectIdImagesTaggedCount<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['images']['tagged']['count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.projects>['images']['tagged']['count']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.projects>['images']['tagged']['count']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdImagesTaggedCountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['images']['tagged']['count']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProjectsProjectIdImagesTaggedCountQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostProjectsProjectIdImagesTagsMutationKey() {
  return ['projects', '/projects/{projectId}/images/tags', 'POST'] as const
}

export function getPostProjectsProjectIdImagesTagsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['images']['tags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['images']['tags']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.projects>['images']['tags']['post']>[0]
      options?: Parameters<ReturnType<typeof client.projects>['images']['tags']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsProjectIdImagesTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(params).images.tags.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectsProjectIdImagesTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['images']['tags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['images']['tags']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.projects>['images']['tags']['post']>[0]
          options?: Parameters<ReturnType<typeof client.projects>['images']['tags']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProjectsProjectIdImagesTagsMutationOptions<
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

export function getDeleteProjectsProjectIdImagesTagsMutationKey() {
  return ['projects', '/projects/{projectId}/images/tags', 'DELETE'] as const
}

export function getDeleteProjectsProjectIdImagesTagsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['images']['tags']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['images']['tags']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.projects>['images']['tags']['delete']>[0]
      options: Parameters<ReturnType<typeof client.projects>['images']['tags']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteProjectsProjectIdImagesTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(params).images.tags.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteProjectsProjectIdImagesTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['images']['tags']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['images']['tags']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.projects>['images']['tags']['delete']>[0]
          options: Parameters<ReturnType<typeof client.projects>['images']['tags']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteProjectsProjectIdImagesTagsMutationOptions<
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

export function getProjectsProjectIdImagesUntaggedQueryKey(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['images']['untagged']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['projects', '/projects/{projectId}/images/untagged', params, keyArgs] as const
}

export function getProjectsProjectIdImagesUntaggedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['images']['untagged']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['images']['untagged']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['images']['untagged']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['images']['untagged']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsProjectIdImagesUntaggedQueryKey>
  >({
    queryKey: getProjectsProjectIdImagesUntaggedQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        .images.untagged.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProjectsProjectIdImagesUntagged<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['images']['untagged']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['images']['untagged']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['images']['untagged']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdImagesUntaggedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['images']['untagged']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProjectsProjectIdImagesUntaggedQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProjectsProjectIdImagesUntagged<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['images']['untagged']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['images']['untagged']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['images']['untagged']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdImagesUntaggedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['images']['untagged']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProjectsProjectIdImagesUntaggedQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getProjectsProjectIdImagesUntaggedCountQueryKey(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['images']['untagged']['count']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['projects', '/projects/{projectId}/images/untagged/count', params, keyArgs] as const
}

export function getProjectsProjectIdImagesUntaggedCountQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['images']['untagged']['count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.projects>['images']['untagged']['count']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['images']['untagged']['count']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['images']['untagged']['count']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsProjectIdImagesUntaggedCountQueryKey>
  >({
    queryKey: getProjectsProjectIdImagesUntaggedCountQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        .images.untagged.count.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProjectsProjectIdImagesUntaggedCount<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['images']['untagged']['count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.projects>['images']['untagged']['count']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.projects>['images']['untagged']['count']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdImagesUntaggedCountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.projects>['images']['untagged']['count']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProjectsProjectIdImagesUntaggedCountQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProjectsProjectIdImagesUntaggedCount<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['images']['untagged']['count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.projects>['images']['untagged']['count']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.projects>['images']['untagged']['count']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdImagesUntaggedCountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.projects>['images']['untagged']['count']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProjectsProjectIdImagesUntaggedCountQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostProjectsProjectIdImagesUrlsMutationKey() {
  return ['projects', '/projects/{projectId}/images/urls', 'POST'] as const
}

export function getPostProjectsProjectIdImagesUrlsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['images']['urls']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['images']['urls']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.projects>['images']['urls']['post']>[0]
      options?: Parameters<ReturnType<typeof client.projects>['images']['urls']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsProjectIdImagesUrlsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(params).images.urls.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectsProjectIdImagesUrls<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['images']['urls']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['images']['urls']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.projects>['images']['urls']['post']>[0]
          options?: Parameters<ReturnType<typeof client.projects>['images']['urls']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProjectsProjectIdImagesUrlsMutationOptions<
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

export function getPostProjectsProjectIdImagesImageIdRegionproposalsMutationKey() {
  return ['projects', '/projects/{projectId}/images/{imageId}/regionproposals', 'POST'] as const
}

export function getPostProjectsProjectIdImagesImageIdRegionproposalsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.projects>['images']>['regionproposals']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['images']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.projects>['images']>['regionproposals']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.projects>['images']>['regionproposals']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.projects>['images']>['regionproposals']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsProjectIdImagesImageIdRegionproposalsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .projects(params)
        .images(params2)
        .regionproposals.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectsProjectIdImagesImageIdRegionproposals<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.projects>['images']>['regionproposals']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['images']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.projects>['images']>['regionproposals']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.projects>['images']>['regionproposals']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.projects>['images']>['regionproposals']['post']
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
  const mutationDefaults = getPostProjectsProjectIdImagesImageIdRegionproposalsMutationOptions<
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

export function getProjectsProjectIdIterationsQueryKey(
  params: Parameters<typeof client.projects>[0],
) {
  return ['projects', '/projects/{projectId}/iterations', params] as const
}

export function getProjectsProjectIdIterationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['iterations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['iterations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['iterations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['iterations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsProjectIdIterationsQueryKey>
  >({
    queryKey: getProjectsProjectIdIterationsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        .iterations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProjectsProjectIdIterations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['iterations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['iterations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['iterations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdIterationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['iterations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProjectsProjectIdIterationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProjectsProjectIdIterations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['iterations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['iterations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['iterations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdIterationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['iterations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProjectsProjectIdIterationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getProjectsProjectIdIterationsIterationIdQueryKey(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['iterations']>[0],
) {
  return ['projects', '/projects/{projectId}/iterations/{iterationId}', params, params2] as const
}

export function getProjectsProjectIdIterationsIterationIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['iterations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['iterations']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['iterations']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.projects>['iterations']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['iterations']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsProjectIdIterationsIterationIdQueryKey>
  >({
    queryKey: getProjectsProjectIdIterationsIterationIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        .iterations(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProjectsProjectIdIterationsIterationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['iterations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['iterations']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['iterations']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['iterations']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdIterationsIterationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.projects>['iterations']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProjectsProjectIdIterationsIterationIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProjectsProjectIdIterationsIterationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['iterations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['iterations']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['iterations']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['iterations']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdIterationsIterationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.projects>['iterations']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProjectsProjectIdIterationsIterationIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteProjectsProjectIdIterationsIterationIdMutationKey() {
  return ['projects', '/projects/{projectId}/iterations/{iterationId}', 'DELETE'] as const
}

export function getDeleteProjectsProjectIdIterationsIterationIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['iterations']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['iterations']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['iterations']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.projects>['iterations']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.projects>['iterations']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteProjectsProjectIdIterationsIterationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .projects(params)
        .iterations(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteProjectsProjectIdIterationsIterationId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['iterations']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['iterations']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.projects>['iterations']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.projects>['iterations']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.projects>['iterations']>['delete']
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
  const mutationDefaults = getDeleteProjectsProjectIdIterationsIterationIdMutationOptions<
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

export function getPatchProjectsProjectIdIterationsIterationIdMutationKey() {
  return ['projects', '/projects/{projectId}/iterations/{iterationId}', 'PATCH'] as const
}

export function getPatchProjectsProjectIdIterationsIterationIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['iterations']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['iterations']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['iterations']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.projects>['iterations']>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.projects>['iterations']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchProjectsProjectIdIterationsIterationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(params).iterations(params2).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchProjectsProjectIdIterationsIterationId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['iterations']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['iterations']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.projects>['iterations']>['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.projects>['iterations']>['patch']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.projects>['iterations']>['patch']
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
  const mutationDefaults = getPatchProjectsProjectIdIterationsIterationIdMutationOptions<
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

export function getProjectsProjectIdIterationsIterationIdExportQueryKey(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['iterations']>[0],
) {
  return [
    'projects',
    '/projects/{projectId}/iterations/{iterationId}/export',
    params,
    params2,
  ] as const
}

export function getProjectsProjectIdIterationsIterationIdExportQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['iterations']>['export']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['iterations']>['export']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['iterations']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.projects>['iterations']>['export']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.projects>['iterations']>['export']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsProjectIdIterationsIterationIdExportQueryKey>
  >({
    queryKey: getProjectsProjectIdIterationsIterationIdExportQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        .iterations(params2)
        .export.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProjectsProjectIdIterationsIterationIdExport<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['iterations']>['export']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['iterations']>['export']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['iterations']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.projects>['iterations']>['export']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdIterationsIterationIdExportQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.projects>['iterations']>['export']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProjectsProjectIdIterationsIterationIdExportQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProjectsProjectIdIterationsIterationIdExport<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['iterations']>['export']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['iterations']>['export']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['iterations']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.projects>['iterations']>['export']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdIterationsIterationIdExportQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.projects>['iterations']>['export']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProjectsProjectIdIterationsIterationIdExportQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostProjectsProjectIdIterationsIterationIdExportMutationKey() {
  return ['projects', '/projects/{projectId}/iterations/{iterationId}/export', 'POST'] as const
}

export function getPostProjectsProjectIdIterationsIterationIdExportMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['iterations']>['export']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['iterations']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.projects>['iterations']>['export']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.projects>['iterations']>['export']['post']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.projects>['iterations']>['export']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsProjectIdIterationsIterationIdExportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .projects(params)
        .iterations(params2)
        .export.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectsProjectIdIterationsIterationIdExport<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['iterations']>['export']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['iterations']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.projects>['iterations']>['export']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.projects>['iterations']>['export']['post']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client.projects>['iterations']>['export']['post']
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
  const mutationDefaults = getPostProjectsProjectIdIterationsIterationIdExportMutationOptions<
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

export function getProjectsProjectIdIterationsIterationIdPerformanceQueryKey(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['iterations']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.projects>['iterations']>['performance']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'projects',
    '/projects/{projectId}/iterations/{iterationId}/performance',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getProjectsProjectIdIterationsIterationIdPerformanceQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['iterations']>['performance']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['iterations']>['performance']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['iterations']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.projects>['iterations']>['performance']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.projects>['iterations']>['performance']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsProjectIdIterationsIterationIdPerformanceQueryKey>
  >({
    queryKey: getProjectsProjectIdIterationsIterationIdPerformanceQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        .iterations(params2)
        .performance.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProjectsProjectIdIterationsIterationIdPerformance<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['iterations']>['performance']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['iterations']>['performance']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['iterations']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.projects>['iterations']>['performance']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdIterationsIterationIdPerformanceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.projects>['iterations']>['performance']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProjectsProjectIdIterationsIterationIdPerformanceQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProjectsProjectIdIterationsIterationIdPerformance<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['iterations']>['performance']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['iterations']>['performance']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['iterations']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.projects>['iterations']>['performance']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdIterationsIterationIdPerformanceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.projects>['iterations']>['performance']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProjectsProjectIdIterationsIterationIdPerformanceQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getProjectsProjectIdIterationsIterationIdPerformanceImagesQueryKey(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['iterations']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.projects>['iterations']>['performance']['images']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'projects',
    '/projects/{projectId}/iterations/{iterationId}/performance/images',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getProjectsProjectIdIterationsIterationIdPerformanceImagesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.projects>['iterations']>['performance']['images']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.projects>['iterations']>['performance']['images']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['iterations']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.projects>['iterations']>['performance']['images']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.projects>['iterations']
          >['performance']['images']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsProjectIdIterationsIterationIdPerformanceImagesQueryKey>
  >({
    queryKey: getProjectsProjectIdIterationsIterationIdPerformanceImagesQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        .iterations(params2)
        .performance.images.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProjectsProjectIdIterationsIterationIdPerformanceImages<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.projects>['iterations']>['performance']['images']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.projects>['iterations']>['performance']['images']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['iterations']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.projects>['iterations']
              >['performance']['images']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdIterationsIterationIdPerformanceImagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.projects>['iterations']>['performance']['images']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProjectsProjectIdIterationsIterationIdPerformanceImagesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProjectsProjectIdIterationsIterationIdPerformanceImages<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.projects>['iterations']>['performance']['images']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.projects>['iterations']>['performance']['images']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['iterations']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.projects>['iterations']
              >['performance']['images']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdIterationsIterationIdPerformanceImagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.projects>['iterations']>['performance']['images']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProjectsProjectIdIterationsIterationIdPerformanceImagesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getProjectsProjectIdIterationsIterationIdPerformanceImagesCountQueryKey(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['iterations']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.projects>['iterations']
    >['performance']['images']['count']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'projects',
    '/projects/{projectId}/iterations/{iterationId}/performance/images/count',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getProjectsProjectIdIterationsIterationIdPerformanceImagesCountQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.projects>['iterations']
        >['performance']['images']['count']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.projects>['iterations']
        >['performance']['images']['count']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['iterations']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.projects>['iterations']
    >['performance']['images']['count']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.projects>['iterations']
          >['performance']['images']['count']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsProjectIdIterationsIterationIdPerformanceImagesCountQueryKey>
  >({
    queryKey: getProjectsProjectIdIterationsIterationIdPerformanceImagesCountQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        .iterations(params2)
        .performance.images.count.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProjectsProjectIdIterationsIterationIdPerformanceImagesCount<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.projects>['iterations']
        >['performance']['images']['count']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.projects>['iterations']
        >['performance']['images']['count']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['iterations']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.projects>['iterations']
              >['performance']['images']['count']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdIterationsIterationIdPerformanceImagesCountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.projects>['iterations']
      >['performance']['images']['count']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProjectsProjectIdIterationsIterationIdPerformanceImagesCountQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProjectsProjectIdIterationsIterationIdPerformanceImagesCount<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.projects>['iterations']
        >['performance']['images']['count']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.projects>['iterations']
        >['performance']['images']['count']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['iterations']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.projects>['iterations']
              >['performance']['images']['count']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdIterationsIterationIdPerformanceImagesCountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.projects>['iterations']
      >['performance']['images']['count']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProjectsProjectIdIterationsIterationIdPerformanceImagesCountQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostProjectsProjectIdIterationsIterationIdPublishMutationKey() {
  return ['projects', '/projects/{projectId}/iterations/{iterationId}/publish', 'POST'] as const
}

export function getPostProjectsProjectIdIterationsIterationIdPublishMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['iterations']>['publish']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['iterations']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.projects>['iterations']>['publish']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.projects>['iterations']>['publish']['post']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.projects>['iterations']>['publish']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsProjectIdIterationsIterationIdPublishMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .projects(params)
        .iterations(params2)
        .publish.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectsProjectIdIterationsIterationIdPublish<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['iterations']>['publish']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['iterations']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.projects>['iterations']>['publish']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.projects>['iterations']>['publish']['post']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client.projects>['iterations']>['publish']['post']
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
  const mutationDefaults = getPostProjectsProjectIdIterationsIterationIdPublishMutationOptions<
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

export function getDeleteProjectsProjectIdIterationsIterationIdPublishMutationKey() {
  return ['projects', '/projects/{projectId}/iterations/{iterationId}/publish', 'DELETE'] as const
}

export function getDeleteProjectsProjectIdIterationsIterationIdPublishMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['iterations']>['publish']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['iterations']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.projects>['iterations']>['publish']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.projects>['iterations']>['publish']['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.projects>['iterations']>['publish']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteProjectsProjectIdIterationsIterationIdPublishMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .projects(params)
        .iterations(params2)
        .publish.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteProjectsProjectIdIterationsIterationIdPublish<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['iterations']>['publish']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['iterations']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.projects>['iterations']>['publish']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.projects>['iterations']>['publish']['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.projects>['iterations']>['publish']['delete']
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
  const mutationDefaults = getDeleteProjectsProjectIdIterationsIterationIdPublishMutationOptions<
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

export function getDeleteProjectsProjectIdPredictionsMutationKey() {
  return ['projects', '/projects/{projectId}/predictions', 'DELETE'] as const
}

export function getDeleteProjectsProjectIdPredictionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['predictions']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['predictions']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.projects>['predictions']['delete']>[0]
      options: Parameters<ReturnType<typeof client.projects>['predictions']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteProjectsProjectIdPredictionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(params).predictions.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteProjectsProjectIdPredictions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['predictions']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['predictions']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.projects>['predictions']['delete']>[0]
          options: Parameters<ReturnType<typeof client.projects>['predictions']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteProjectsProjectIdPredictionsMutationOptions<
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

export function getPostProjectsProjectIdPredictionsQueryMutationKey() {
  return ['projects', '/projects/{projectId}/predictions/query', 'POST'] as const
}

export function getPostProjectsProjectIdPredictionsQueryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.projects>['predictions']['query']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['predictions']['query']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.projects>['predictions']['query']['post']>[0]
      options?: Parameters<ReturnType<typeof client.projects>['predictions']['query']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsProjectIdPredictionsQueryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(params).predictions.query.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectsProjectIdPredictionsQuery<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.projects>['predictions']['query']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['predictions']['query']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.projects>['predictions']['query']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.projects>['predictions']['query']['post']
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
  const mutationDefaults = getPostProjectsProjectIdPredictionsQueryMutationOptions<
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

export function getPostProjectsProjectIdQuicktestImageMutationKey() {
  return ['projects', '/projects/{projectId}/quicktest/image', 'POST'] as const
}

export function getPostProjectsProjectIdQuicktestImageMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['quicktest']['image']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['quicktest']['image']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.projects>['quicktest']['image']['post']>[0]
      options?: Parameters<ReturnType<typeof client.projects>['quicktest']['image']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsProjectIdQuicktestImageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(params).quicktest.image.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectsProjectIdQuicktestImage<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['quicktest']['image']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['quicktest']['image']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.projects>['quicktest']['image']['post']>[0]
          options?: Parameters<ReturnType<typeof client.projects>['quicktest']['image']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProjectsProjectIdQuicktestImageMutationOptions<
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

export function getPostProjectsProjectIdQuicktestUrlMutationKey() {
  return ['projects', '/projects/{projectId}/quicktest/url', 'POST'] as const
}

export function getPostProjectsProjectIdQuicktestUrlMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['quicktest']['url']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['quicktest']['url']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.projects>['quicktest']['url']['post']>[0]
      options?: Parameters<ReturnType<typeof client.projects>['quicktest']['url']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsProjectIdQuicktestUrlMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(params).quicktest.url.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectsProjectIdQuicktestUrl<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['quicktest']['url']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['quicktest']['url']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.projects>['quicktest']['url']['post']>[0]
          options?: Parameters<ReturnType<typeof client.projects>['quicktest']['url']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProjectsProjectIdQuicktestUrlMutationOptions<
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

export function getProjectsProjectIdTagsQueryKey(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['tags']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['projects', '/projects/{projectId}/tags', params, keyArgs] as const
}

export function getProjectsProjectIdTagsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['tags']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['tags']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsProjectIdTagsQueryKey>
  >({
    queryKey: getProjectsProjectIdTagsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        .tags.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProjectsProjectIdTags<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['tags']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['tags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProjectsProjectIdTagsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProjectsProjectIdTags<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['tags']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['tags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProjectsProjectIdTagsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostProjectsProjectIdTagsMutationKey() {
  return ['projects', '/projects/{projectId}/tags', 'POST'] as const
}

export function getPostProjectsProjectIdTagsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['tags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['tags']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.projects>['tags']['post']>[0]
      options: Parameters<ReturnType<typeof client.projects>['tags']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsProjectIdTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(params).tags.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectsProjectIdTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['tags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['tags']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.projects>['tags']['post']>[0]
          options: Parameters<ReturnType<typeof client.projects>['tags']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProjectsProjectIdTagsMutationOptions<TError, TOnMutateResult>(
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

export function getProjectsProjectIdTagsTagIdQueryKey(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['tags']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.projects>['tags']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['projects', '/projects/{projectId}/tags/{tagId}', params, params2, keyArgs] as const
}

export function getProjectsProjectIdTagsTagIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['tags']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['tags']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['tags']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.projects>['tags']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['tags']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsProjectIdTagsTagIdQueryKey>
  >({
    queryKey: getProjectsProjectIdTagsTagIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        .tags(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProjectsProjectIdTagsTagId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['tags']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['tags']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['tags']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['tags']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdTagsTagIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.projects>['tags']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProjectsProjectIdTagsTagIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProjectsProjectIdTagsTagId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['tags']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['tags']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['tags']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['tags']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdTagsTagIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.projects>['tags']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProjectsProjectIdTagsTagIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteProjectsProjectIdTagsTagIdMutationKey() {
  return ['projects', '/projects/{projectId}/tags/{tagId}', 'DELETE'] as const
}

export function getDeleteProjectsProjectIdTagsTagIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['tags']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['tags']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['tags']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.projects>['tags']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.projects>['tags']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteProjectsProjectIdTagsTagIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(params).tags(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteProjectsProjectIdTagsTagId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['tags']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['tags']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['tags']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.projects>['tags']>['delete']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.projects>['tags']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteProjectsProjectIdTagsTagIdMutationOptions<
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

export function getPatchProjectsProjectIdTagsTagIdMutationKey() {
  return ['projects', '/projects/{projectId}/tags/{tagId}', 'PATCH'] as const
}

export function getPatchProjectsProjectIdTagsTagIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['tags']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['tags']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['tags']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.projects>['tags']>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.projects>['tags']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchProjectsProjectIdTagsTagIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(params).tags(params2).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchProjectsProjectIdTagsTagId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['tags']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['tags']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['tags']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.projects>['tags']>['patch']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.projects>['tags']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchProjectsProjectIdTagsTagIdMutationOptions<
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

export function getPostProjectsProjectIdTagsandregionsSuggestionsMutationKey() {
  return ['projects', '/projects/{projectId}/tagsandregions/suggestions', 'POST'] as const
}

export function getPostProjectsProjectIdTagsandregionsSuggestionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.projects>['tagsandregions']['suggestions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.projects>['tagsandregions']['suggestions']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.projects>['tagsandregions']['suggestions']['post']
      >[0]
      options: Parameters<
        ReturnType<typeof client.projects>['tagsandregions']['suggestions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsProjectIdTagsandregionsSuggestionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .projects(params)
        .tagsandregions.suggestions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectsProjectIdTagsandregionsSuggestions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.projects>['tagsandregions']['suggestions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.projects>['tagsandregions']['suggestions']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.projects>['tagsandregions']['suggestions']['post']
          >[0]
          options: Parameters<
            ReturnType<typeof client.projects>['tagsandregions']['suggestions']['post']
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
  const mutationDefaults = getPostProjectsProjectIdTagsandregionsSuggestionsMutationOptions<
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

export function getPostProjectsProjectIdTrainMutationKey() {
  return ['projects', '/projects/{projectId}/train', 'POST'] as const
}

export function getPostProjectsProjectIdTrainMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['train']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['train']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.projects>['train']['post']>[0]
      options?: Parameters<ReturnType<typeof client.projects>['train']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsProjectIdTrainMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(params).train.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectsProjectIdTrain<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['train']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['train']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.projects>['train']['post']>[0]
          options?: Parameters<ReturnType<typeof client.projects>['train']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProjectsProjectIdTrainMutationOptions<TError, TOnMutateResult>(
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
