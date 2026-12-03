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

export function getArchivesKey() {
  return ['archives'] as const
}

export function getBrandingKey() {
  return ['branding'] as const
}

export function getChangeRequestsKey() {
  return ['changeRequests'] as const
}

export function getComplianceKey() {
  return ['compliance'] as const
}

export function getCveKey() {
  return ['cve'] as const
}

export function getDatasourcesKey() {
  return ['datasources'] as const
}

export function getDirectivesKey() {
  return ['directives'] as const
}

export function getGroupsKey() {
  return ['groups'] as const
}

export function getInfoKey() {
  return ['info'] as const
}

export function getInventoriesKey() {
  return ['inventories'] as const
}

export function getMethodsKey() {
  return ['methods'] as const
}

export function getNodesKey() {
  return ['nodes'] as const
}

export function getParametersKey() {
  return ['parameters'] as const
}

export function getRulesKey() {
  return ['rules'] as const
}

export function getScaleoutrelayKey() {
  return ['scaleoutrelay'] as const
}

export function getSecretKey() {
  return ['secret'] as const
}

export function getSettingsKey() {
  return ['settings'] as const
}

export function getStatusKey() {
  return ['status'] as const
}

export function getSystemKey() {
  return ['system'] as const
}

export function getTechniquesKey() {
  return ['techniques'] as const
}

export function getUsermanagementKey() {
  return ['usermanagement'] as const
}

export function getUsersKey() {
  return ['users'] as const
}

export function getValidatedUsersKey() {
  return ['validatedUsers'] as const
}

export function getApiChangeRequestsQueryKey() {
  return ['api', '/api/changeRequests'] as const
}

export function getApiChangeRequestsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.changeRequests.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.changeRequests.get>>['error'], null>,
>(options?: Parameters<typeof client.api.changeRequests.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.changeRequests.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiChangeRequestsQueryKey>
  >({
    queryKey: getApiChangeRequestsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.changeRequests.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiChangeRequests<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.changeRequests.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.changeRequests.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.changeRequests.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiChangeRequestsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.changeRequests.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiChangeRequestsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiChangeRequests<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.changeRequests.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.changeRequests.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.changeRequests.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiChangeRequestsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.changeRequests.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiChangeRequestsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getArchivesExportQueryKey(
  options?: Parameters<typeof client.archives.export.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['archives', '/archives/export', keyArgs] as const
}

export function getArchivesExportQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.archives.export.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.archives.export.get>>['error'], null>,
>(options?: Parameters<typeof client.archives.export.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.archives.export.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getArchivesExportQueryKey>
  >({
    queryKey: getArchivesExportQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.archives.export.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useArchivesExport<
  TData = Extract<Awaited<ReturnType<typeof client.archives.export.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.archives.export.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.archives.export.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getArchivesExportQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.archives.export.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getArchivesExportQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseArchivesExport<
  TData = Extract<Awaited<ReturnType<typeof client.archives.export.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.archives.export.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.archives.export.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getArchivesExportQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.archives.export.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getArchivesExportQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostArchivesImportMutationKey() {
  return ['archives', '/archives/import', 'POST'] as const
}

export function getPostArchivesImportMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.archives.import.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.archives.import.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.archives.import.post>[0]
      options?: Parameters<typeof client.archives.import.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostArchivesImportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.archives.import.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostArchivesImport<
  TError = Exclude<Awaited<ReturnType<typeof client.archives.import.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.archives.import.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.archives.import.post>[0]
          options?: Parameters<typeof client.archives.import.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostArchivesImportMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBrandingQueryKey() {
  return ['branding', '/branding'] as const
}

export function getBrandingQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.branding.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.branding.get>>['error'], null>,
>(options?: Parameters<typeof client.branding.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.branding.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBrandingQueryKey>
  >({
    queryKey: getBrandingQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.branding.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBranding<
  TData = Extract<Awaited<ReturnType<typeof client.branding.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.branding.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.branding.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBrandingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.branding.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBrandingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBranding<
  TData = Extract<Awaited<ReturnType<typeof client.branding.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.branding.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.branding.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBrandingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.branding.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBrandingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostBrandingMutationKey() {
  return ['branding', '/branding', 'POST'] as const
}

export function getPostBrandingMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.branding.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.branding.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.branding.post>[0]
      options?: Parameters<typeof client.branding.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBrandingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.branding.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBranding<
  TError = Exclude<Awaited<ReturnType<typeof client.branding.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.branding.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.branding.post>[0]
          options?: Parameters<typeof client.branding.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBrandingMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostBrandingReloadMutationKey() {
  return ['branding', '/branding/reload', 'POST'] as const
}

export function getPostBrandingReloadMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.branding.reload.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.branding.reload.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.branding.reload.post>[0]
      options?: Parameters<typeof client.branding.reload.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBrandingReloadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.branding.reload.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBrandingReload<
  TError = Exclude<Awaited<ReturnType<typeof client.branding.reload.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.branding.reload.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.branding.reload.post>[0]
          options?: Parameters<typeof client.branding.reload.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBrandingReloadMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getChangeRequestsChangeRequestIdQueryKey(
  params: Parameters<typeof client.changeRequests>[0],
) {
  return ['changeRequests', '/changeRequests/{changeRequestId}', params] as const
}

export function getChangeRequestsChangeRequestIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.changeRequests>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.changeRequests>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.changeRequests>[0],
  options?: Parameters<ReturnType<typeof client.changeRequests>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.changeRequests>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getChangeRequestsChangeRequestIdQueryKey>
  >({
    queryKey: getChangeRequestsChangeRequestIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .changeRequests(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useChangeRequestsChangeRequestId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.changeRequests>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.changeRequests>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.changeRequests>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.changeRequests>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChangeRequestsChangeRequestIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.changeRequests>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getChangeRequestsChangeRequestIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseChangeRequestsChangeRequestId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.changeRequests>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.changeRequests>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.changeRequests>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.changeRequests>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChangeRequestsChangeRequestIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.changeRequests>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getChangeRequestsChangeRequestIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostChangeRequestsChangeRequestIdMutationKey() {
  return ['changeRequests', '/changeRequests/{changeRequestId}', 'POST'] as const
}

export function getPostChangeRequestsChangeRequestIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.changeRequests>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.changeRequests>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.changeRequests>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.changeRequests>['post']>[0]
      options?: Parameters<ReturnType<typeof client.changeRequests>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChangeRequestsChangeRequestIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.changeRequests(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostChangeRequestsChangeRequestId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.changeRequests>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.changeRequests>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.changeRequests>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.changeRequests>['post']>[0]
          options?: Parameters<ReturnType<typeof client.changeRequests>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostChangeRequestsChangeRequestIdMutationOptions<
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

export function getDeleteChangeRequestsChangeRequestIdMutationKey() {
  return ['changeRequests', '/changeRequests/{changeRequestId}', 'DELETE'] as const
}

export function getDeleteChangeRequestsChangeRequestIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.changeRequests>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.changeRequests>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.changeRequests>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.changeRequests>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.changeRequests>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteChangeRequestsChangeRequestIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.changeRequests(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteChangeRequestsChangeRequestId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.changeRequests>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.changeRequests>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.changeRequests>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.changeRequests>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.changeRequests>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteChangeRequestsChangeRequestIdMutationOptions<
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

export function getPostChangeRequestsChangeRequestIdAcceptMutationKey() {
  return ['changeRequests', '/changeRequests/{changeRequestId}/accept', 'POST'] as const
}

export function getPostChangeRequestsChangeRequestIdAcceptMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.changeRequests>['accept']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.changeRequests>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.changeRequests>['accept']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.changeRequests>['accept']['post']>[0]
      options?: Parameters<ReturnType<typeof client.changeRequests>['accept']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChangeRequestsChangeRequestIdAcceptMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.changeRequests(params).accept.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostChangeRequestsChangeRequestIdAccept<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.changeRequests>['accept']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.changeRequests>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.changeRequests>['accept']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.changeRequests>['accept']['post']>[0]
          options?: Parameters<ReturnType<typeof client.changeRequests>['accept']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostChangeRequestsChangeRequestIdAcceptMutationOptions<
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

export function getComplianceQueryKey(options?: Parameters<typeof client.compliance.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['compliance', '/compliance', keyArgs] as const
}

export function getComplianceQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.compliance.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.compliance.get>>['error'], null>,
>(options?: Parameters<typeof client.compliance.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.compliance.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getComplianceQueryKey>
  >({
    queryKey: getComplianceQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.compliance.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCompliance<
  TData = Extract<Awaited<ReturnType<typeof client.compliance.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.compliance.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.compliance.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getComplianceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.compliance.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getComplianceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCompliance<
  TData = Extract<Awaited<ReturnType<typeof client.compliance.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.compliance.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.compliance.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getComplianceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.compliance.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getComplianceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getComplianceNodesQueryKey(
  options?: Parameters<typeof client.compliance.nodes.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['compliance', '/compliance/nodes', keyArgs] as const
}

export function getComplianceNodesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.compliance.nodes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.compliance.nodes.get>>['error'], null>,
>(options?: Parameters<typeof client.compliance.nodes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.compliance.nodes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getComplianceNodesQueryKey>
  >({
    queryKey: getComplianceNodesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.compliance.nodes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useComplianceNodes<
  TData = Extract<Awaited<ReturnType<typeof client.compliance.nodes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.compliance.nodes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.compliance.nodes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getComplianceNodesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.compliance.nodes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getComplianceNodesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseComplianceNodes<
  TData = Extract<Awaited<ReturnType<typeof client.compliance.nodes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.compliance.nodes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.compliance.nodes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getComplianceNodesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.compliance.nodes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getComplianceNodesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getComplianceNodesNodeIdQueryKey(
  params: Parameters<typeof client.compliance.nodes>[0],
  options?: Parameters<ReturnType<typeof client.compliance.nodes>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['compliance', '/compliance/nodes/{nodeId}', params, keyArgs] as const
}

export function getComplianceNodesNodeIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.compliance.nodes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.compliance.nodes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.compliance.nodes>[0],
  options?: Parameters<ReturnType<typeof client.compliance.nodes>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.compliance.nodes>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getComplianceNodesNodeIdQueryKey>
  >({
    queryKey: getComplianceNodesNodeIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.compliance
        .nodes(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useComplianceNodesNodeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.compliance.nodes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.compliance.nodes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.compliance.nodes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.compliance.nodes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getComplianceNodesNodeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.compliance.nodes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getComplianceNodesNodeIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseComplianceNodesNodeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.compliance.nodes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.compliance.nodes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.compliance.nodes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.compliance.nodes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getComplianceNodesNodeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.compliance.nodes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getComplianceNodesNodeIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getComplianceRulesQueryKey(
  options?: Parameters<typeof client.compliance.rules.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['compliance', '/compliance/rules', keyArgs] as const
}

export function getComplianceRulesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.compliance.rules.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.compliance.rules.get>>['error'], null>,
>(options?: Parameters<typeof client.compliance.rules.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.compliance.rules.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getComplianceRulesQueryKey>
  >({
    queryKey: getComplianceRulesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.compliance.rules.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useComplianceRules<
  TData = Extract<Awaited<ReturnType<typeof client.compliance.rules.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.compliance.rules.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.compliance.rules.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getComplianceRulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.compliance.rules.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getComplianceRulesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseComplianceRules<
  TData = Extract<Awaited<ReturnType<typeof client.compliance.rules.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.compliance.rules.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.compliance.rules.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getComplianceRulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.compliance.rules.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getComplianceRulesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getComplianceRulesRuleIdQueryKey(
  params: Parameters<typeof client.compliance.rules>[0],
  options?: Parameters<ReturnType<typeof client.compliance.rules>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['compliance', '/compliance/rules/{ruleId}', params, keyArgs] as const
}

export function getComplianceRulesRuleIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.compliance.rules>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.compliance.rules>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.compliance.rules>[0],
  options?: Parameters<ReturnType<typeof client.compliance.rules>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.compliance.rules>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getComplianceRulesRuleIdQueryKey>
  >({
    queryKey: getComplianceRulesRuleIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.compliance
        .rules(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useComplianceRulesRuleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.compliance.rules>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.compliance.rules>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.compliance.rules>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.compliance.rules>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getComplianceRulesRuleIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.compliance.rules>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getComplianceRulesRuleIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseComplianceRulesRuleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.compliance.rules>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.compliance.rules>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.compliance.rules>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.compliance.rules>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getComplianceRulesRuleIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.compliance.rules>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getComplianceRulesRuleIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCveQueryKey() {
  return ['cve', '/cve'] as const
}

export function getCveQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.cve.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cve.get>>['error'], null>,
>(options?: Parameters<typeof client.cve.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.cve.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCveQueryKey>
  >({
    queryKey: getCveQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.cve.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCve<
  TData = Extract<Awaited<ReturnType<typeof client.cve.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cve.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.cve.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCveQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.cve.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCveQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCve<
  TData = Extract<Awaited<ReturnType<typeof client.cve.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cve.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.cve.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCveQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.cve.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCveQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostCveCheckMutationKey() {
  return ['cve', '/cve/check', 'POST'] as const
}

export function getPostCveCheckMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.cve.check.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.cve.check.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.cve.check.post>[0]
      options?: Parameters<typeof client.cve.check.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCveCheckMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cve.check.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCveCheck<
  TError = Exclude<Awaited<ReturnType<typeof client.cve.check.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.cve.check.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.cve.check.post>[0]
          options?: Parameters<typeof client.cve.check.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCveCheckMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCveCheckConfigQueryKey() {
  return ['cve', '/cve/check/config'] as const
}

export function getCveCheckConfigQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.cve.check.config.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cve.check.config.get>>['error'], null>,
>(options?: Parameters<typeof client.cve.check.config.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.cve.check.config.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCveCheckConfigQueryKey>
  >({
    queryKey: getCveCheckConfigQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.cve.check.config.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCveCheckConfig<
  TData = Extract<Awaited<ReturnType<typeof client.cve.check.config.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cve.check.config.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.cve.check.config.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCveCheckConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.cve.check.config.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCveCheckConfigQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCveCheckConfig<
  TData = Extract<Awaited<ReturnType<typeof client.cve.check.config.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cve.check.config.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.cve.check.config.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCveCheckConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.cve.check.config.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCveCheckConfigQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostCveCheckConfigMutationKey() {
  return ['cve', '/cve/check/config', 'POST'] as const
}

export function getPostCveCheckConfigMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.cve.check.config.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.cve.check.config.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.cve.check.config.post>[0]
      options?: Parameters<typeof client.cve.check.config.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCveCheckConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cve.check.config.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCveCheckConfig<
  TError = Exclude<Awaited<ReturnType<typeof client.cve.check.config.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.cve.check.config.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.cve.check.config.post>[0]
          options?: Parameters<typeof client.cve.check.config.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCveCheckConfigMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCveCheckLastQueryKey() {
  return ['cve', '/cve/check/last'] as const
}

export function getCveCheckLastQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.cve.check.last.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cve.check.last.get>>['error'], null>,
>(options?: Parameters<typeof client.cve.check.last.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.cve.check.last.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCveCheckLastQueryKey>
  >({
    queryKey: getCveCheckLastQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.cve.check.last.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCveCheckLast<
  TData = Extract<Awaited<ReturnType<typeof client.cve.check.last.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cve.check.last.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.cve.check.last.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCveCheckLastQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.cve.check.last.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCveCheckLastQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCveCheckLast<
  TData = Extract<Awaited<ReturnType<typeof client.cve.check.last.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.cve.check.last.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.cve.check.last.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCveCheckLastQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.cve.check.last.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCveCheckLastQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostCveListMutationKey() {
  return ['cve', '/cve/list', 'POST'] as const
}

export function getPostCveListMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.cve.list.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.cve.list.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.cve.list.post>[0]
      options?: Parameters<typeof client.cve.list.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCveListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cve.list.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCveList<
  TError = Exclude<Awaited<ReturnType<typeof client.cve.list.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.cve.list.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.cve.list.post>[0]
          options?: Parameters<typeof client.cve.list.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCveListMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostCveUpdateIndexMutationKey() {
  return ['cve', '/cve/update/', 'POST'] as const
}

export function getPostCveUpdateIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.cve.update.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.cve.update.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.cve.update.post>[0]
      options?: Parameters<typeof client.cve.update.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCveUpdateIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cve.update.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCveUpdateIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.cve.update.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.cve.update.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.cve.update.post>[0]
          options?: Parameters<typeof client.cve.update.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCveUpdateIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostCveUpdateFsMutationKey() {
  return ['cve', '/cve/update/fs', 'POST'] as const
}

export function getPostCveUpdateFsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.cve.update.fs.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.cve.update.fs.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.cve.update.fs.post>[0]
      options?: Parameters<typeof client.cve.update.fs.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCveUpdateFsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cve.update.fs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCveUpdateFs<
  TError = Exclude<Awaited<ReturnType<typeof client.cve.update.fs.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.cve.update.fs.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.cve.update.fs.post>[0]
          options?: Parameters<typeof client.cve.update.fs.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCveUpdateFsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDatasourcesQueryKey() {
  return ['datasources', '/datasources'] as const
}

export function getDatasourcesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.datasources.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.datasources.get>>['error'], null>,
>(options?: Parameters<typeof client.datasources.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.datasources.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDatasourcesQueryKey>
  >({
    queryKey: getDatasourcesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.datasources.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDatasources<
  TData = Extract<Awaited<ReturnType<typeof client.datasources.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.datasources.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.datasources.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDatasourcesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.datasources.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDatasourcesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDatasources<
  TData = Extract<Awaited<ReturnType<typeof client.datasources.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.datasources.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.datasources.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDatasourcesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.datasources.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDatasourcesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutDatasourcesMutationKey() {
  return ['datasources', '/datasources', 'PUT'] as const
}

export function getPutDatasourcesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.datasources.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.datasources.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.datasources.put>[0]
      options?: Parameters<typeof client.datasources.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDatasourcesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.datasources.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDatasources<
  TError = Exclude<Awaited<ReturnType<typeof client.datasources.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.datasources.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.datasources.put>[0]
          options?: Parameters<typeof client.datasources.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutDatasourcesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostDatasourcesReloadMutationKey() {
  return ['datasources', '/datasources/reload', 'POST'] as const
}

export function getPostDatasourcesReloadMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.datasources.reload.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.datasources.reload.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.datasources.reload.post>[0]
      options?: Parameters<typeof client.datasources.reload.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDatasourcesReloadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.datasources.reload.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDatasourcesReload<
  TError = Exclude<Awaited<ReturnType<typeof client.datasources.reload.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.datasources.reload.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.datasources.reload.post>[0]
          options?: Parameters<typeof client.datasources.reload.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDatasourcesReloadMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostDatasourcesReloadDatasourceIdMutationKey() {
  return ['datasources', '/datasources/reload/{datasourceId}', 'POST'] as const
}

export function getPostDatasourcesReloadDatasourceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.datasources.reload>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.datasources.reload>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.datasources.reload>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.datasources.reload>['post']>[0]
      options?: Parameters<ReturnType<typeof client.datasources.reload>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDatasourcesReloadDatasourceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.datasources.reload(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDatasourcesReloadDatasourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.datasources.reload>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.datasources.reload>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.datasources.reload>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.datasources.reload>['post']>[0]
          options?: Parameters<ReturnType<typeof client.datasources.reload>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDatasourcesReloadDatasourceIdMutationOptions<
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

export function getDatasourcesDatasourceIdQueryKey(
  params: Parameters<typeof client.datasources>[0],
) {
  return ['datasources', '/datasources/{datasourceId}', params] as const
}

export function getDatasourcesDatasourceIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.datasources>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.datasources>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.datasources>[0],
  options?: Parameters<ReturnType<typeof client.datasources>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.datasources>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDatasourcesDatasourceIdQueryKey>
  >({
    queryKey: getDatasourcesDatasourceIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .datasources(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDatasourcesDatasourceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.datasources>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.datasources>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.datasources>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.datasources>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDatasourcesDatasourceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.datasources>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDatasourcesDatasourceIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDatasourcesDatasourceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.datasources>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.datasources>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.datasources>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.datasources>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDatasourcesDatasourceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.datasources>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDatasourcesDatasourceIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostDatasourcesDatasourceIdMutationKey() {
  return ['datasources', '/datasources/{datasourceId}', 'POST'] as const
}

export function getPostDatasourcesDatasourceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.datasources>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.datasources>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.datasources>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.datasources>['post']>[0]
      options?: Parameters<ReturnType<typeof client.datasources>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDatasourcesDatasourceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.datasources(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDatasourcesDatasourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.datasources>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.datasources>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.datasources>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.datasources>['post']>[0]
          options?: Parameters<ReturnType<typeof client.datasources>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDatasourcesDatasourceIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteDatasourcesDatasourceIdMutationKey() {
  return ['datasources', '/datasources/{datasourceId}', 'DELETE'] as const
}

export function getDeleteDatasourcesDatasourceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.datasources>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.datasources>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.datasources>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.datasources>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.datasources>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDatasourcesDatasourceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.datasources(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDatasourcesDatasourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.datasources>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.datasources>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.datasources>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.datasources>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.datasources>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteDatasourcesDatasourceIdMutationOptions<TError, TOnMutateResult>(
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

export function getDirectivesQueryKey() {
  return ['directives', '/directives'] as const
}

export function getDirectivesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.directives.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.directives.get>>['error'], null>,
>(options?: Parameters<typeof client.directives.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.directives.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDirectivesQueryKey>
  >({
    queryKey: getDirectivesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.directives.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDirectives<
  TData = Extract<Awaited<ReturnType<typeof client.directives.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.directives.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.directives.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDirectivesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.directives.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDirectivesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDirectives<
  TData = Extract<Awaited<ReturnType<typeof client.directives.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.directives.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.directives.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDirectivesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.directives.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDirectivesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutDirectivesMutationKey() {
  return ['directives', '/directives', 'PUT'] as const
}

export function getPutDirectivesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.directives.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.directives.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.directives.put>[0]
      options?: Parameters<typeof client.directives.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDirectivesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.directives.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDirectives<
  TError = Exclude<Awaited<ReturnType<typeof client.directives.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.directives.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.directives.put>[0]
          options?: Parameters<typeof client.directives.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutDirectivesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDirectivesDirectiveIdQueryKey(params: Parameters<typeof client.directives>[0]) {
  return ['directives', '/directives/{directiveId}', params] as const
}

export function getDirectivesDirectiveIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.directives>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.directives>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.directives>[0],
  options?: Parameters<ReturnType<typeof client.directives>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.directives>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDirectivesDirectiveIdQueryKey>
  >({
    queryKey: getDirectivesDirectiveIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .directives(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDirectivesDirectiveId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.directives>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.directives>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.directives>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.directives>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDirectivesDirectiveIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.directives>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDirectivesDirectiveIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDirectivesDirectiveId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.directives>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.directives>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.directives>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.directives>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDirectivesDirectiveIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.directives>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDirectivesDirectiveIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostDirectivesDirectiveIdMutationKey() {
  return ['directives', '/directives/{directiveId}', 'POST'] as const
}

export function getPostDirectivesDirectiveIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.directives>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.directives>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.directives>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.directives>['post']>[0]
      options?: Parameters<ReturnType<typeof client.directives>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDirectivesDirectiveIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.directives(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDirectivesDirectiveId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.directives>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.directives>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.directives>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.directives>['post']>[0]
          options?: Parameters<ReturnType<typeof client.directives>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDirectivesDirectiveIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteDirectivesDirectiveIdMutationKey() {
  return ['directives', '/directives/{directiveId}', 'DELETE'] as const
}

export function getDeleteDirectivesDirectiveIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.directives>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.directives>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.directives>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.directives>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.directives>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDirectivesDirectiveIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.directives(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDirectivesDirectiveId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.directives>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.directives>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.directives>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.directives>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.directives>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteDirectivesDirectiveIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostDirectivesDirectiveIdCheckMutationKey() {
  return ['directives', '/directives/{directiveId}/check', 'POST'] as const
}

export function getPostDirectivesDirectiveIdCheckMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.directives>['check']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.directives>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.directives>['check']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.directives>['check']['post']>[0]
      options?: Parameters<ReturnType<typeof client.directives>['check']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDirectivesDirectiveIdCheckMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.directives(params).check.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDirectivesDirectiveIdCheck<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.directives>['check']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.directives>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.directives>['check']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.directives>['check']['post']>[0]
          options?: Parameters<ReturnType<typeof client.directives>['check']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDirectivesDirectiveIdCheckMutationOptions<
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

export function getGroupsQueryKey() {
  return ['groups', '/groups'] as const
}

export function getGroupsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.groups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.groups.get>>['error'], null>,
>(options?: Parameters<typeof client.groups.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.groups.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGroupsQueryKey>
  >({
    queryKey: getGroupsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.groups.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useGroups<
  TData = Extract<Awaited<ReturnType<typeof client.groups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.groups.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.groups.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.groups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getGroupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGroups<
  TData = Extract<Awaited<ReturnType<typeof client.groups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.groups.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.groups.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.groups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getGroupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutGroupsMutationKey() {
  return ['groups', '/groups', 'PUT'] as const
}

export function getPutGroupsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.groups.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.groups.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.groups.put>[0]
      options?: Parameters<typeof client.groups.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.groups.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.groups.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.groups.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.groups.put>[0]
          options?: Parameters<typeof client.groups.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutGroupsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutGroupsCategoriesMutationKey() {
  return ['groups', '/groups/categories', 'PUT'] as const
}

export function getPutGroupsCategoriesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.groups.categories.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.groups.categories.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.groups.categories.put>[0]
      options?: Parameters<typeof client.groups.categories.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutGroupsCategoriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.groups.categories.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutGroupsCategories<
  TError = Exclude<Awaited<ReturnType<typeof client.groups.categories.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.groups.categories.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.groups.categories.put>[0]
          options?: Parameters<typeof client.groups.categories.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutGroupsCategoriesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getGroupsCategoriesGroupCategoryIdQueryKey(
  params: Parameters<typeof client.groups.categories>[0],
) {
  return ['groups', '/groups/categories/{groupCategoryId}', params] as const
}

export function getGroupsCategoriesGroupCategoryIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups.categories>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups.categories>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups.categories>[0],
  options?: Parameters<ReturnType<typeof client.groups.categories>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.groups.categories>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGroupsCategoriesGroupCategoryIdQueryKey>
  >({
    queryKey: getGroupsCategoriesGroupCategoryIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.groups
        .categories(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useGroupsCategoriesGroupCategoryId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups.categories>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups.categories>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups.categories>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.groups.categories>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupsCategoriesGroupCategoryIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.groups.categories>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getGroupsCategoriesGroupCategoryIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGroupsCategoriesGroupCategoryId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups.categories>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups.categories>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups.categories>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.groups.categories>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupsCategoriesGroupCategoryIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.groups.categories>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getGroupsCategoriesGroupCategoryIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostGroupsCategoriesGroupCategoryIdMutationKey() {
  return ['groups', '/groups/categories/{groupCategoryId}', 'POST'] as const
}

export function getPostGroupsCategoriesGroupCategoryIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups.categories>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.groups.categories>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.groups.categories>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.groups.categories>['post']>[0]
      options?: Parameters<ReturnType<typeof client.groups.categories>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGroupsCategoriesGroupCategoryIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.groups.categories(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGroupsCategoriesGroupCategoryId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups.categories>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.groups.categories>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.groups.categories>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.groups.categories>['post']>[0]
          options?: Parameters<ReturnType<typeof client.groups.categories>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostGroupsCategoriesGroupCategoryIdMutationOptions<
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

export function getDeleteGroupsCategoriesGroupCategoryIdMutationKey() {
  return ['groups', '/groups/categories/{groupCategoryId}', 'DELETE'] as const
}

export function getDeleteGroupsCategoriesGroupCategoryIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups.categories>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.groups.categories>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.groups.categories>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.groups.categories>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.groups.categories>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteGroupsCategoriesGroupCategoryIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.groups.categories(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteGroupsCategoriesGroupCategoryId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups.categories>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.groups.categories>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.groups.categories>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.groups.categories>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.groups.categories>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteGroupsCategoriesGroupCategoryIdMutationOptions<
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

export function getGroupsTreeQueryKey() {
  return ['groups', '/groups/tree'] as const
}

export function getGroupsTreeQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.groups.tree.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.groups.tree.get>>['error'], null>,
>(options?: Parameters<typeof client.groups.tree.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.groups.tree.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGroupsTreeQueryKey>
  >({
    queryKey: getGroupsTreeQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.groups.tree.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useGroupsTree<
  TData = Extract<Awaited<ReturnType<typeof client.groups.tree.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.groups.tree.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.groups.tree.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGroupsTreeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.groups.tree.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getGroupsTreeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGroupsTree<
  TData = Extract<Awaited<ReturnType<typeof client.groups.tree.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.groups.tree.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.groups.tree.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGroupsTreeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.groups.tree.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getGroupsTreeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getGroupsGroupIdQueryKey(params: Parameters<typeof client.groups>[0]) {
  return ['groups', '/groups/{groupId}', params] as const
}

export function getGroupsGroupIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.groups>[0],
  options?: Parameters<ReturnType<typeof client.groups>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGroupsGroupIdQueryKey>
  >({
    queryKey: getGroupsGroupIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .groups(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useGroupsGroupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.groups>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupsGroupIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.groups>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getGroupsGroupIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGroupsGroupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.groups>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.groups>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupsGroupIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.groups>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getGroupsGroupIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostGroupsGroupIdMutationKey() {
  return ['groups', '/groups/{groupId}', 'POST'] as const
}

export function getPostGroupsGroupIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.groups>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.groups>['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.groups>['post']>[0]
      options?: Parameters<ReturnType<typeof client.groups>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGroupsGroupIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.groups(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGroupsGroupId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.groups>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.groups>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.groups>['post']>[0]
          options?: Parameters<ReturnType<typeof client.groups>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostGroupsGroupIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteGroupsGroupIdMutationKey() {
  return ['groups', '/groups/{groupId}', 'DELETE'] as const
}

export function getDeleteGroupsGroupIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.groups>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.groups>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.groups>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.groups>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteGroupsGroupIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.groups(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteGroupsGroupId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.groups>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.groups>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.groups>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.groups>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.groups>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteGroupsGroupIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostGroupsGroupIdReloadMutationKey() {
  return ['groups', '/groups/{groupId}/reload', 'POST'] as const
}

export function getPostGroupsGroupIdReloadMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['reload']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.groups>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.groups>['reload']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.groups>['reload']['post']>[0]
      options?: Parameters<ReturnType<typeof client.groups>['reload']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGroupsGroupIdReloadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.groups(params).reload.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGroupsGroupIdReload<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['reload']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.groups>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.groups>['reload']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.groups>['reload']['post']>[0]
          options?: Parameters<ReturnType<typeof client.groups>['reload']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostGroupsGroupIdReloadMutationOptions<TError, TOnMutateResult>(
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

export function getInfoQueryKey() {
  return ['info', '/info'] as const
}

export function getInfoQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.info.get>>['error'], null>,
>(options?: Parameters<typeof client.info.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.info.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getInfoQueryKey>
  >({
    queryKey: getInfoQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.info.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useInfo<
  TData = Extract<Awaited<ReturnType<typeof client.info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.info.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.info.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.info.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseInfo<
  TData = Extract<Awaited<ReturnType<typeof client.info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.info.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.info.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.info.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getInfoDetailsEndpointNameQueryKey(
  params: Parameters<typeof client.info.details>[0],
) {
  return ['info', '/info/details/{endpointName}', params] as const
}

export function getInfoDetailsEndpointNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.info.details>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.info.details>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.info.details>[0],
  options?: Parameters<ReturnType<typeof client.info.details>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.info.details>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInfoDetailsEndpointNameQueryKey>
  >({
    queryKey: getInfoDetailsEndpointNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.info
        .details(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useInfoDetailsEndpointName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.info.details>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.info.details>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.info.details>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.info.details>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInfoDetailsEndpointNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.info.details>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getInfoDetailsEndpointNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseInfoDetailsEndpointName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.info.details>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.info.details>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.info.details>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.info.details>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInfoDetailsEndpointNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.info.details>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getInfoDetailsEndpointNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getInfoSectionIdQueryKey(params: Parameters<typeof client.info>[0]) {
  return ['info', '/info/{sectionId}', params] as const
}

export function getInfoSectionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.info>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.info>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.info>[0],
  options?: Parameters<ReturnType<typeof client.info>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.info>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getInfoSectionIdQueryKey>
  >({
    queryKey: getInfoSectionIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .info(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useInfoSectionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.info>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.info>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.info>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.info>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInfoSectionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.info>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getInfoSectionIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseInfoSectionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.info>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.info>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.info>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.info>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInfoSectionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.info>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getInfoSectionIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getInventoriesInfoQueryKey() {
  return ['inventories', '/inventories/info'] as const
}

export function getInventoriesInfoQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.inventories.info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.inventories.info.get>>['error'], null>,
>(options?: Parameters<typeof client.inventories.info.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.inventories.info.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getInventoriesInfoQueryKey>
  >({
    queryKey: getInventoriesInfoQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.inventories.info.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useInventoriesInfo<
  TData = Extract<Awaited<ReturnType<typeof client.inventories.info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.inventories.info.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.inventories.info.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getInventoriesInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.inventories.info.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getInventoriesInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseInventoriesInfo<
  TData = Extract<Awaited<ReturnType<typeof client.inventories.info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.inventories.info.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.inventories.info.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getInventoriesInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.inventories.info.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getInventoriesInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostInventoriesUploadMutationKey() {
  return ['inventories', '/inventories/upload', 'POST'] as const
}

export function getPostInventoriesUploadMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.inventories.upload.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.inventories.upload.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.inventories.upload.post>[0]
      options?: Parameters<typeof client.inventories.upload.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInventoriesUploadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.inventories.upload.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostInventoriesUpload<
  TError = Exclude<Awaited<ReturnType<typeof client.inventories.upload.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.inventories.upload.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.inventories.upload.post>[0]
          options?: Parameters<typeof client.inventories.upload.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostInventoriesUploadMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostInventoriesWatcherRestartMutationKey() {
  return ['inventories', '/inventories/watcher/restart', 'POST'] as const
}

export function getPostInventoriesWatcherRestartMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.inventories.watcher.restart.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.inventories.watcher.restart.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.inventories.watcher.restart.post>[0]
      options?: Parameters<typeof client.inventories.watcher.restart.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInventoriesWatcherRestartMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.inventories.watcher.restart.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostInventoriesWatcherRestart<
  TError = Exclude<
    Awaited<ReturnType<typeof client.inventories.watcher.restart.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.inventories.watcher.restart.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.inventories.watcher.restart.post>[0]
          options?: Parameters<typeof client.inventories.watcher.restart.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostInventoriesWatcherRestartMutationOptions<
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

export function getPostInventoriesWatcherStartMutationKey() {
  return ['inventories', '/inventories/watcher/start', 'POST'] as const
}

export function getPostInventoriesWatcherStartMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.inventories.watcher.start.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.inventories.watcher.start.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.inventories.watcher.start.post>[0]
      options?: Parameters<typeof client.inventories.watcher.start.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInventoriesWatcherStartMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.inventories.watcher.start.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostInventoriesWatcherStart<
  TError = Exclude<
    Awaited<ReturnType<typeof client.inventories.watcher.start.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.inventories.watcher.start.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.inventories.watcher.start.post>[0]
          options?: Parameters<typeof client.inventories.watcher.start.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostInventoriesWatcherStartMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostInventoriesWatcherStopMutationKey() {
  return ['inventories', '/inventories/watcher/stop', 'POST'] as const
}

export function getPostInventoriesWatcherStopMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.inventories.watcher.stop.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.inventories.watcher.stop.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.inventories.watcher.stop.post>[0]
      options?: Parameters<typeof client.inventories.watcher.stop.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInventoriesWatcherStopMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.inventories.watcher.stop.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostInventoriesWatcherStop<
  TError = Exclude<Awaited<ReturnType<typeof client.inventories.watcher.stop.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.inventories.watcher.stop.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.inventories.watcher.stop.post>[0]
          options?: Parameters<typeof client.inventories.watcher.stop.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostInventoriesWatcherStopMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMethodsQueryKey() {
  return ['methods', '/methods'] as const
}

export function getMethodsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.methods.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.methods.get>>['error'], null>,
>(options?: Parameters<typeof client.methods.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.methods.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMethodsQueryKey>
  >({
    queryKey: getMethodsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.methods.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMethods<
  TData = Extract<Awaited<ReturnType<typeof client.methods.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.methods.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.methods.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMethodsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.methods.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMethodsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMethods<
  TData = Extract<Awaited<ReturnType<typeof client.methods.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.methods.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.methods.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMethodsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.methods.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMethodsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostMethodsReloadMutationKey() {
  return ['methods', '/methods/reload', 'POST'] as const
}

export function getPostMethodsReloadMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.methods.reload.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.methods.reload.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.methods.reload.post>[0]
      options?: Parameters<typeof client.methods.reload.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMethodsReloadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.methods.reload.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMethodsReload<
  TError = Exclude<Awaited<ReturnType<typeof client.methods.reload.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.methods.reload.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.methods.reload.post>[0]
          options?: Parameters<typeof client.methods.reload.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMethodsReloadMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getNodesQueryKey(options?: Parameters<typeof client.nodes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['nodes', '/nodes', keyArgs] as const
}

export function getNodesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.nodes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nodes.get>>['error'], null>,
>(options?: Parameters<typeof client.nodes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.nodes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNodesQueryKey>
  >({
    queryKey: getNodesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.nodes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNodes<
  TData = Extract<Awaited<ReturnType<typeof client.nodes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nodes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.nodes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNodesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.nodes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getNodesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNodes<
  TData = Extract<Awaited<ReturnType<typeof client.nodes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nodes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.nodes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNodesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.nodes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getNodesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutNodesMutationKey() {
  return ['nodes', '/nodes', 'PUT'] as const
}

export function getPutNodesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.nodes.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.nodes.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.nodes.put>[0]
      options?: Parameters<typeof client.nodes.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutNodesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.nodes.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutNodes<
  TError = Exclude<Awaited<ReturnType<typeof client.nodes.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.nodes.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.nodes.put>[0]
          options?: Parameters<typeof client.nodes.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutNodesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostNodesApplyPolicyMutationKey() {
  return ['nodes', '/nodes/applyPolicy', 'POST'] as const
}

export function getPostNodesApplyPolicyMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.nodes.applyPolicy.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.nodes.applyPolicy.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.nodes.applyPolicy.post>[0]
      options?: Parameters<typeof client.nodes.applyPolicy.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNodesApplyPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.nodes.applyPolicy.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNodesApplyPolicy<
  TError = Exclude<Awaited<ReturnType<typeof client.nodes.applyPolicy.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.nodes.applyPolicy.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.nodes.applyPolicy.post>[0]
          options?: Parameters<typeof client.nodes.applyPolicy.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostNodesApplyPolicyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getNodesPendingQueryKey(options?: Parameters<typeof client.nodes.pending.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['nodes', '/nodes/pending', keyArgs] as const
}

export function getNodesPendingQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.nodes.pending.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nodes.pending.get>>['error'], null>,
>(options?: Parameters<typeof client.nodes.pending.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.nodes.pending.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNodesPendingQueryKey>
  >({
    queryKey: getNodesPendingQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.nodes.pending.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNodesPending<
  TData = Extract<Awaited<ReturnType<typeof client.nodes.pending.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nodes.pending.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.nodes.pending.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNodesPendingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.nodes.pending.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getNodesPendingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNodesPending<
  TData = Extract<Awaited<ReturnType<typeof client.nodes.pending.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nodes.pending.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.nodes.pending.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNodesPendingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.nodes.pending.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getNodesPendingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostNodesPendingNodeIdMutationKey() {
  return ['nodes', '/nodes/pending/{nodeId}', 'POST'] as const
}

export function getPostNodesPendingNodeIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.nodes.pending>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.nodes.pending>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.nodes.pending>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.nodes.pending>['post']>[0]
      options?: Parameters<ReturnType<typeof client.nodes.pending>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNodesPendingNodeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.nodes.pending(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNodesPendingNodeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.nodes.pending>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.nodes.pending>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.nodes.pending>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.nodes.pending>['post']>[0]
          options?: Parameters<ReturnType<typeof client.nodes.pending>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostNodesPendingNodeIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getNodesStatusQueryKey(options: Parameters<typeof client.nodes.status.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['nodes', '/nodes/status', keyArgs] as const
}

export function getNodesStatusQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.nodes.status.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nodes.status.get>>['error'], null>,
>(options: Parameters<typeof client.nodes.status.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.nodes.status.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNodesStatusQueryKey>
  >({
    queryKey: getNodesStatusQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.nodes.status.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNodesStatus<
  TData = Extract<Awaited<ReturnType<typeof client.nodes.status.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nodes.status.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.nodes.status.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNodesStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.nodes.status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getNodesStatusQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNodesStatus<
  TData = Extract<Awaited<ReturnType<typeof client.nodes.status.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nodes.status.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.nodes.status.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNodesStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.nodes.status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getNodesStatusQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getNodesNodeIdQueryKey(
  params: Parameters<typeof client.nodes>[0],
  options?: Parameters<ReturnType<typeof client.nodes>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['nodes', '/nodes/{nodeId}', params, keyArgs] as const
}

export function getNodesNodeIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.nodes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.nodes>[0],
  options?: Parameters<ReturnType<typeof client.nodes>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.nodes>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNodesNodeIdQueryKey>
  >({
    queryKey: getNodesNodeIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .nodes(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNodesNodeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.nodes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.nodes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.nodes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNodesNodeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.nodes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getNodesNodeIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNodesNodeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.nodes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.nodes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.nodes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNodesNodeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.nodes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getNodesNodeIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostNodesNodeIdMutationKey() {
  return ['nodes', '/nodes/{nodeId}', 'POST'] as const
}

export function getPostNodesNodeIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.nodes>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.nodes>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.nodes>['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.nodes>['post']>[0]
      options?: Parameters<ReturnType<typeof client.nodes>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNodesNodeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.nodes(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNodesNodeId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.nodes>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.nodes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.nodes>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.nodes>['post']>[0]
          options?: Parameters<ReturnType<typeof client.nodes>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostNodesNodeIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteNodesNodeIdMutationKey() {
  return ['nodes', '/nodes/{nodeId}', 'DELETE'] as const
}

export function getDeleteNodesNodeIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.nodes>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.nodes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.nodes>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.nodes>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.nodes>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteNodesNodeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.nodes(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteNodesNodeId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.nodes>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.nodes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.nodes>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.nodes>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.nodes>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteNodesNodeIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostNodesNodeIdApplyPolicyMutationKey() {
  return ['nodes', '/nodes/{nodeId}/applyPolicy', 'POST'] as const
}

export function getPostNodesNodeIdApplyPolicyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['applyPolicy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.nodes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.nodes>['applyPolicy']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.nodes>['applyPolicy']['post']>[0]
      options?: Parameters<ReturnType<typeof client.nodes>['applyPolicy']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNodesNodeIdApplyPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.nodes(params).applyPolicy.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNodesNodeIdApplyPolicy<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['applyPolicy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.nodes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.nodes>['applyPolicy']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.nodes>['applyPolicy']['post']>[0]
          options?: Parameters<ReturnType<typeof client.nodes>['applyPolicy']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostNodesNodeIdApplyPolicyMutationOptions<TError, TOnMutateResult>(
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

export function getPostNodesNodeIdFetchDataMutationKey() {
  return ['nodes', '/nodes/{nodeId}/fetchData', 'POST'] as const
}

export function getPostNodesNodeIdFetchDataMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['fetchData']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.nodes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.nodes>['fetchData']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.nodes>['fetchData']['post']>[0]
      options?: Parameters<ReturnType<typeof client.nodes>['fetchData']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNodesNodeIdFetchDataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.nodes(params).fetchData.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNodesNodeIdFetchData<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['fetchData']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.nodes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.nodes>['fetchData']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.nodes>['fetchData']['post']>[0]
          options?: Parameters<ReturnType<typeof client.nodes>['fetchData']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostNodesNodeIdFetchDataMutationOptions<TError, TOnMutateResult>(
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

export function getPostNodesNodeIdFetchDataDatasourceIdMutationKey() {
  return ['nodes', '/nodes/{nodeId}/fetchData/{datasourceId}', 'POST'] as const
}

export function getPostNodesNodeIdFetchDataDatasourceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.nodes>['fetchData']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.nodes>[0],
  params2: Parameters<ReturnType<typeof client.nodes>['fetchData']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.nodes>['fetchData']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.nodes>['fetchData']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.nodes>['fetchData']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNodesNodeIdFetchDataDatasourceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.nodes(params).fetchData(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNodesNodeIdFetchDataDatasourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.nodes>['fetchData']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.nodes>[0],
  params2: Parameters<ReturnType<typeof client.nodes>['fetchData']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.nodes>['fetchData']>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.nodes>['fetchData']>['post']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.nodes>['fetchData']>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostNodesNodeIdFetchDataDatasourceIdMutationOptions<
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

export function getNodesNodeIdInheritedPropertiesQueryKey(
  params: Parameters<typeof client.nodes>[0],
) {
  return ['nodes', '/nodes/{nodeId}/inheritedProperties', params] as const
}

export function getNodesNodeIdInheritedPropertiesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['inheritedProperties']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['inheritedProperties']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.nodes>[0],
  options?: Parameters<ReturnType<typeof client.nodes>['inheritedProperties']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.nodes>['inheritedProperties']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNodesNodeIdInheritedPropertiesQueryKey>
  >({
    queryKey: getNodesNodeIdInheritedPropertiesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .nodes(params)
        .inheritedProperties.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNodesNodeIdInheritedProperties<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['inheritedProperties']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['inheritedProperties']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.nodes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.nodes>['inheritedProperties']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNodesNodeIdInheritedPropertiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.nodes>['inheritedProperties']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNodesNodeIdInheritedPropertiesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNodesNodeIdInheritedProperties<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['inheritedProperties']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.nodes>['inheritedProperties']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.nodes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.nodes>['inheritedProperties']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNodesNodeIdInheritedPropertiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.nodes>['inheritedProperties']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNodesNodeIdInheritedPropertiesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getParametersQueryKey() {
  return ['parameters', '/parameters'] as const
}

export function getParametersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.parameters.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.parameters.get>>['error'], null>,
>(options?: Parameters<typeof client.parameters.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.parameters.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getParametersQueryKey>
  >({
    queryKey: getParametersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.parameters.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useParameters<
  TData = Extract<Awaited<ReturnType<typeof client.parameters.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.parameters.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.parameters.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getParametersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.parameters.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getParametersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseParameters<
  TData = Extract<Awaited<ReturnType<typeof client.parameters.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.parameters.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.parameters.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getParametersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.parameters.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getParametersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutParametersMutationKey() {
  return ['parameters', '/parameters', 'PUT'] as const
}

export function getPutParametersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.parameters.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.parameters.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.parameters.put>[0]
      options?: Parameters<typeof client.parameters.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutParametersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.parameters.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutParameters<
  TError = Exclude<Awaited<ReturnType<typeof client.parameters.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.parameters.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.parameters.put>[0]
          options?: Parameters<typeof client.parameters.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutParametersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getParametersParameterIdQueryKey(params: Parameters<typeof client.parameters>[0]) {
  return ['parameters', '/parameters/{parameterId}', params] as const
}

export function getParametersParameterIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.parameters>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.parameters>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.parameters>[0],
  options?: Parameters<ReturnType<typeof client.parameters>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.parameters>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getParametersParameterIdQueryKey>
  >({
    queryKey: getParametersParameterIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .parameters(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useParametersParameterId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.parameters>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.parameters>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.parameters>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.parameters>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getParametersParameterIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.parameters>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getParametersParameterIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseParametersParameterId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.parameters>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.parameters>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.parameters>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.parameters>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getParametersParameterIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.parameters>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getParametersParameterIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostParametersParameterIdMutationKey() {
  return ['parameters', '/parameters/{parameterId}', 'POST'] as const
}

export function getPostParametersParameterIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.parameters>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.parameters>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.parameters>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.parameters>['post']>[0]
      options?: Parameters<ReturnType<typeof client.parameters>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostParametersParameterIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.parameters(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostParametersParameterId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.parameters>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.parameters>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.parameters>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.parameters>['post']>[0]
          options?: Parameters<ReturnType<typeof client.parameters>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostParametersParameterIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteParametersParameterIdMutationKey() {
  return ['parameters', '/parameters/{parameterId}', 'DELETE'] as const
}

export function getDeleteParametersParameterIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.parameters>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.parameters>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.parameters>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.parameters>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.parameters>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteParametersParameterIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.parameters(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteParametersParameterId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.parameters>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.parameters>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.parameters>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.parameters>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.parameters>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteParametersParameterIdMutationOptions<TError, TOnMutateResult>(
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

export function getRulesQueryKey() {
  return ['rules', '/rules'] as const
}

export function getRulesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.rules.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rules.get>>['error'], null>,
>(options?: Parameters<typeof client.rules.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.rules.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRulesQueryKey>
  >({
    queryKey: getRulesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.rules.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRules<
  TData = Extract<Awaited<ReturnType<typeof client.rules.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rules.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.rules.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.rules.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRulesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRules<
  TData = Extract<Awaited<ReturnType<typeof client.rules.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rules.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.rules.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.rules.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRulesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutRulesMutationKey() {
  return ['rules', '/rules', 'PUT'] as const
}

export function getPutRulesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.rules.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.rules.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.rules.put>[0]
      options?: Parameters<typeof client.rules.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.rules.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutRules<
  TError = Exclude<Awaited<ReturnType<typeof client.rules.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.rules.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.rules.put>[0]
          options?: Parameters<typeof client.rules.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutRulesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutRulesCategoriesMutationKey() {
  return ['rules', '/rules/categories', 'PUT'] as const
}

export function getPutRulesCategoriesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.rules.categories.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.rules.categories.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.rules.categories.put>[0]
      options?: Parameters<typeof client.rules.categories.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRulesCategoriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.rules.categories.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutRulesCategories<
  TError = Exclude<Awaited<ReturnType<typeof client.rules.categories.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.rules.categories.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.rules.categories.put>[0]
          options?: Parameters<typeof client.rules.categories.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutRulesCategoriesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getRulesCategoriesRuleCategoryIdQueryKey(
  params: Parameters<typeof client.rules.categories>[0],
) {
  return ['rules', '/rules/categories/{ruleCategoryId}', params] as const
}

export function getRulesCategoriesRuleCategoryIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.rules.categories>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rules.categories>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.rules.categories>[0],
  options?: Parameters<ReturnType<typeof client.rules.categories>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.rules.categories>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRulesCategoriesRuleCategoryIdQueryKey>
  >({
    queryKey: getRulesCategoriesRuleCategoryIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.rules
        .categories(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRulesCategoriesRuleCategoryId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.rules.categories>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rules.categories>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.rules.categories>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.rules.categories>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRulesCategoriesRuleCategoryIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.rules.categories>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRulesCategoriesRuleCategoryIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRulesCategoriesRuleCategoryId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.rules.categories>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rules.categories>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.rules.categories>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.rules.categories>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRulesCategoriesRuleCategoryIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.rules.categories>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRulesCategoriesRuleCategoryIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostRulesCategoriesRuleCategoryIdMutationKey() {
  return ['rules', '/rules/categories/{ruleCategoryId}', 'POST'] as const
}

export function getPostRulesCategoriesRuleCategoryIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rules.categories>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.rules.categories>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.rules.categories>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.rules.categories>['post']>[0]
      options?: Parameters<ReturnType<typeof client.rules.categories>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRulesCategoriesRuleCategoryIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.rules.categories(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRulesCategoriesRuleCategoryId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rules.categories>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.rules.categories>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.rules.categories>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.rules.categories>['post']>[0]
          options?: Parameters<ReturnType<typeof client.rules.categories>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRulesCategoriesRuleCategoryIdMutationOptions<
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

export function getDeleteRulesCategoriesRuleCategoryIdMutationKey() {
  return ['rules', '/rules/categories/{ruleCategoryId}', 'DELETE'] as const
}

export function getDeleteRulesCategoriesRuleCategoryIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rules.categories>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.rules.categories>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.rules.categories>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.rules.categories>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.rules.categories>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRulesCategoriesRuleCategoryIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.rules.categories(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRulesCategoriesRuleCategoryId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.rules.categories>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.rules.categories>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.rules.categories>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.rules.categories>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.rules.categories>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteRulesCategoriesRuleCategoryIdMutationOptions<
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

export function getRulesTreeQueryKey() {
  return ['rules', '/rules/tree'] as const
}

export function getRulesTreeQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.rules.tree.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rules.tree.get>>['error'], null>,
>(options?: Parameters<typeof client.rules.tree.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.rules.tree.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRulesTreeQueryKey>
  >({
    queryKey: getRulesTreeQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.rules.tree.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRulesTree<
  TData = Extract<Awaited<ReturnType<typeof client.rules.tree.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rules.tree.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.rules.tree.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRulesTreeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.rules.tree.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRulesTreeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRulesTree<
  TData = Extract<Awaited<ReturnType<typeof client.rules.tree.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.rules.tree.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.rules.tree.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRulesTreeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.rules.tree.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRulesTreeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getRulesRuleIdQueryKey(params: Parameters<typeof client.rules>[0]) {
  return ['rules', '/rules/{ruleId}', params] as const
}

export function getRulesRuleIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.rules>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.rules>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.rules>[0],
  options?: Parameters<ReturnType<typeof client.rules>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.rules>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRulesRuleIdQueryKey>
  >({
    queryKey: getRulesRuleIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .rules(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useRulesRuleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.rules>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.rules>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.rules>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.rules>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRulesRuleIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.rules>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRulesRuleIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRulesRuleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.rules>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.rules>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.rules>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.rules>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRulesRuleIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.rules>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRulesRuleIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostRulesRuleIdMutationKey() {
  return ['rules', '/rules/{ruleId}', 'POST'] as const
}

export function getPostRulesRuleIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.rules>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.rules>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.rules>['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.rules>['post']>[0]
      options?: Parameters<ReturnType<typeof client.rules>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRulesRuleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.rules(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRulesRuleId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.rules>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.rules>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.rules>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.rules>['post']>[0]
          options?: Parameters<ReturnType<typeof client.rules>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRulesRuleIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteRulesRuleIdMutationKey() {
  return ['rules', '/rules/{ruleId}', 'DELETE'] as const
}

export function getDeleteRulesRuleIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.rules>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.rules>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.rules>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.rules>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.rules>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteRulesRuleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.rules(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteRulesRuleId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.rules>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.rules>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.rules>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.rules>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.rules>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteRulesRuleIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostScaleoutrelayDemoteNodeIdMutationKey() {
  return ['scaleoutrelay', '/scaleoutrelay/demote/{nodeId}', 'POST'] as const
}

export function getPostScaleoutrelayDemoteNodeIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scaleoutrelay.demote>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.scaleoutrelay.demote>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.scaleoutrelay.demote>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.scaleoutrelay.demote>['post']>[0]
      options?: Parameters<ReturnType<typeof client.scaleoutrelay.demote>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostScaleoutrelayDemoteNodeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.scaleoutrelay.demote(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostScaleoutrelayDemoteNodeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scaleoutrelay.demote>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.scaleoutrelay.demote>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.scaleoutrelay.demote>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.scaleoutrelay.demote>['post']>[0]
          options?: Parameters<ReturnType<typeof client.scaleoutrelay.demote>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostScaleoutrelayDemoteNodeIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostScaleoutrelayPromoteNodeIdMutationKey() {
  return ['scaleoutrelay', '/scaleoutrelay/promote/{nodeId}', 'POST'] as const
}

export function getPostScaleoutrelayPromoteNodeIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scaleoutrelay.promote>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.scaleoutrelay.promote>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.scaleoutrelay.promote>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.scaleoutrelay.promote>['post']>[0]
      options?: Parameters<ReturnType<typeof client.scaleoutrelay.promote>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostScaleoutrelayPromoteNodeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.scaleoutrelay.promote(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostScaleoutrelayPromoteNodeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scaleoutrelay.promote>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.scaleoutrelay.promote>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.scaleoutrelay.promote>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.scaleoutrelay.promote>['post']>[0]
          options?: Parameters<ReturnType<typeof client.scaleoutrelay.promote>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostScaleoutrelayPromoteNodeIdMutationOptions<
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

export function getSecretIndexQueryKey() {
  return ['secret', '/secret/'] as const
}

export function getSecretIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.secret.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.secret.get>>['error'], null>,
>(options?: Parameters<typeof client.secret.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.secret.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSecretIndexQueryKey>
  >({
    queryKey: getSecretIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.secret.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSecretIndex<
  TData = Extract<Awaited<ReturnType<typeof client.secret.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.secret.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.secret.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSecretIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.secret.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSecretIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSecretIndex<
  TData = Extract<Awaited<ReturnType<typeof client.secret.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.secret.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.secret.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSecretIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.secret.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSecretIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutSecretIndexMutationKey() {
  return ['secret', '/secret/', 'PUT'] as const
}

export function getPutSecretIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.secret.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.secret.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.secret.put>[0]
      options?: Parameters<typeof client.secret.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSecretIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.secret.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSecretIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.secret.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.secret.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.secret.put>[0]
          options?: Parameters<typeof client.secret.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutSecretIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSecretIndexMutationKey() {
  return ['secret', '/secret/', 'POST'] as const
}

export function getPostSecretIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.secret.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.secret.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.secret.post>[0]
      options?: Parameters<typeof client.secret.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSecretIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.secret.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSecretIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.secret.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.secret.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.secret.post>[0]
          options?: Parameters<typeof client.secret.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSecretIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSecretNameQueryKey(params: Parameters<typeof client.secret>[0]) {
  return ['secret', '/secret/{name}', params] as const
}

export function getSecretNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.secret>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.secret>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.secret>[0],
  options?: Parameters<ReturnType<typeof client.secret>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.secret>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSecretNameQueryKey>
  >({
    queryKey: getSecretNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .secret(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSecretName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.secret>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.secret>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.secret>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.secret>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSecretNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.secret>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSecretNameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSecretName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.secret>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.secret>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.secret>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.secret>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSecretNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.secret>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSecretNameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteSecretNameMutationKey() {
  return ['secret', '/secret/{name}', 'DELETE'] as const
}

export function getDeleteSecretNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.secret>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.secret>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.secret>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.secret>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.secret>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSecretNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.secret(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSecretName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.secret>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.secret>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.secret>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.secret>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.secret>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSecretNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSettingsQueryKey() {
  return ['settings', '/settings'] as const
}

export function getSettingsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.settings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.get>>['error'], null>,
>(options?: Parameters<typeof client.settings.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.settings.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSettingsQueryKey>
  >({
    queryKey: getSettingsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.settings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSettings<
  TData = Extract<Awaited<ReturnType<typeof client.settings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.settings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSettingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSettings<
  TData = Extract<Awaited<ReturnType<typeof client.settings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.settings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.settings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSettingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSettingsAllowedNetworksNodeIdQueryKey(
  params: Parameters<typeof client.settings.allowed_networks>[0],
) {
  return ['settings', '/settings/allowed_networks/{nodeId}', params] as const
}

export function getSettingsAllowedNetworksNodeIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.settings.allowed_networks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.settings.allowed_networks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.settings.allowed_networks>[0],
  options?: Parameters<ReturnType<typeof client.settings.allowed_networks>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.settings.allowed_networks>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSettingsAllowedNetworksNodeIdQueryKey>
  >({
    queryKey: getSettingsAllowedNetworksNodeIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.settings
        .allowed_networks(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSettingsAllowedNetworksNodeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.settings.allowed_networks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.settings.allowed_networks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.settings.allowed_networks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.settings.allowed_networks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSettingsAllowedNetworksNodeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.settings.allowed_networks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSettingsAllowedNetworksNodeIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSettingsAllowedNetworksNodeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.settings.allowed_networks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.settings.allowed_networks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.settings.allowed_networks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.settings.allowed_networks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSettingsAllowedNetworksNodeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.settings.allowed_networks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSettingsAllowedNetworksNodeIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostSettingsAllowedNetworksNodeIdMutationKey() {
  return ['settings', '/settings/allowed_networks/{nodeId}', 'POST'] as const
}

export function getPostSettingsAllowedNetworksNodeIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.settings.allowed_networks>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.settings.allowed_networks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.settings.allowed_networks>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.settings.allowed_networks>['post']>[0]
      options?: Parameters<ReturnType<typeof client.settings.allowed_networks>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSettingsAllowedNetworksNodeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.settings.allowed_networks(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSettingsAllowedNetworksNodeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.settings.allowed_networks>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.settings.allowed_networks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.settings.allowed_networks>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.settings.allowed_networks>['post']>[0]
          options?: Parameters<ReturnType<typeof client.settings.allowed_networks>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSettingsAllowedNetworksNodeIdMutationOptions<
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

export function getPostSettingsAllowedNetworksNodeIdDiffMutationKey() {
  return ['settings', '/settings/allowed_networks/{nodeId}/diff', 'POST'] as const
}

export function getPostSettingsAllowedNetworksNodeIdDiffMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.settings.allowed_networks>['diff']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.settings.allowed_networks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.settings.allowed_networks>['diff']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.settings.allowed_networks>['diff']['post']>[0]
      options?: Parameters<ReturnType<typeof client.settings.allowed_networks>['diff']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSettingsAllowedNetworksNodeIdDiffMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.settings
        .allowed_networks(params)
        .diff.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSettingsAllowedNetworksNodeIdDiff<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.settings.allowed_networks>['diff']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.settings.allowed_networks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.settings.allowed_networks>['diff']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.settings.allowed_networks>['diff']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.settings.allowed_networks>['diff']['post']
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
  const mutationDefaults = getPostSettingsAllowedNetworksNodeIdDiffMutationOptions<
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

export function getSettingsSettingIdQueryKey(params: Parameters<typeof client.settings>[0]) {
  return ['settings', '/settings/{settingId}', params] as const
}

export function getSettingsSettingIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.settings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.settings>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.settings>[0],
  options?: Parameters<ReturnType<typeof client.settings>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.settings>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSettingsSettingIdQueryKey>
  >({
    queryKey: getSettingsSettingIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .settings(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSettingsSettingId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.settings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.settings>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.settings>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.settings>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSettingsSettingIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.settings>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSettingsSettingIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSettingsSettingId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.settings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.settings>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.settings>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.settings>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSettingsSettingIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.settings>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSettingsSettingIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostSettingsSettingIdMutationKey() {
  return ['settings', '/settings/{settingId}', 'POST'] as const
}

export function getPostSettingsSettingIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.settings>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.settings>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.settings>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.settings>['post']>[0]
      options?: Parameters<ReturnType<typeof client.settings>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSettingsSettingIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.settings(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSettingsSettingId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.settings>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.settings>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.settings>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.settings>['post']>[0]
          options?: Parameters<ReturnType<typeof client.settings>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSettingsSettingIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getStatusQueryKey() {
  return ['status', '/status'] as const
}

export function getStatusQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.status.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.status.get>>['error'], null>,
>(options?: Parameters<typeof client.status.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.status.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatusQueryKey>
  >({
    queryKey: getStatusQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.status.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatus<
  TData = Extract<Awaited<ReturnType<typeof client.status.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.status.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.status.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatusQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatus<
  TData = Extract<Awaited<ReturnType<typeof client.status.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.status.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.status.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatusQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSystemArchivesArchiveKindQueryKey(
  params: Parameters<typeof client.system.archives>[0],
) {
  return ['system', '/system/archives/{archiveKind}', params] as const
}

export function getSystemArchivesArchiveKindQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.system.archives>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.system.archives>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.system.archives>[0],
  options?: Parameters<ReturnType<typeof client.system.archives>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.system.archives>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSystemArchivesArchiveKindQueryKey>
  >({
    queryKey: getSystemArchivesArchiveKindQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.system
        .archives(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSystemArchivesArchiveKind<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.system.archives>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.system.archives>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.system.archives>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.system.archives>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSystemArchivesArchiveKindQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.system.archives>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSystemArchivesArchiveKindQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSystemArchivesArchiveKind<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.system.archives>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.system.archives>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.system.archives>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.system.archives>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSystemArchivesArchiveKindQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.system.archives>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSystemArchivesArchiveKindQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostSystemArchivesArchiveKindMutationKey() {
  return ['system', '/system/archives/{archiveKind}', 'POST'] as const
}

export function getPostSystemArchivesArchiveKindMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.system.archives>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.system.archives>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.system.archives>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.system.archives>['post']>[0]
      options?: Parameters<ReturnType<typeof client.system.archives>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSystemArchivesArchiveKindMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.system.archives(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSystemArchivesArchiveKind<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.system.archives>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.system.archives>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.system.archives>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.system.archives>['post']>[0]
          options?: Parameters<ReturnType<typeof client.system.archives>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSystemArchivesArchiveKindMutationOptions<TError, TOnMutateResult>(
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

export function getPostSystemArchivesArchiveKindRestoreArchiveRestoreKindMutationKey() {
  return ['system', '/system/archives/{archiveKind}/restore/{archiveRestoreKind}', 'POST'] as const
}

export function getPostSystemArchivesArchiveKindRestoreArchiveRestoreKindMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.system.archives>['restore']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.system.archives>[0],
  params2: Parameters<ReturnType<typeof client.system.archives>['restore']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.system.archives>['restore']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.system.archives>['restore']>['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.system.archives>['restore']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSystemArchivesArchiveKindRestoreArchiveRestoreKindMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.system
        .archives(params)
        .restore(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSystemArchivesArchiveKindRestoreArchiveRestoreKind<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.system.archives>['restore']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.system.archives>[0],
  params2: Parameters<ReturnType<typeof client.system.archives>['restore']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.system.archives>['restore']>['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.system.archives>['restore']>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.system.archives>['restore']>['post']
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
  const mutationDefaults = getPostSystemArchivesArchiveKindRestoreArchiveRestoreKindMutationOptions<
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

export function getSystemArchivesArchiveKindZipCommitIdQueryKey(
  params: Parameters<typeof client.system.archives>[0],
  params2: Parameters<ReturnType<typeof client.system.archives>['zip']>[0],
) {
  return ['system', '/system/archives/{archiveKind}/zip/{commitId}', params, params2] as const
}

export function getSystemArchivesArchiveKindZipCommitIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.system.archives>['zip']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.system.archives>['zip']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.system.archives>[0],
  params2: Parameters<ReturnType<typeof client.system.archives>['zip']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.system.archives>['zip']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.system.archives>['zip']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSystemArchivesArchiveKindZipCommitIdQueryKey>
  >({
    queryKey: getSystemArchivesArchiveKindZipCommitIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.system
        .archives(params)
        .zip(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSystemArchivesArchiveKindZipCommitId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.system.archives>['zip']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.system.archives>['zip']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.system.archives>[0],
  params2: Parameters<ReturnType<typeof client.system.archives>['zip']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.system.archives>['zip']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSystemArchivesArchiveKindZipCommitIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.system.archives>['zip']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSystemArchivesArchiveKindZipCommitIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSystemArchivesArchiveKindZipCommitId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.system.archives>['zip']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.system.archives>['zip']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.system.archives>[0],
  params2: Parameters<ReturnType<typeof client.system.archives>['zip']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.system.archives>['zip']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSystemArchivesArchiveKindZipCommitIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.system.archives>['zip']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSystemArchivesArchiveKindZipCommitIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSystemHealthcheckQueryKey() {
  return ['system', '/system/healthcheck'] as const
}

export function getSystemHealthcheckQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.system.healthcheck.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.system.healthcheck.get>>['error'], null>,
>(options?: Parameters<typeof client.system.healthcheck.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.system.healthcheck.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSystemHealthcheckQueryKey>
  >({
    queryKey: getSystemHealthcheckQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.system.healthcheck.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSystemHealthcheck<
  TData = Extract<
    Awaited<ReturnType<typeof client.system.healthcheck.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.system.healthcheck.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.system.healthcheck.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSystemHealthcheckQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.system.healthcheck.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSystemHealthcheckQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSystemHealthcheck<
  TData = Extract<
    Awaited<ReturnType<typeof client.system.healthcheck.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.system.healthcheck.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.system.healthcheck.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSystemHealthcheckQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.system.healthcheck.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSystemHealthcheckQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSystemInfoQueryKey() {
  return ['system', '/system/info'] as const
}

export function getSystemInfoQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.system.info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.system.info.get>>['error'], null>,
>(options?: Parameters<typeof client.system.info.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.system.info.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSystemInfoQueryKey>
  >({
    queryKey: getSystemInfoQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.system.info.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSystemInfo<
  TData = Extract<Awaited<ReturnType<typeof client.system.info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.system.info.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.system.info.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSystemInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.system.info.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSystemInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSystemInfo<
  TData = Extract<Awaited<ReturnType<typeof client.system.info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.system.info.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.system.info.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSystemInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.system.info.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSystemInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostSystemMaintenancePurgeSoftwareMutationKey() {
  return ['system', '/system/maintenance/purgeSoftware', 'POST'] as const
}

export function getPostSystemMaintenancePurgeSoftwareMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.system.maintenance.purgeSoftware.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.system.maintenance.purgeSoftware.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.system.maintenance.purgeSoftware.post>[0]
      options?: Parameters<typeof client.system.maintenance.purgeSoftware.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSystemMaintenancePurgeSoftwareMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.system.maintenance.purgeSoftware.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSystemMaintenancePurgeSoftware<
  TError = Exclude<
    Awaited<ReturnType<typeof client.system.maintenance.purgeSoftware.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.system.maintenance.purgeSoftware.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.system.maintenance.purgeSoftware.post>[0]
          options?: Parameters<typeof client.system.maintenance.purgeSoftware.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSystemMaintenancePurgeSoftwareMutationOptions<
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

export function getPostSystemRegeneratePoliciesMutationKey() {
  return ['system', '/system/regenerate/policies', 'POST'] as const
}

export function getPostSystemRegeneratePoliciesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.system.regenerate.policies.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.system.regenerate.policies.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.system.regenerate.policies.post>[0]
      options?: Parameters<typeof client.system.regenerate.policies.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSystemRegeneratePoliciesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.system.regenerate.policies.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSystemRegeneratePolicies<
  TError = Exclude<
    Awaited<ReturnType<typeof client.system.regenerate.policies.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.system.regenerate.policies.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.system.regenerate.policies.post>[0]
          options?: Parameters<typeof client.system.regenerate.policies.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSystemRegeneratePoliciesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSystemReloadMutationKey() {
  return ['system', '/system/reload', 'POST'] as const
}

export function getPostSystemReloadMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.system.reload.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.system.reload.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.system.reload.post>[0]
      options?: Parameters<typeof client.system.reload.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSystemReloadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.system.reload.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSystemReload<
  TError = Exclude<Awaited<ReturnType<typeof client.system.reload.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.system.reload.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.system.reload.post>[0]
          options?: Parameters<typeof client.system.reload.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSystemReloadMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSystemReloadGroupsMutationKey() {
  return ['system', '/system/reload/groups', 'POST'] as const
}

export function getPostSystemReloadGroupsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.system.reload.groups.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.system.reload.groups.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.system.reload.groups.post>[0]
      options?: Parameters<typeof client.system.reload.groups.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSystemReloadGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.system.reload.groups.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSystemReloadGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.system.reload.groups.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.system.reload.groups.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.system.reload.groups.post>[0]
          options?: Parameters<typeof client.system.reload.groups.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSystemReloadGroupsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSystemReloadTechniquesMutationKey() {
  return ['system', '/system/reload/techniques', 'POST'] as const
}

export function getPostSystemReloadTechniquesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.system.reload.techniques.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.system.reload.techniques.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.system.reload.techniques.post>[0]
      options?: Parameters<typeof client.system.reload.techniques.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSystemReloadTechniquesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.system.reload.techniques.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSystemReloadTechniques<
  TError = Exclude<Awaited<ReturnType<typeof client.system.reload.techniques.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.system.reload.techniques.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.system.reload.techniques.post>[0]
          options?: Parameters<typeof client.system.reload.techniques.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSystemReloadTechniquesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSystemStatusQueryKey() {
  return ['system', '/system/status'] as const
}

export function getSystemStatusQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.system.status.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.system.status.get>>['error'], null>,
>(options?: Parameters<typeof client.system.status.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.system.status.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSystemStatusQueryKey>
  >({
    queryKey: getSystemStatusQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.system.status.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSystemStatus<
  TData = Extract<Awaited<ReturnType<typeof client.system.status.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.system.status.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.system.status.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSystemStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.system.status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSystemStatusQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSystemStatus<
  TData = Extract<Awaited<ReturnType<typeof client.system.status.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.system.status.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.system.status.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSystemStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.system.status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSystemStatusQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostSystemUpdatePoliciesMutationKey() {
  return ['system', '/system/update/policies', 'POST'] as const
}

export function getPostSystemUpdatePoliciesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.system.update.policies.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.system.update.policies.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.system.update.policies.post>[0]
      options?: Parameters<typeof client.system.update.policies.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSystemUpdatePoliciesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.system.update.policies.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSystemUpdatePolicies<
  TError = Exclude<Awaited<ReturnType<typeof client.system.update.policies.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.system.update.policies.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.system.update.policies.post>[0]
          options?: Parameters<typeof client.system.update.policies.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSystemUpdatePoliciesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTechniquesQueryKey() {
  return ['techniques', '/techniques'] as const
}

export function getTechniquesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.techniques.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.techniques.get>>['error'], null>,
>(options?: Parameters<typeof client.techniques.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.techniques.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTechniquesQueryKey>
  >({
    queryKey: getTechniquesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.techniques.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTechniques<
  TData = Extract<Awaited<ReturnType<typeof client.techniques.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.techniques.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.techniques.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTechniquesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.techniques.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTechniquesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTechniques<
  TData = Extract<Awaited<ReturnType<typeof client.techniques.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.techniques.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.techniques.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTechniquesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.techniques.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTechniquesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutTechniquesMutationKey() {
  return ['techniques', '/techniques', 'PUT'] as const
}

export function getPutTechniquesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.techniques.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.techniques.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.techniques.put>[0]
      options?: Parameters<typeof client.techniques.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTechniquesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.techniques.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutTechniques<
  TError = Exclude<Awaited<ReturnType<typeof client.techniques.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.techniques.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.techniques.put>[0]
          options?: Parameters<typeof client.techniques.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutTechniquesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTechniquesCategoriesQueryKey() {
  return ['techniques', '/techniques/categories'] as const
}

export function getTechniquesCategoriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.techniques.categories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.techniques.categories.get>>['error'], null>,
>(options?: Parameters<typeof client.techniques.categories.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.techniques.categories.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTechniquesCategoriesQueryKey>
  >({
    queryKey: getTechniquesCategoriesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.techniques.categories.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTechniquesCategories<
  TData = Extract<
    Awaited<ReturnType<typeof client.techniques.categories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.techniques.categories.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.techniques.categories.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTechniquesCategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.techniques.categories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTechniquesCategoriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTechniquesCategories<
  TData = Extract<
    Awaited<ReturnType<typeof client.techniques.categories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.techniques.categories.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.techniques.categories.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTechniquesCategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.techniques.categories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTechniquesCategoriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostTechniquesReloadMutationKey() {
  return ['techniques', '/techniques/reload', 'POST'] as const
}

export function getPostTechniquesReloadMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.techniques.reload.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.techniques.reload.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.techniques.reload.post>[0]
      options?: Parameters<typeof client.techniques.reload.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTechniquesReloadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.techniques.reload.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTechniquesReload<
  TError = Exclude<Awaited<ReturnType<typeof client.techniques.reload.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.techniques.reload.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.techniques.reload.post>[0]
          options?: Parameters<typeof client.techniques.reload.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTechniquesReloadMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTechniquesVersionsQueryKey() {
  return ['techniques', '/techniques/versions'] as const
}

export function getTechniquesVersionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.techniques.versions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.techniques.versions.get>>['error'], null>,
>(options?: Parameters<typeof client.techniques.versions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.techniques.versions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTechniquesVersionsQueryKey>
  >({
    queryKey: getTechniquesVersionsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.techniques.versions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTechniquesVersions<
  TData = Extract<
    Awaited<ReturnType<typeof client.techniques.versions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.techniques.versions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.techniques.versions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTechniquesVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.techniques.versions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTechniquesVersionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTechniquesVersions<
  TData = Extract<
    Awaited<ReturnType<typeof client.techniques.versions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.techniques.versions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.techniques.versions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTechniquesVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.techniques.versions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTechniquesVersionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTechniquesTechniqueIdQueryKey(params: Parameters<typeof client.techniques>[0]) {
  return ['techniques', '/techniques/{techniqueId}', params] as const
}

export function getTechniquesTechniqueIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.techniques>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.techniques>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.techniques>[0],
  options?: Parameters<ReturnType<typeof client.techniques>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.techniques>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTechniquesTechniqueIdQueryKey>
  >({
    queryKey: getTechniquesTechniqueIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .techniques(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTechniquesTechniqueId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.techniques>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.techniques>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.techniques>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.techniques>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTechniquesTechniqueIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.techniques>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTechniquesTechniqueIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTechniquesTechniqueId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.techniques>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.techniques>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.techniques>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.techniques>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTechniquesTechniqueIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.techniques>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTechniquesTechniqueIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTechniquesTechniqueIdDirectivesQueryKey(
  params: Parameters<typeof client.techniques>[0],
) {
  return ['techniques', '/techniques/{techniqueId}/directives', params] as const
}

export function getTechniquesTechniqueIdDirectivesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.techniques>['directives']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.techniques>['directives']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.techniques>[0],
  options?: Parameters<ReturnType<typeof client.techniques>['directives']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.techniques>['directives']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTechniquesTechniqueIdDirectivesQueryKey>
  >({
    queryKey: getTechniquesTechniqueIdDirectivesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .techniques(params)
        .directives.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTechniquesTechniqueIdDirectives<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.techniques>['directives']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.techniques>['directives']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.techniques>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.techniques>['directives']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTechniquesTechniqueIdDirectivesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.techniques>['directives']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTechniquesTechniqueIdDirectivesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTechniquesTechniqueIdDirectives<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.techniques>['directives']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.techniques>['directives']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.techniques>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.techniques>['directives']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTechniquesTechniqueIdDirectivesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.techniques>['directives']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTechniquesTechniqueIdDirectivesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTechniquesTechniqueIdTechniqueVersionQueryKey(
  params: Parameters<typeof client.techniques>[0],
  params2: Parameters<ReturnType<typeof client.techniques>>[0],
) {
  return ['techniques', '/techniques/{techniqueId}/{techniqueVersion}', params, params2] as const
}

export function getTechniquesTechniqueIdTechniqueVersionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.techniques>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.techniques>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.techniques>[0],
  params2: Parameters<ReturnType<typeof client.techniques>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.techniques>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.techniques>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTechniquesTechniqueIdTechniqueVersionQueryKey>
  >({
    queryKey: getTechniquesTechniqueIdTechniqueVersionQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .techniques(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTechniquesTechniqueIdTechniqueVersion<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.techniques>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.techniques>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.techniques>[0],
  params2: Parameters<ReturnType<typeof client.techniques>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.techniques>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTechniquesTechniqueIdTechniqueVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.techniques>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTechniquesTechniqueIdTechniqueVersionQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTechniquesTechniqueIdTechniqueVersion<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.techniques>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.techniques>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.techniques>[0],
  params2: Parameters<ReturnType<typeof client.techniques>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.techniques>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTechniquesTechniqueIdTechniqueVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.techniques>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTechniquesTechniqueIdTechniqueVersionQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostTechniquesTechniqueIdTechniqueVersionMutationKey() {
  return ['techniques', '/techniques/{techniqueId}/{techniqueVersion}', 'POST'] as const
}

export function getPostTechniquesTechniqueIdTechniqueVersionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.techniques>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.techniques>[0],
  params2: Parameters<ReturnType<typeof client.techniques>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.techniques>>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.techniques>>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.techniques>>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTechniquesTechniqueIdTechniqueVersionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.techniques(params)(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTechniquesTechniqueIdTechniqueVersion<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.techniques>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.techniques>[0],
  params2: Parameters<ReturnType<typeof client.techniques>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.techniques>>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.techniques>>['post']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.techniques>>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTechniquesTechniqueIdTechniqueVersionMutationOptions<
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

export function getDeleteTechniquesTechniqueIdTechniqueVersionMutationKey() {
  return ['techniques', '/techniques/{techniqueId}/{techniqueVersion}', 'DELETE'] as const
}

export function getDeleteTechniquesTechniqueIdTechniqueVersionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.techniques>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.techniques>[0],
  params2: Parameters<ReturnType<typeof client.techniques>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.techniques>>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.techniques>>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.techniques>>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTechniquesTechniqueIdTechniqueVersionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.techniques(params)(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTechniquesTechniqueIdTechniqueVersion<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.techniques>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.techniques>[0],
  params2: Parameters<ReturnType<typeof client.techniques>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.techniques>>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.techniques>>['delete']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.techniques>>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteTechniquesTechniqueIdTechniqueVersionMutationOptions<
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

export function getTechniquesTechniqueIdTechniqueVersionDirectivesQueryKey(
  params: Parameters<typeof client.techniques>[0],
  params2: Parameters<ReturnType<typeof client.techniques>>[0],
) {
  return [
    'techniques',
    '/techniques/{techniqueId}/{techniqueVersion}/directives',
    params,
    params2,
  ] as const
}

export function getTechniquesTechniqueIdTechniqueVersionDirectivesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.techniques>>['directives']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.techniques>>['directives']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.techniques>[0],
  params2: Parameters<ReturnType<typeof client.techniques>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.techniques>>['directives']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.techniques>>['directives']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTechniquesTechniqueIdTechniqueVersionDirectivesQueryKey>
  >({
    queryKey: getTechniquesTechniqueIdTechniqueVersionDirectivesQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .techniques(params)(params2)
        .directives.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTechniquesTechniqueIdTechniqueVersionDirectives<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.techniques>>['directives']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.techniques>>['directives']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.techniques>[0],
  params2: Parameters<ReturnType<typeof client.techniques>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.techniques>>['directives']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTechniquesTechniqueIdTechniqueVersionDirectivesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.techniques>>['directives']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTechniquesTechniqueIdTechniqueVersionDirectivesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTechniquesTechniqueIdTechniqueVersionDirectives<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.techniques>>['directives']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.techniques>>['directives']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.techniques>[0],
  params2: Parameters<ReturnType<typeof client.techniques>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.techniques>>['directives']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTechniquesTechniqueIdTechniqueVersionDirectivesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.techniques>>['directives']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTechniquesTechniqueIdTechniqueVersionDirectivesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTechniquesTechniqueIdTechniqueVersionResourcesQueryKey(
  params: Parameters<typeof client.techniques>[0],
  params2: Parameters<ReturnType<typeof client.techniques>>[0],
) {
  return [
    'techniques',
    '/techniques/{techniqueId}/{techniqueVersion}/resources',
    params,
    params2,
  ] as const
}

export function getTechniquesTechniqueIdTechniqueVersionResourcesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.techniques>>['resources']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.techniques>>['resources']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.techniques>[0],
  params2: Parameters<ReturnType<typeof client.techniques>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.techniques>>['resources']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.techniques>>['resources']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTechniquesTechniqueIdTechniqueVersionResourcesQueryKey>
  >({
    queryKey: getTechniquesTechniqueIdTechniqueVersionResourcesQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .techniques(params)(params2)
        .resources.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTechniquesTechniqueIdTechniqueVersionResources<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.techniques>>['resources']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.techniques>>['resources']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.techniques>[0],
  params2: Parameters<ReturnType<typeof client.techniques>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.techniques>>['resources']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTechniquesTechniqueIdTechniqueVersionResourcesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.techniques>>['resources']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTechniquesTechniqueIdTechniqueVersionResourcesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTechniquesTechniqueIdTechniqueVersionResources<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.techniques>>['resources']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.techniques>>['resources']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.techniques>[0],
  params2: Parameters<ReturnType<typeof client.techniques>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.techniques>>['resources']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTechniquesTechniqueIdTechniqueVersionResourcesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.techniques>>['resources']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTechniquesTechniqueIdTechniqueVersionResourcesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTechniquesTechniqueIdTechniqueVersionRevisionsQueryKey(
  params: Parameters<typeof client.techniques>[0],
  params2: Parameters<ReturnType<typeof client.techniques>>[0],
) {
  return [
    'techniques',
    '/techniques/{techniqueId}/{techniqueVersion}/revisions',
    params,
    params2,
  ] as const
}

export function getTechniquesTechniqueIdTechniqueVersionRevisionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.techniques>>['revisions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.techniques>>['revisions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.techniques>[0],
  params2: Parameters<ReturnType<typeof client.techniques>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.techniques>>['revisions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.techniques>>['revisions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTechniquesTechniqueIdTechniqueVersionRevisionsQueryKey>
  >({
    queryKey: getTechniquesTechniqueIdTechniqueVersionRevisionsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .techniques(params)(params2)
        .revisions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTechniquesTechniqueIdTechniqueVersionRevisions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.techniques>>['revisions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.techniques>>['revisions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.techniques>[0],
  params2: Parameters<ReturnType<typeof client.techniques>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.techniques>>['revisions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTechniquesTechniqueIdTechniqueVersionRevisionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.techniques>>['revisions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTechniquesTechniqueIdTechniqueVersionRevisionsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTechniquesTechniqueIdTechniqueVersionRevisions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.techniques>>['revisions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.techniques>>['revisions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.techniques>[0],
  params2: Parameters<ReturnType<typeof client.techniques>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.techniques>>['revisions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTechniquesTechniqueIdTechniqueVersionRevisionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.techniques>>['revisions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTechniquesTechniqueIdTechniqueVersionRevisionsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostUsermanagementMutationKey() {
  return ['usermanagement', '/usermanagement', 'POST'] as const
}

export function getPostUsermanagementMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.usermanagement.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.usermanagement.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.usermanagement.post>[0]
      options?: Parameters<typeof client.usermanagement.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsermanagementMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.usermanagement.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsermanagement<
  TError = Exclude<Awaited<ReturnType<typeof client.usermanagement.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.usermanagement.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.usermanagement.post>[0]
          options?: Parameters<typeof client.usermanagement.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsermanagementMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUsermanagementRolesQueryKey() {
  return ['usermanagement', '/usermanagement/roles'] as const
}

export function getUsermanagementRolesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.usermanagement.roles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.usermanagement.roles.get>>['error'], null>,
>(options?: Parameters<typeof client.usermanagement.roles.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.usermanagement.roles.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUsermanagementRolesQueryKey>
  >({
    queryKey: getUsermanagementRolesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.usermanagement.roles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUsermanagementRoles<
  TData = Extract<
    Awaited<ReturnType<typeof client.usermanagement.roles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.usermanagement.roles.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.usermanagement.roles.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsermanagementRolesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.usermanagement.roles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUsermanagementRolesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsermanagementRoles<
  TData = Extract<
    Awaited<ReturnType<typeof client.usermanagement.roles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.usermanagement.roles.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.usermanagement.roles.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsermanagementRolesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.usermanagement.roles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUsermanagementRolesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostUsermanagementUpdateUsernameMutationKey() {
  return ['usermanagement', '/usermanagement/update/{username}', 'POST'] as const
}

export function getPostUsermanagementUpdateUsernameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.usermanagement.update>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.usermanagement.update>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.usermanagement.update>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.usermanagement.update>['post']>[0]
      options?: Parameters<ReturnType<typeof client.usermanagement.update>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsermanagementUpdateUsernameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.usermanagement.update(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsermanagementUpdateUsername<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.usermanagement.update>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.usermanagement.update>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.usermanagement.update>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.usermanagement.update>['post']>[0]
          options?: Parameters<ReturnType<typeof client.usermanagement.update>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsermanagementUpdateUsernameMutationOptions<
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

export function getUsermanagementUsersQueryKey() {
  return ['usermanagement', '/usermanagement/users'] as const
}

export function getUsermanagementUsersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.usermanagement.users.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.usermanagement.users.get>>['error'], null>,
>(options?: Parameters<typeof client.usermanagement.users.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.usermanagement.users.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUsermanagementUsersQueryKey>
  >({
    queryKey: getUsermanagementUsersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.usermanagement.users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUsermanagementUsers<
  TData = Extract<
    Awaited<ReturnType<typeof client.usermanagement.users.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.usermanagement.users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.usermanagement.users.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsermanagementUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.usermanagement.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUsermanagementUsersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsermanagementUsers<
  TData = Extract<
    Awaited<ReturnType<typeof client.usermanagement.users.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.usermanagement.users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.usermanagement.users.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsermanagementUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.usermanagement.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUsermanagementUsersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getUsermanagementUsersReloadQueryKey() {
  return ['usermanagement', '/usermanagement/users/reload'] as const
}

export function getUsermanagementUsersReloadQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.usermanagement.users.reload.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.usermanagement.users.reload.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.usermanagement.users.reload.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.usermanagement.users.reload.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUsermanagementUsersReloadQueryKey>
  >({
    queryKey: getUsermanagementUsersReloadQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.usermanagement.users.reload.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUsermanagementUsersReload<
  TData = Extract<
    Awaited<ReturnType<typeof client.usermanagement.users.reload.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.usermanagement.users.reload.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.usermanagement.users.reload.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsermanagementUsersReloadQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.usermanagement.users.reload.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUsermanagementUsersReloadQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsermanagementUsersReload<
  TData = Extract<
    Awaited<ReturnType<typeof client.usermanagement.users.reload.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.usermanagement.users.reload.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.usermanagement.users.reload.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUsermanagementUsersReloadQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.usermanagement.users.reload.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUsermanagementUsersReloadQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteUsermanagementUsernameMutationKey() {
  return ['usermanagement', '/usermanagement/{username}', 'DELETE'] as const
}

export function getDeleteUsermanagementUsernameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.usermanagement>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.usermanagement>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.usermanagement>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.usermanagement>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.usermanagement>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUsermanagementUsernameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.usermanagement(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUsermanagementUsername<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.usermanagement>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.usermanagement>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.usermanagement>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.usermanagement>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.usermanagement>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteUsermanagementUsernameMutationOptions<TError, TOnMutateResult>(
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

export function getUsersQueryKey() {
  return ['users', '/users'] as const
}

export function getUsersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.get>>['error'], null>,
>(options?: Parameters<typeof client.users.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUsersQueryKey>
  >({
    queryKey: getUsersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUsers<
  TData = Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUsersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsers<
  TData = Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUsersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostValidatedUsersMutationKey() {
  return ['validatedUsers', '/validatedUsers', 'POST'] as const
}

export function getPostValidatedUsersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.validatedUsers.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.validatedUsers.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.validatedUsers.post>[0]
      options?: Parameters<typeof client.validatedUsers.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostValidatedUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.validatedUsers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostValidatedUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.validatedUsers.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.validatedUsers.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.validatedUsers.post>[0]
          options?: Parameters<typeof client.validatedUsers.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostValidatedUsersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteValidatedUsersUsernameMutationKey() {
  return ['validatedUsers', '/validatedUsers/{username}', 'DELETE'] as const
}

export function getDeleteValidatedUsersUsernameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.validatedUsers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.validatedUsers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.validatedUsers>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.validatedUsers>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.validatedUsers>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteValidatedUsersUsernameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.validatedUsers(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteValidatedUsersUsername<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.validatedUsers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.validatedUsers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.validatedUsers>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.validatedUsers>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.validatedUsers>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteValidatedUsersUsernameMutationOptions<TError, TOnMutateResult>(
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
