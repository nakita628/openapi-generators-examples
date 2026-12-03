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

export function getReportsKey() {
  return ['reports'] as const
}

export function getUserprofilesKey() {
  return ['userprofiles'] as const
}

export function getReportsReportIdFilesFileIdQueryKey(
  params: Parameters<typeof client.reports>[0],
  params2: Parameters<ReturnType<typeof client.reports>['files']>[0],
) {
  return ['reports', '/reports/{reportId}/files/{fileId}', params, params2] as const
}

export function getReportsReportIdFilesFileIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.reports>['files']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.reports>['files']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.reports>[0],
  params2: Parameters<ReturnType<typeof client.reports>['files']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.reports>['files']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.reports>['files']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getReportsReportIdFilesFileIdQueryKey>
  >({
    queryKey: getReportsReportIdFilesFileIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .reports(params)
        .files(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useReportsReportIdFilesFileId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.reports>['files']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.reports>['files']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.reports>[0],
  params2: Parameters<ReturnType<typeof client.reports>['files']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.reports>['files']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReportsReportIdFilesFileIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.reports>['files']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getReportsReportIdFilesFileIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseReportsReportIdFilesFileId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.reports>['files']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.reports>['files']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.reports>[0],
  params2: Parameters<ReturnType<typeof client.reports>['files']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.reports>['files']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReportsReportIdFilesFileIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.reports>['files']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getReportsReportIdFilesFileIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUserprofilesQueryKey() {
  return ['userprofiles', '/userprofiles'] as const
}

export function getUserprofilesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.userprofiles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.userprofiles.get>>['error'], null>,
>(options?: Parameters<typeof client.userprofiles.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.userprofiles.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUserprofilesQueryKey>
  >({
    queryKey: getUserprofilesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.userprofiles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUserprofiles<
  TData = Extract<Awaited<ReturnType<typeof client.userprofiles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.userprofiles.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.userprofiles.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.userprofiles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUserprofilesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUserprofiles<
  TData = Extract<Awaited<ReturnType<typeof client.userprofiles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.userprofiles.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.userprofiles.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.userprofiles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUserprofilesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getUserprofilesProfileIdQueryKey(
  params: Parameters<typeof client.userprofiles>[0],
) {
  return ['userprofiles', '/userprofiles/{profileId}', params] as const
}

export function getUserprofilesProfileIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: Parameters<ReturnType<typeof client.userprofiles>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserprofilesProfileIdQueryKey>
  >({
    queryKey: getUserprofilesProfileIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .userprofiles(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserprofilesProfileId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserprofilesProfileIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserprofilesProfileId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserprofilesProfileIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdAccountActiveAdSummariesSummaryAccountIdQueryKey(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['accountActiveAdSummaries']>[0],
) {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/accountActiveAdSummaries/{summaryAccountId}',
    params,
    params2,
  ] as const
}

export function getUserprofilesProfileIdAccountActiveAdSummariesSummaryAccountIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['accountActiveAdSummaries']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['accountActiveAdSummaries']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['accountActiveAdSummaries']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.userprofiles>['accountActiveAdSummaries']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.userprofiles>['accountActiveAdSummaries']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserprofilesProfileIdAccountActiveAdSummariesSummaryAccountIdQueryKey>
  >({
    queryKey: getUserprofilesProfileIdAccountActiveAdSummariesSummaryAccountIdQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .userprofiles(params)
        .accountActiveAdSummaries(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserprofilesProfileIdAccountActiveAdSummariesSummaryAccountId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['accountActiveAdSummaries']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['accountActiveAdSummaries']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['accountActiveAdSummaries']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.userprofiles>['accountActiveAdSummaries']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdAccountActiveAdSummariesSummaryAccountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['accountActiveAdSummaries']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserprofilesProfileIdAccountActiveAdSummariesSummaryAccountIdQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserprofilesProfileIdAccountActiveAdSummariesSummaryAccountId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['accountActiveAdSummaries']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['accountActiveAdSummaries']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['accountActiveAdSummaries']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.userprofiles>['accountActiveAdSummaries']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdAccountActiveAdSummariesSummaryAccountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['accountActiveAdSummaries']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserprofilesProfileIdAccountActiveAdSummariesSummaryAccountIdQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdAccountPermissionGroupsQueryKey(
  params: Parameters<typeof client.userprofiles>[0],
) {
  return ['userprofiles', '/userprofiles/{profileId}/accountPermissionGroups', params] as const
}

export function getUserprofilesProfileIdAccountPermissionGroupsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['accountPermissionGroups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['accountPermissionGroups']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: Parameters<ReturnType<typeof client.userprofiles>['accountPermissionGroups']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['accountPermissionGroups']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserprofilesProfileIdAccountPermissionGroupsQueryKey>
  >({
    queryKey: getUserprofilesProfileIdAccountPermissionGroupsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .userprofiles(params)
        .accountPermissionGroups.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserprofilesProfileIdAccountPermissionGroups<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['accountPermissionGroups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['accountPermissionGroups']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.userprofiles>['accountPermissionGroups']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdAccountPermissionGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.userprofiles>['accountPermissionGroups']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserprofilesProfileIdAccountPermissionGroupsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserprofilesProfileIdAccountPermissionGroups<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['accountPermissionGroups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['accountPermissionGroups']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.userprofiles>['accountPermissionGroups']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdAccountPermissionGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.userprofiles>['accountPermissionGroups']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserprofilesProfileIdAccountPermissionGroupsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdAccountPermissionGroupsIdQueryKey(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['accountPermissionGroups']>[0],
) {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/accountPermissionGroups/{id}',
    params,
    params2,
  ] as const
}

export function getUserprofilesProfileIdAccountPermissionGroupsIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['accountPermissionGroups']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['accountPermissionGroups']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['accountPermissionGroups']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.userprofiles>['accountPermissionGroups']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.userprofiles>['accountPermissionGroups']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserprofilesProfileIdAccountPermissionGroupsIdQueryKey>
  >({
    queryKey: getUserprofilesProfileIdAccountPermissionGroupsIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .userprofiles(params)
        .accountPermissionGroups(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserprofilesProfileIdAccountPermissionGroupsId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['accountPermissionGroups']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['accountPermissionGroups']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['accountPermissionGroups']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.userprofiles>['accountPermissionGroups']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdAccountPermissionGroupsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['accountPermissionGroups']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserprofilesProfileIdAccountPermissionGroupsIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserprofilesProfileIdAccountPermissionGroupsId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['accountPermissionGroups']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['accountPermissionGroups']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['accountPermissionGroups']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.userprofiles>['accountPermissionGroups']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdAccountPermissionGroupsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['accountPermissionGroups']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserprofilesProfileIdAccountPermissionGroupsIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdAccountPermissionsQueryKey(
  params: Parameters<typeof client.userprofiles>[0],
) {
  return ['userprofiles', '/userprofiles/{profileId}/accountPermissions', params] as const
}

export function getUserprofilesProfileIdAccountPermissionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['accountPermissions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['accountPermissions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: Parameters<ReturnType<typeof client.userprofiles>['accountPermissions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['accountPermissions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserprofilesProfileIdAccountPermissionsQueryKey>
  >({
    queryKey: getUserprofilesProfileIdAccountPermissionsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .userprofiles(params)
        .accountPermissions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserprofilesProfileIdAccountPermissions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['accountPermissions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['accountPermissions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['accountPermissions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdAccountPermissionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['accountPermissions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserprofilesProfileIdAccountPermissionsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserprofilesProfileIdAccountPermissions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['accountPermissions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['accountPermissions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['accountPermissions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdAccountPermissionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['accountPermissions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserprofilesProfileIdAccountPermissionsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdAccountPermissionsIdQueryKey(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['accountPermissions']>[0],
) {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/accountPermissions/{id}',
    params,
    params2,
  ] as const
}

export function getUserprofilesProfileIdAccountPermissionsIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['accountPermissions']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['accountPermissions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['accountPermissions']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.userprofiles>['accountPermissions']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['accountPermissions']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserprofilesProfileIdAccountPermissionsIdQueryKey>
  >({
    queryKey: getUserprofilesProfileIdAccountPermissionsIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .userprofiles(params)
        .accountPermissions(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserprofilesProfileIdAccountPermissionsId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['accountPermissions']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['accountPermissions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['accountPermissions']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.userprofiles>['accountPermissions']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdAccountPermissionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['accountPermissions']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserprofilesProfileIdAccountPermissionsIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserprofilesProfileIdAccountPermissionsId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['accountPermissions']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['accountPermissions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['accountPermissions']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.userprofiles>['accountPermissions']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdAccountPermissionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['accountPermissions']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserprofilesProfileIdAccountPermissionsIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdAccountUserProfilesQueryKey(
  params: Parameters<typeof client.userprofiles>[0],
  options?: Parameters<ReturnType<typeof client.userprofiles>['accountUserProfiles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['userprofiles', '/userprofiles/{profileId}/accountUserProfiles', params, keyArgs] as const
}

export function getUserprofilesProfileIdAccountUserProfilesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['accountUserProfiles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['accountUserProfiles']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: Parameters<ReturnType<typeof client.userprofiles>['accountUserProfiles']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['accountUserProfiles']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserprofilesProfileIdAccountUserProfilesQueryKey>
  >({
    queryKey: getUserprofilesProfileIdAccountUserProfilesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .userprofiles(params)
        .accountUserProfiles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserprofilesProfileIdAccountUserProfiles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['accountUserProfiles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['accountUserProfiles']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['accountUserProfiles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdAccountUserProfilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['accountUserProfiles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserprofilesProfileIdAccountUserProfilesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserprofilesProfileIdAccountUserProfiles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['accountUserProfiles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['accountUserProfiles']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['accountUserProfiles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdAccountUserProfilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['accountUserProfiles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserprofilesProfileIdAccountUserProfilesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutUserprofilesProfileIdAccountUserProfilesMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/accountUserProfiles', 'PUT'] as const
}

export function getPutUserprofilesProfileIdAccountUserProfilesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['accountUserProfiles']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.userprofiles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['accountUserProfiles']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['accountUserProfiles']['put']>[0]
      options?: Parameters<ReturnType<typeof client.userprofiles>['accountUserProfiles']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUserprofilesProfileIdAccountUserProfilesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(params)
        .accountUserProfiles.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUserprofilesProfileIdAccountUserProfiles<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['accountUserProfiles']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['accountUserProfiles']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.userprofiles>['accountUserProfiles']['put']>[0]
          options?: Parameters<
            ReturnType<typeof client.userprofiles>['accountUserProfiles']['put']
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
  const mutationDefaults = getPutUserprofilesProfileIdAccountUserProfilesMutationOptions<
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

export function getPostUserprofilesProfileIdAccountUserProfilesMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/accountUserProfiles', 'POST'] as const
}

export function getPostUserprofilesProfileIdAccountUserProfilesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['accountUserProfiles']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.userprofiles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['accountUserProfiles']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['accountUserProfiles']['post']>[0]
      options?: Parameters<ReturnType<typeof client.userprofiles>['accountUserProfiles']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserprofilesProfileIdAccountUserProfilesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(params)
        .accountUserProfiles.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserprofilesProfileIdAccountUserProfiles<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['accountUserProfiles']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.userprofiles>['accountUserProfiles']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.userprofiles>['accountUserProfiles']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.userprofiles>['accountUserProfiles']['post']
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
  const mutationDefaults = getPostUserprofilesProfileIdAccountUserProfilesMutationOptions<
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

export function getPatchUserprofilesProfileIdAccountUserProfilesMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/accountUserProfiles', 'PATCH'] as const
}

export function getPatchUserprofilesProfileIdAccountUserProfilesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['accountUserProfiles']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.userprofiles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['accountUserProfiles']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['accountUserProfiles']['patch']>[0]
      options: Parameters<ReturnType<typeof client.userprofiles>['accountUserProfiles']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUserprofilesProfileIdAccountUserProfilesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(params)
        .accountUserProfiles.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchUserprofilesProfileIdAccountUserProfiles<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['accountUserProfiles']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.userprofiles>['accountUserProfiles']['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.userprofiles>['accountUserProfiles']['patch']
          >[0]
          options: Parameters<
            ReturnType<typeof client.userprofiles>['accountUserProfiles']['patch']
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
  const mutationDefaults = getPatchUserprofilesProfileIdAccountUserProfilesMutationOptions<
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

export function getUserprofilesProfileIdAccountUserProfilesIdQueryKey(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['accountUserProfiles']>[0],
) {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/accountUserProfiles/{id}',
    params,
    params2,
  ] as const
}

export function getUserprofilesProfileIdAccountUserProfilesIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['accountUserProfiles']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['accountUserProfiles']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['accountUserProfiles']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.userprofiles>['accountUserProfiles']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['accountUserProfiles']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserprofilesProfileIdAccountUserProfilesIdQueryKey>
  >({
    queryKey: getUserprofilesProfileIdAccountUserProfilesIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .userprofiles(params)
        .accountUserProfiles(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserprofilesProfileIdAccountUserProfilesId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['accountUserProfiles']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['accountUserProfiles']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['accountUserProfiles']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.userprofiles>['accountUserProfiles']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdAccountUserProfilesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['accountUserProfiles']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserprofilesProfileIdAccountUserProfilesIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserprofilesProfileIdAccountUserProfilesId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['accountUserProfiles']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['accountUserProfiles']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['accountUserProfiles']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.userprofiles>['accountUserProfiles']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdAccountUserProfilesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['accountUserProfiles']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserprofilesProfileIdAccountUserProfilesIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdAccountsQueryKey(
  params: Parameters<typeof client.userprofiles>[0],
  options?: Parameters<ReturnType<typeof client.userprofiles>['accounts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['userprofiles', '/userprofiles/{profileId}/accounts', params, keyArgs] as const
}

export function getUserprofilesProfileIdAccountsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['accounts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['accounts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: Parameters<ReturnType<typeof client.userprofiles>['accounts']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['accounts']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserprofilesProfileIdAccountsQueryKey>
  >({
    queryKey: getUserprofilesProfileIdAccountsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .userprofiles(params)
        .accounts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserprofilesProfileIdAccounts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['accounts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['accounts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['accounts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['accounts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserprofilesProfileIdAccountsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserprofilesProfileIdAccounts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['accounts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['accounts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['accounts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['accounts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserprofilesProfileIdAccountsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutUserprofilesProfileIdAccountsMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/accounts', 'PUT'] as const
}

export function getPutUserprofilesProfileIdAccountsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['accounts']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.userprofiles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['accounts']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['accounts']['put']>[0]
      options?: Parameters<ReturnType<typeof client.userprofiles>['accounts']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUserprofilesProfileIdAccountsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.userprofiles(params).accounts.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUserprofilesProfileIdAccounts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['accounts']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['accounts']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.userprofiles>['accounts']['put']>[0]
          options?: Parameters<ReturnType<typeof client.userprofiles>['accounts']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutUserprofilesProfileIdAccountsMutationOptions<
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

export function getPatchUserprofilesProfileIdAccountsMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/accounts', 'PATCH'] as const
}

export function getPatchUserprofilesProfileIdAccountsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['accounts']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.userprofiles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['accounts']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['accounts']['patch']>[0]
      options: Parameters<ReturnType<typeof client.userprofiles>['accounts']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUserprofilesProfileIdAccountsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.userprofiles(params).accounts.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchUserprofilesProfileIdAccounts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['accounts']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['accounts']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.userprofiles>['accounts']['patch']>[0]
          options: Parameters<ReturnType<typeof client.userprofiles>['accounts']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchUserprofilesProfileIdAccountsMutationOptions<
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

export function getUserprofilesProfileIdAccountsIdQueryKey(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['accounts']>[0],
) {
  return ['userprofiles', '/userprofiles/{profileId}/accounts/{id}', params, params2] as const
}

export function getUserprofilesProfileIdAccountsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['accounts']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['accounts']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['accounts']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['accounts']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['accounts']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserprofilesProfileIdAccountsIdQueryKey>
  >({
    queryKey: getUserprofilesProfileIdAccountsIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .userprofiles(params)
        .accounts(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserprofilesProfileIdAccountsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['accounts']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['accounts']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['accounts']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['accounts']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdAccountsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['accounts']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserprofilesProfileIdAccountsIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserprofilesProfileIdAccountsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['accounts']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['accounts']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['accounts']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['accounts']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdAccountsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['accounts']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserprofilesProfileIdAccountsIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdAdsQueryKey(
  params: Parameters<typeof client.userprofiles>[0],
  options?: Parameters<ReturnType<typeof client.userprofiles>['ads']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['userprofiles', '/userprofiles/{profileId}/ads', params, keyArgs] as const
}

export function getUserprofilesProfileIdAdsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['ads']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['ads']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: Parameters<ReturnType<typeof client.userprofiles>['ads']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['ads']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserprofilesProfileIdAdsQueryKey>
  >({
    queryKey: getUserprofilesProfileIdAdsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .userprofiles(params)
        .ads.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserprofilesProfileIdAds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['ads']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['ads']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['ads']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdAdsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['ads']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserprofilesProfileIdAdsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserprofilesProfileIdAds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['ads']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['ads']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['ads']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdAdsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['ads']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserprofilesProfileIdAdsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutUserprofilesProfileIdAdsMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/ads', 'PUT'] as const
}

export function getPutUserprofilesProfileIdAdsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['ads']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.userprofiles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['ads']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['ads']['put']>[0]
      options?: Parameters<ReturnType<typeof client.userprofiles>['ads']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUserprofilesProfileIdAdsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.userprofiles(params).ads.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUserprofilesProfileIdAds<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['ads']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['ads']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.userprofiles>['ads']['put']>[0]
          options?: Parameters<ReturnType<typeof client.userprofiles>['ads']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutUserprofilesProfileIdAdsMutationOptions<TError, TOnMutateResult>(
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

export function getPostUserprofilesProfileIdAdsMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/ads', 'POST'] as const
}

export function getPostUserprofilesProfileIdAdsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['ads']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.userprofiles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['ads']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['ads']['post']>[0]
      options?: Parameters<ReturnType<typeof client.userprofiles>['ads']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserprofilesProfileIdAdsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.userprofiles(params).ads.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserprofilesProfileIdAds<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['ads']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['ads']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.userprofiles>['ads']['post']>[0]
          options?: Parameters<ReturnType<typeof client.userprofiles>['ads']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUserprofilesProfileIdAdsMutationOptions<TError, TOnMutateResult>(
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

export function getPatchUserprofilesProfileIdAdsMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/ads', 'PATCH'] as const
}

export function getPatchUserprofilesProfileIdAdsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['ads']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.userprofiles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['ads']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['ads']['patch']>[0]
      options: Parameters<ReturnType<typeof client.userprofiles>['ads']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUserprofilesProfileIdAdsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.userprofiles(params).ads.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchUserprofilesProfileIdAds<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['ads']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['ads']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.userprofiles>['ads']['patch']>[0]
          options: Parameters<ReturnType<typeof client.userprofiles>['ads']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchUserprofilesProfileIdAdsMutationOptions<TError, TOnMutateResult>(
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

export function getUserprofilesProfileIdAdsIdQueryKey(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['ads']>[0],
) {
  return ['userprofiles', '/userprofiles/{profileId}/ads/{id}', params, params2] as const
}

export function getUserprofilesProfileIdAdsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['ads']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['ads']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['ads']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['ads']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['ads']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserprofilesProfileIdAdsIdQueryKey>
  >({
    queryKey: getUserprofilesProfileIdAdsIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .userprofiles(params)
        .ads(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserprofilesProfileIdAdsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['ads']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['ads']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['ads']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['ads']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdAdsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['ads']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserprofilesProfileIdAdsIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserprofilesProfileIdAdsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['ads']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['ads']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['ads']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['ads']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdAdsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['ads']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserprofilesProfileIdAdsIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdAdvertiserGroupsQueryKey(
  params: Parameters<typeof client.userprofiles>[0],
  options?: Parameters<ReturnType<typeof client.userprofiles>['advertiserGroups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['userprofiles', '/userprofiles/{profileId}/advertiserGroups', params, keyArgs] as const
}

export function getUserprofilesProfileIdAdvertiserGroupsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['advertiserGroups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['advertiserGroups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: Parameters<ReturnType<typeof client.userprofiles>['advertiserGroups']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['advertiserGroups']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserprofilesProfileIdAdvertiserGroupsQueryKey>
  >({
    queryKey: getUserprofilesProfileIdAdvertiserGroupsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .userprofiles(params)
        .advertiserGroups.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserprofilesProfileIdAdvertiserGroups<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['advertiserGroups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['advertiserGroups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['advertiserGroups']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdAdvertiserGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['advertiserGroups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserprofilesProfileIdAdvertiserGroupsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserprofilesProfileIdAdvertiserGroups<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['advertiserGroups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['advertiserGroups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['advertiserGroups']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdAdvertiserGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['advertiserGroups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserprofilesProfileIdAdvertiserGroupsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutUserprofilesProfileIdAdvertiserGroupsMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/advertiserGroups', 'PUT'] as const
}

export function getPutUserprofilesProfileIdAdvertiserGroupsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['advertiserGroups']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.userprofiles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['advertiserGroups']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['advertiserGroups']['put']>[0]
      options?: Parameters<ReturnType<typeof client.userprofiles>['advertiserGroups']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUserprofilesProfileIdAdvertiserGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.userprofiles(params).advertiserGroups.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUserprofilesProfileIdAdvertiserGroups<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['advertiserGroups']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['advertiserGroups']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.userprofiles>['advertiserGroups']['put']>[0]
          options?: Parameters<ReturnType<typeof client.userprofiles>['advertiserGroups']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutUserprofilesProfileIdAdvertiserGroupsMutationOptions<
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

export function getPostUserprofilesProfileIdAdvertiserGroupsMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/advertiserGroups', 'POST'] as const
}

export function getPostUserprofilesProfileIdAdvertiserGroupsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['advertiserGroups']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.userprofiles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['advertiserGroups']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['advertiserGroups']['post']>[0]
      options?: Parameters<ReturnType<typeof client.userprofiles>['advertiserGroups']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserprofilesProfileIdAdvertiserGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.userprofiles(params).advertiserGroups.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserprofilesProfileIdAdvertiserGroups<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['advertiserGroups']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['advertiserGroups']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.userprofiles>['advertiserGroups']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.userprofiles>['advertiserGroups']['post']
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
  const mutationDefaults = getPostUserprofilesProfileIdAdvertiserGroupsMutationOptions<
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

export function getPatchUserprofilesProfileIdAdvertiserGroupsMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/advertiserGroups', 'PATCH'] as const
}

export function getPatchUserprofilesProfileIdAdvertiserGroupsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['advertiserGroups']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.userprofiles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['advertiserGroups']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['advertiserGroups']['patch']>[0]
      options: Parameters<ReturnType<typeof client.userprofiles>['advertiserGroups']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUserprofilesProfileIdAdvertiserGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(params)
        .advertiserGroups.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchUserprofilesProfileIdAdvertiserGroups<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['advertiserGroups']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['advertiserGroups']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.userprofiles>['advertiserGroups']['patch']>[0]
          options: Parameters<
            ReturnType<typeof client.userprofiles>['advertiserGroups']['patch']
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
  const mutationDefaults = getPatchUserprofilesProfileIdAdvertiserGroupsMutationOptions<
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

export function getUserprofilesProfileIdAdvertiserGroupsIdQueryKey(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['advertiserGroups']>[0],
) {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/advertiserGroups/{id}',
    params,
    params2,
  ] as const
}

export function getUserprofilesProfileIdAdvertiserGroupsIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['advertiserGroups']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['advertiserGroups']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['advertiserGroups']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.userprofiles>['advertiserGroups']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['advertiserGroups']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserprofilesProfileIdAdvertiserGroupsIdQueryKey>
  >({
    queryKey: getUserprofilesProfileIdAdvertiserGroupsIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .userprofiles(params)
        .advertiserGroups(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserprofilesProfileIdAdvertiserGroupsId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['advertiserGroups']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['advertiserGroups']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['advertiserGroups']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.userprofiles>['advertiserGroups']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdAdvertiserGroupsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['advertiserGroups']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserprofilesProfileIdAdvertiserGroupsIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserprofilesProfileIdAdvertiserGroupsId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['advertiserGroups']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['advertiserGroups']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['advertiserGroups']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.userprofiles>['advertiserGroups']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdAdvertiserGroupsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['advertiserGroups']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserprofilesProfileIdAdvertiserGroupsIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteUserprofilesProfileIdAdvertiserGroupsIdMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/advertiserGroups/{id}', 'DELETE'] as const
}

export function getDeleteUserprofilesProfileIdAdvertiserGroupsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['advertiserGroups']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['advertiserGroups']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['advertiserGroups']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.userprofiles>['advertiserGroups']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.userprofiles>['advertiserGroups']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUserprofilesProfileIdAdvertiserGroupsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(params)
        .advertiserGroups(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUserprofilesProfileIdAdvertiserGroupsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['advertiserGroups']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['advertiserGroups']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.userprofiles>['advertiserGroups']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.userprofiles>['advertiserGroups']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.userprofiles>['advertiserGroups']>['delete']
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
  const mutationDefaults = getDeleteUserprofilesProfileIdAdvertiserGroupsIdMutationOptions<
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

export function getUserprofilesProfileIdAdvertiserLandingPagesQueryKey(
  params: Parameters<typeof client.userprofiles>[0],
  options?: Parameters<ReturnType<typeof client.userprofiles>['advertiserLandingPages']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'userprofiles',
    '/userprofiles/{profileId}/advertiserLandingPages',
    params,
    keyArgs,
  ] as const
}

export function getUserprofilesProfileIdAdvertiserLandingPagesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['advertiserLandingPages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['advertiserLandingPages']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: Parameters<ReturnType<typeof client.userprofiles>['advertiserLandingPages']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['advertiserLandingPages']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserprofilesProfileIdAdvertiserLandingPagesQueryKey>
  >({
    queryKey: getUserprofilesProfileIdAdvertiserLandingPagesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .userprofiles(params)
        .advertiserLandingPages.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserprofilesProfileIdAdvertiserLandingPages<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['advertiserLandingPages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['advertiserLandingPages']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.userprofiles>['advertiserLandingPages']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdAdvertiserLandingPagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['advertiserLandingPages']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserprofilesProfileIdAdvertiserLandingPagesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserprofilesProfileIdAdvertiserLandingPages<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['advertiserLandingPages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['advertiserLandingPages']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.userprofiles>['advertiserLandingPages']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdAdvertiserLandingPagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['advertiserLandingPages']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserprofilesProfileIdAdvertiserLandingPagesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutUserprofilesProfileIdAdvertiserLandingPagesMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/advertiserLandingPages', 'PUT'] as const
}

export function getPutUserprofilesProfileIdAdvertiserLandingPagesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['advertiserLandingPages']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.userprofiles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['advertiserLandingPages']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['advertiserLandingPages']['put']>[0]
      options?: Parameters<
        ReturnType<typeof client.userprofiles>['advertiserLandingPages']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUserprofilesProfileIdAdvertiserLandingPagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(params)
        .advertiserLandingPages.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUserprofilesProfileIdAdvertiserLandingPages<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['advertiserLandingPages']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.userprofiles>['advertiserLandingPages']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.userprofiles>['advertiserLandingPages']['put']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.userprofiles>['advertiserLandingPages']['put']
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
  const mutationDefaults = getPutUserprofilesProfileIdAdvertiserLandingPagesMutationOptions<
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

export function getPostUserprofilesProfileIdAdvertiserLandingPagesMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/advertiserLandingPages', 'POST'] as const
}

export function getPostUserprofilesProfileIdAdvertiserLandingPagesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['advertiserLandingPages']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.userprofiles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['advertiserLandingPages']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['advertiserLandingPages']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.userprofiles>['advertiserLandingPages']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserprofilesProfileIdAdvertiserLandingPagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(params)
        .advertiserLandingPages.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserprofilesProfileIdAdvertiserLandingPages<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['advertiserLandingPages']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.userprofiles>['advertiserLandingPages']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.userprofiles>['advertiserLandingPages']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.userprofiles>['advertiserLandingPages']['post']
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
  const mutationDefaults = getPostUserprofilesProfileIdAdvertiserLandingPagesMutationOptions<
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

export function getPatchUserprofilesProfileIdAdvertiserLandingPagesMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/advertiserLandingPages', 'PATCH'] as const
}

export function getPatchUserprofilesProfileIdAdvertiserLandingPagesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['advertiserLandingPages']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.userprofiles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.userprofiles>['advertiserLandingPages']['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['advertiserLandingPages']['patch']>[0]
      options: Parameters<
        ReturnType<typeof client.userprofiles>['advertiserLandingPages']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUserprofilesProfileIdAdvertiserLandingPagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(params)
        .advertiserLandingPages.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchUserprofilesProfileIdAdvertiserLandingPages<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['advertiserLandingPages']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.userprofiles>['advertiserLandingPages']['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.userprofiles>['advertiserLandingPages']['patch']
          >[0]
          options: Parameters<
            ReturnType<typeof client.userprofiles>['advertiserLandingPages']['patch']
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
  const mutationDefaults = getPatchUserprofilesProfileIdAdvertiserLandingPagesMutationOptions<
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

export function getUserprofilesProfileIdAdvertiserLandingPagesIdQueryKey(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['advertiserLandingPages']>[0],
) {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/advertiserLandingPages/{id}',
    params,
    params2,
  ] as const
}

export function getUserprofilesProfileIdAdvertiserLandingPagesIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['advertiserLandingPages']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['advertiserLandingPages']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['advertiserLandingPages']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.userprofiles>['advertiserLandingPages']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.userprofiles>['advertiserLandingPages']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserprofilesProfileIdAdvertiserLandingPagesIdQueryKey>
  >({
    queryKey: getUserprofilesProfileIdAdvertiserLandingPagesIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .userprofiles(params)
        .advertiserLandingPages(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserprofilesProfileIdAdvertiserLandingPagesId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['advertiserLandingPages']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['advertiserLandingPages']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['advertiserLandingPages']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.userprofiles>['advertiserLandingPages']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdAdvertiserLandingPagesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['advertiserLandingPages']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserprofilesProfileIdAdvertiserLandingPagesIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserprofilesProfileIdAdvertiserLandingPagesId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['advertiserLandingPages']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['advertiserLandingPages']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['advertiserLandingPages']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.userprofiles>['advertiserLandingPages']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdAdvertiserLandingPagesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['advertiserLandingPages']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserprofilesProfileIdAdvertiserLandingPagesIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdAdvertisersQueryKey(
  params: Parameters<typeof client.userprofiles>[0],
  options?: Parameters<ReturnType<typeof client.userprofiles>['advertisers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['userprofiles', '/userprofiles/{profileId}/advertisers', params, keyArgs] as const
}

export function getUserprofilesProfileIdAdvertisersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['advertisers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['advertisers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: Parameters<ReturnType<typeof client.userprofiles>['advertisers']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['advertisers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserprofilesProfileIdAdvertisersQueryKey>
  >({
    queryKey: getUserprofilesProfileIdAdvertisersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .userprofiles(params)
        .advertisers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserprofilesProfileIdAdvertisers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['advertisers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['advertisers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['advertisers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdAdvertisersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['advertisers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserprofilesProfileIdAdvertisersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserprofilesProfileIdAdvertisers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['advertisers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['advertisers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['advertisers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdAdvertisersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['advertisers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserprofilesProfileIdAdvertisersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutUserprofilesProfileIdAdvertisersMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/advertisers', 'PUT'] as const
}

export function getPutUserprofilesProfileIdAdvertisersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['advertisers']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.userprofiles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['advertisers']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['advertisers']['put']>[0]
      options?: Parameters<ReturnType<typeof client.userprofiles>['advertisers']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUserprofilesProfileIdAdvertisersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.userprofiles(params).advertisers.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUserprofilesProfileIdAdvertisers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['advertisers']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['advertisers']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.userprofiles>['advertisers']['put']>[0]
          options?: Parameters<ReturnType<typeof client.userprofiles>['advertisers']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutUserprofilesProfileIdAdvertisersMutationOptions<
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

export function getPostUserprofilesProfileIdAdvertisersMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/advertisers', 'POST'] as const
}

export function getPostUserprofilesProfileIdAdvertisersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['advertisers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.userprofiles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['advertisers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['advertisers']['post']>[0]
      options?: Parameters<ReturnType<typeof client.userprofiles>['advertisers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserprofilesProfileIdAdvertisersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.userprofiles(params).advertisers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserprofilesProfileIdAdvertisers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['advertisers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['advertisers']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.userprofiles>['advertisers']['post']>[0]
          options?: Parameters<ReturnType<typeof client.userprofiles>['advertisers']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUserprofilesProfileIdAdvertisersMutationOptions<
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

export function getPatchUserprofilesProfileIdAdvertisersMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/advertisers', 'PATCH'] as const
}

export function getPatchUserprofilesProfileIdAdvertisersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['advertisers']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.userprofiles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['advertisers']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['advertisers']['patch']>[0]
      options: Parameters<ReturnType<typeof client.userprofiles>['advertisers']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUserprofilesProfileIdAdvertisersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.userprofiles(params).advertisers.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchUserprofilesProfileIdAdvertisers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['advertisers']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['advertisers']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.userprofiles>['advertisers']['patch']>[0]
          options: Parameters<ReturnType<typeof client.userprofiles>['advertisers']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchUserprofilesProfileIdAdvertisersMutationOptions<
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

export function getUserprofilesProfileIdAdvertisersIdQueryKey(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['advertisers']>[0],
) {
  return ['userprofiles', '/userprofiles/{profileId}/advertisers/{id}', params, params2] as const
}

export function getUserprofilesProfileIdAdvertisersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['advertisers']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['advertisers']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['advertisers']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['advertisers']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['advertisers']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserprofilesProfileIdAdvertisersIdQueryKey>
  >({
    queryKey: getUserprofilesProfileIdAdvertisersIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .userprofiles(params)
        .advertisers(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserprofilesProfileIdAdvertisersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['advertisers']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['advertisers']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['advertisers']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['advertisers']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdAdvertisersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['advertisers']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserprofilesProfileIdAdvertisersIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserprofilesProfileIdAdvertisersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['advertisers']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['advertisers']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['advertisers']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['advertisers']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdAdvertisersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['advertisers']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserprofilesProfileIdAdvertisersIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdBrowsersQueryKey(
  params: Parameters<typeof client.userprofiles>[0],
) {
  return ['userprofiles', '/userprofiles/{profileId}/browsers', params] as const
}

export function getUserprofilesProfileIdBrowsersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['browsers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['browsers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: Parameters<ReturnType<typeof client.userprofiles>['browsers']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['browsers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserprofilesProfileIdBrowsersQueryKey>
  >({
    queryKey: getUserprofilesProfileIdBrowsersQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .userprofiles(params)
        .browsers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserprofilesProfileIdBrowsers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['browsers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['browsers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['browsers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdBrowsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['browsers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserprofilesProfileIdBrowsersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserprofilesProfileIdBrowsers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['browsers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['browsers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['browsers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdBrowsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['browsers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserprofilesProfileIdBrowsersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdCampaignsQueryKey(
  params: Parameters<typeof client.userprofiles>[0],
  options?: Parameters<ReturnType<typeof client.userprofiles>['campaigns']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['userprofiles', '/userprofiles/{profileId}/campaigns', params, keyArgs] as const
}

export function getUserprofilesProfileIdCampaignsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['campaigns']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['campaigns']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: Parameters<ReturnType<typeof client.userprofiles>['campaigns']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['campaigns']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserprofilesProfileIdCampaignsQueryKey>
  >({
    queryKey: getUserprofilesProfileIdCampaignsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .userprofiles(params)
        .campaigns.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserprofilesProfileIdCampaigns<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['campaigns']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['campaigns']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['campaigns']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdCampaignsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['campaigns']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserprofilesProfileIdCampaignsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserprofilesProfileIdCampaigns<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['campaigns']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['campaigns']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['campaigns']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdCampaignsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['campaigns']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserprofilesProfileIdCampaignsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutUserprofilesProfileIdCampaignsMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/campaigns', 'PUT'] as const
}

export function getPutUserprofilesProfileIdCampaignsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['campaigns']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.userprofiles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['campaigns']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['campaigns']['put']>[0]
      options?: Parameters<ReturnType<typeof client.userprofiles>['campaigns']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUserprofilesProfileIdCampaignsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.userprofiles(params).campaigns.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUserprofilesProfileIdCampaigns<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['campaigns']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['campaigns']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.userprofiles>['campaigns']['put']>[0]
          options?: Parameters<ReturnType<typeof client.userprofiles>['campaigns']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutUserprofilesProfileIdCampaignsMutationOptions<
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

export function getPostUserprofilesProfileIdCampaignsMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/campaigns', 'POST'] as const
}

export function getPostUserprofilesProfileIdCampaignsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['campaigns']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.userprofiles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['campaigns']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['campaigns']['post']>[0]
      options?: Parameters<ReturnType<typeof client.userprofiles>['campaigns']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserprofilesProfileIdCampaignsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.userprofiles(params).campaigns.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserprofilesProfileIdCampaigns<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['campaigns']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['campaigns']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.userprofiles>['campaigns']['post']>[0]
          options?: Parameters<ReturnType<typeof client.userprofiles>['campaigns']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUserprofilesProfileIdCampaignsMutationOptions<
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

export function getPatchUserprofilesProfileIdCampaignsMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/campaigns', 'PATCH'] as const
}

export function getPatchUserprofilesProfileIdCampaignsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['campaigns']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.userprofiles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['campaigns']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['campaigns']['patch']>[0]
      options: Parameters<ReturnType<typeof client.userprofiles>['campaigns']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUserprofilesProfileIdCampaignsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.userprofiles(params).campaigns.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchUserprofilesProfileIdCampaigns<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['campaigns']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['campaigns']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.userprofiles>['campaigns']['patch']>[0]
          options: Parameters<ReturnType<typeof client.userprofiles>['campaigns']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchUserprofilesProfileIdCampaignsMutationOptions<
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

export function getUserprofilesProfileIdCampaignsCampaignIdCampaignCreativeAssociationsQueryKey(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['campaigns']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.userprofiles>['campaigns']
    >['campaignCreativeAssociations']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'userprofiles',
    '/userprofiles/{profileId}/campaigns/{campaignId}/campaignCreativeAssociations',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getUserprofilesProfileIdCampaignsCampaignIdCampaignCreativeAssociationsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.userprofiles>['campaigns']
        >['campaignCreativeAssociations']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.userprofiles>['campaigns']
        >['campaignCreativeAssociations']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['campaigns']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.userprofiles>['campaigns']
    >['campaignCreativeAssociations']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.userprofiles>['campaigns']
          >['campaignCreativeAssociations']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getUserprofilesProfileIdCampaignsCampaignIdCampaignCreativeAssociationsQueryKey
    >
  >({
    queryKey: getUserprofilesProfileIdCampaignsCampaignIdCampaignCreativeAssociationsQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .userprofiles(params)
        .campaigns(params2)
        .campaignCreativeAssociations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserprofilesProfileIdCampaignsCampaignIdCampaignCreativeAssociations<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.userprofiles>['campaigns']
        >['campaignCreativeAssociations']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.userprofiles>['campaigns']
        >['campaignCreativeAssociations']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['campaigns']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.userprofiles>['campaigns']
              >['campaignCreativeAssociations']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getUserprofilesProfileIdCampaignsCampaignIdCampaignCreativeAssociationsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.userprofiles>['campaigns']
      >['campaignCreativeAssociations']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserprofilesProfileIdCampaignsCampaignIdCampaignCreativeAssociationsQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserprofilesProfileIdCampaignsCampaignIdCampaignCreativeAssociations<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.userprofiles>['campaigns']
        >['campaignCreativeAssociations']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.userprofiles>['campaigns']
        >['campaignCreativeAssociations']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['campaigns']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.userprofiles>['campaigns']
              >['campaignCreativeAssociations']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getUserprofilesProfileIdCampaignsCampaignIdCampaignCreativeAssociationsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.userprofiles>['campaigns']
      >['campaignCreativeAssociations']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserprofilesProfileIdCampaignsCampaignIdCampaignCreativeAssociationsQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostUserprofilesProfileIdCampaignsCampaignIdCampaignCreativeAssociationsMutationKey() {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/campaigns/{campaignId}/campaignCreativeAssociations',
    'POST',
  ] as const
}

export function getPostUserprofilesProfileIdCampaignsCampaignIdCampaignCreativeAssociationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.userprofiles>['campaigns']
        >['campaignCreativeAssociations']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['campaigns']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.userprofiles>['campaigns']
          >['campaignCreativeAssociations']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.userprofiles>['campaigns']
        >['campaignCreativeAssociations']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.userprofiles>['campaigns']
        >['campaignCreativeAssociations']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostUserprofilesProfileIdCampaignsCampaignIdCampaignCreativeAssociationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(params)
        .campaigns(params2)
        .campaignCreativeAssociations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserprofilesProfileIdCampaignsCampaignIdCampaignCreativeAssociations<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.userprofiles>['campaigns']
        >['campaignCreativeAssociations']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['campaigns']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.userprofiles>['campaigns']
              >['campaignCreativeAssociations']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.userprofiles>['campaigns']
            >['campaignCreativeAssociations']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.userprofiles>['campaigns']
            >['campaignCreativeAssociations']['post']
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
  const mutationDefaults =
    getPostUserprofilesProfileIdCampaignsCampaignIdCampaignCreativeAssociationsMutationOptions<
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

export function getUserprofilesProfileIdCampaignsIdQueryKey(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['campaigns']>[0],
) {
  return ['userprofiles', '/userprofiles/{profileId}/campaigns/{id}', params, params2] as const
}

export function getUserprofilesProfileIdCampaignsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['campaigns']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['campaigns']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['campaigns']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['campaigns']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['campaigns']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserprofilesProfileIdCampaignsIdQueryKey>
  >({
    queryKey: getUserprofilesProfileIdCampaignsIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .userprofiles(params)
        .campaigns(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserprofilesProfileIdCampaignsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['campaigns']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['campaigns']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['campaigns']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['campaigns']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdCampaignsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['campaigns']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserprofilesProfileIdCampaignsIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserprofilesProfileIdCampaignsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['campaigns']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['campaigns']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['campaigns']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['campaigns']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdCampaignsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['campaigns']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserprofilesProfileIdCampaignsIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdChangeLogsQueryKey(
  params: Parameters<typeof client.userprofiles>[0],
  options?: Parameters<ReturnType<typeof client.userprofiles>['changeLogs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['userprofiles', '/userprofiles/{profileId}/changeLogs', params, keyArgs] as const
}

export function getUserprofilesProfileIdChangeLogsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['changeLogs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['changeLogs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: Parameters<ReturnType<typeof client.userprofiles>['changeLogs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['changeLogs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserprofilesProfileIdChangeLogsQueryKey>
  >({
    queryKey: getUserprofilesProfileIdChangeLogsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .userprofiles(params)
        .changeLogs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserprofilesProfileIdChangeLogs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['changeLogs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['changeLogs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['changeLogs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdChangeLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['changeLogs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserprofilesProfileIdChangeLogsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserprofilesProfileIdChangeLogs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['changeLogs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['changeLogs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['changeLogs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdChangeLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['changeLogs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserprofilesProfileIdChangeLogsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdChangeLogsIdQueryKey(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['changeLogs']>[0],
) {
  return ['userprofiles', '/userprofiles/{profileId}/changeLogs/{id}', params, params2] as const
}

export function getUserprofilesProfileIdChangeLogsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['changeLogs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['changeLogs']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['changeLogs']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['changeLogs']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['changeLogs']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserprofilesProfileIdChangeLogsIdQueryKey>
  >({
    queryKey: getUserprofilesProfileIdChangeLogsIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .userprofiles(params)
        .changeLogs(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserprofilesProfileIdChangeLogsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['changeLogs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['changeLogs']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['changeLogs']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['changeLogs']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdChangeLogsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['changeLogs']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserprofilesProfileIdChangeLogsIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserprofilesProfileIdChangeLogsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['changeLogs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['changeLogs']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['changeLogs']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['changeLogs']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdChangeLogsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['changeLogs']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserprofilesProfileIdChangeLogsIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdCitiesQueryKey(
  params: Parameters<typeof client.userprofiles>[0],
  options?: Parameters<ReturnType<typeof client.userprofiles>['cities']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['userprofiles', '/userprofiles/{profileId}/cities', params, keyArgs] as const
}

export function getUserprofilesProfileIdCitiesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['cities']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['cities']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: Parameters<ReturnType<typeof client.userprofiles>['cities']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['cities']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserprofilesProfileIdCitiesQueryKey>
  >({
    queryKey: getUserprofilesProfileIdCitiesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .userprofiles(params)
        .cities.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserprofilesProfileIdCities<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['cities']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['cities']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['cities']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdCitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['cities']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserprofilesProfileIdCitiesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserprofilesProfileIdCities<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['cities']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['cities']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['cities']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdCitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['cities']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserprofilesProfileIdCitiesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdConnectionTypesQueryKey(
  params: Parameters<typeof client.userprofiles>[0],
) {
  return ['userprofiles', '/userprofiles/{profileId}/connectionTypes', params] as const
}

export function getUserprofilesProfileIdConnectionTypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['connectionTypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['connectionTypes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: Parameters<ReturnType<typeof client.userprofiles>['connectionTypes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['connectionTypes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserprofilesProfileIdConnectionTypesQueryKey>
  >({
    queryKey: getUserprofilesProfileIdConnectionTypesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .userprofiles(params)
        .connectionTypes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserprofilesProfileIdConnectionTypes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['connectionTypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['connectionTypes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['connectionTypes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdConnectionTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['connectionTypes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserprofilesProfileIdConnectionTypesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserprofilesProfileIdConnectionTypes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['connectionTypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['connectionTypes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['connectionTypes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdConnectionTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['connectionTypes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserprofilesProfileIdConnectionTypesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdConnectionTypesIdQueryKey(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['connectionTypes']>[0],
) {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/connectionTypes/{id}',
    params,
    params2,
  ] as const
}

export function getUserprofilesProfileIdConnectionTypesIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['connectionTypes']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['connectionTypes']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['connectionTypes']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.userprofiles>['connectionTypes']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['connectionTypes']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserprofilesProfileIdConnectionTypesIdQueryKey>
  >({
    queryKey: getUserprofilesProfileIdConnectionTypesIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .userprofiles(params)
        .connectionTypes(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserprofilesProfileIdConnectionTypesId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['connectionTypes']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['connectionTypes']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['connectionTypes']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['connectionTypes']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdConnectionTypesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['connectionTypes']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserprofilesProfileIdConnectionTypesIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserprofilesProfileIdConnectionTypesId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['connectionTypes']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['connectionTypes']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['connectionTypes']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['connectionTypes']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdConnectionTypesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['connectionTypes']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserprofilesProfileIdConnectionTypesIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdContentCategoriesQueryKey(
  params: Parameters<typeof client.userprofiles>[0],
  options?: Parameters<ReturnType<typeof client.userprofiles>['contentCategories']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['userprofiles', '/userprofiles/{profileId}/contentCategories', params, keyArgs] as const
}

export function getUserprofilesProfileIdContentCategoriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['contentCategories']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['contentCategories']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: Parameters<ReturnType<typeof client.userprofiles>['contentCategories']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['contentCategories']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserprofilesProfileIdContentCategoriesQueryKey>
  >({
    queryKey: getUserprofilesProfileIdContentCategoriesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .userprofiles(params)
        .contentCategories.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserprofilesProfileIdContentCategories<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['contentCategories']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['contentCategories']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['contentCategories']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdContentCategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['contentCategories']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserprofilesProfileIdContentCategoriesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserprofilesProfileIdContentCategories<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['contentCategories']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['contentCategories']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['contentCategories']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdContentCategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['contentCategories']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserprofilesProfileIdContentCategoriesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutUserprofilesProfileIdContentCategoriesMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/contentCategories', 'PUT'] as const
}

export function getPutUserprofilesProfileIdContentCategoriesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['contentCategories']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.userprofiles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['contentCategories']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['contentCategories']['put']>[0]
      options?: Parameters<ReturnType<typeof client.userprofiles>['contentCategories']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUserprofilesProfileIdContentCategoriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.userprofiles(params).contentCategories.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUserprofilesProfileIdContentCategories<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['contentCategories']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['contentCategories']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.userprofiles>['contentCategories']['put']>[0]
          options?: Parameters<
            ReturnType<typeof client.userprofiles>['contentCategories']['put']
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
  const mutationDefaults = getPutUserprofilesProfileIdContentCategoriesMutationOptions<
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

export function getPostUserprofilesProfileIdContentCategoriesMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/contentCategories', 'POST'] as const
}

export function getPostUserprofilesProfileIdContentCategoriesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['contentCategories']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.userprofiles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['contentCategories']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['contentCategories']['post']>[0]
      options?: Parameters<ReturnType<typeof client.userprofiles>['contentCategories']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserprofilesProfileIdContentCategoriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(params)
        .contentCategories.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserprofilesProfileIdContentCategories<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['contentCategories']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['contentCategories']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.userprofiles>['contentCategories']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.userprofiles>['contentCategories']['post']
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
  const mutationDefaults = getPostUserprofilesProfileIdContentCategoriesMutationOptions<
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

export function getPatchUserprofilesProfileIdContentCategoriesMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/contentCategories', 'PATCH'] as const
}

export function getPatchUserprofilesProfileIdContentCategoriesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['contentCategories']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.userprofiles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['contentCategories']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['contentCategories']['patch']>[0]
      options: Parameters<ReturnType<typeof client.userprofiles>['contentCategories']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUserprofilesProfileIdContentCategoriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(params)
        .contentCategories.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchUserprofilesProfileIdContentCategories<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['contentCategories']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['contentCategories']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.userprofiles>['contentCategories']['patch']>[0]
          options: Parameters<
            ReturnType<typeof client.userprofiles>['contentCategories']['patch']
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
  const mutationDefaults = getPatchUserprofilesProfileIdContentCategoriesMutationOptions<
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

export function getUserprofilesProfileIdContentCategoriesIdQueryKey(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['contentCategories']>[0],
) {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/contentCategories/{id}',
    params,
    params2,
  ] as const
}

export function getUserprofilesProfileIdContentCategoriesIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['contentCategories']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['contentCategories']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['contentCategories']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.userprofiles>['contentCategories']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['contentCategories']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserprofilesProfileIdContentCategoriesIdQueryKey>
  >({
    queryKey: getUserprofilesProfileIdContentCategoriesIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .userprofiles(params)
        .contentCategories(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserprofilesProfileIdContentCategoriesId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['contentCategories']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['contentCategories']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['contentCategories']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.userprofiles>['contentCategories']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdContentCategoriesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['contentCategories']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserprofilesProfileIdContentCategoriesIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserprofilesProfileIdContentCategoriesId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['contentCategories']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['contentCategories']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['contentCategories']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.userprofiles>['contentCategories']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdContentCategoriesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['contentCategories']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserprofilesProfileIdContentCategoriesIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteUserprofilesProfileIdContentCategoriesIdMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/contentCategories/{id}', 'DELETE'] as const
}

export function getDeleteUserprofilesProfileIdContentCategoriesIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['contentCategories']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['contentCategories']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.userprofiles>['contentCategories']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.userprofiles>['contentCategories']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.userprofiles>['contentCategories']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUserprofilesProfileIdContentCategoriesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(params)
        .contentCategories(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUserprofilesProfileIdContentCategoriesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['contentCategories']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['contentCategories']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.userprofiles>['contentCategories']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.userprofiles>['contentCategories']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.userprofiles>['contentCategories']>['delete']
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
  const mutationDefaults = getDeleteUserprofilesProfileIdContentCategoriesIdMutationOptions<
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

export function getPostUserprofilesProfileIdConversionsBatchinsertMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/conversions/batchinsert', 'POST'] as const
}

export function getPostUserprofilesProfileIdConversionsBatchinsertMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['conversions']['batchinsert']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.userprofiles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.userprofiles>['conversions']['batchinsert']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.userprofiles>['conversions']['batchinsert']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.userprofiles>['conversions']['batchinsert']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserprofilesProfileIdConversionsBatchinsertMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(params)
        .conversions.batchinsert.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserprofilesProfileIdConversionsBatchinsert<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['conversions']['batchinsert']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.userprofiles>['conversions']['batchinsert']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.userprofiles>['conversions']['batchinsert']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.userprofiles>['conversions']['batchinsert']['post']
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
  const mutationDefaults = getPostUserprofilesProfileIdConversionsBatchinsertMutationOptions<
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

export function getPostUserprofilesProfileIdConversionsBatchupdateMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/conversions/batchupdate', 'POST'] as const
}

export function getPostUserprofilesProfileIdConversionsBatchupdateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['conversions']['batchupdate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.userprofiles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.userprofiles>['conversions']['batchupdate']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.userprofiles>['conversions']['batchupdate']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.userprofiles>['conversions']['batchupdate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserprofilesProfileIdConversionsBatchupdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(params)
        .conversions.batchupdate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserprofilesProfileIdConversionsBatchupdate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['conversions']['batchupdate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.userprofiles>['conversions']['batchupdate']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.userprofiles>['conversions']['batchupdate']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.userprofiles>['conversions']['batchupdate']['post']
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
  const mutationDefaults = getPostUserprofilesProfileIdConversionsBatchupdateMutationOptions<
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

export function getUserprofilesProfileIdCountriesQueryKey(
  params: Parameters<typeof client.userprofiles>[0],
) {
  return ['userprofiles', '/userprofiles/{profileId}/countries', params] as const
}

export function getUserprofilesProfileIdCountriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['countries']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['countries']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: Parameters<ReturnType<typeof client.userprofiles>['countries']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['countries']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserprofilesProfileIdCountriesQueryKey>
  >({
    queryKey: getUserprofilesProfileIdCountriesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .userprofiles(params)
        .countries.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserprofilesProfileIdCountries<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['countries']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['countries']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['countries']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdCountriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['countries']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserprofilesProfileIdCountriesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserprofilesProfileIdCountries<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['countries']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['countries']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['countries']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdCountriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['countries']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserprofilesProfileIdCountriesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdCountriesDartIdQueryKey(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['countries']>[0],
) {
  return ['userprofiles', '/userprofiles/{profileId}/countries/{dartId}', params, params2] as const
}

export function getUserprofilesProfileIdCountriesDartIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['countries']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['countries']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['countries']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['countries']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['countries']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserprofilesProfileIdCountriesDartIdQueryKey>
  >({
    queryKey: getUserprofilesProfileIdCountriesDartIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .userprofiles(params)
        .countries(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserprofilesProfileIdCountriesDartId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['countries']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['countries']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['countries']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['countries']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdCountriesDartIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['countries']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserprofilesProfileIdCountriesDartIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserprofilesProfileIdCountriesDartId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['countries']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['countries']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['countries']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['countries']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdCountriesDartIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['countries']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserprofilesProfileIdCountriesDartIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostUserprofilesProfileIdCreativeAssetsAdvertiserIdCreativeAssetsMutationKey() {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/creativeAssets/{advertiserId}/creativeAssets',
    'POST',
  ] as const
}

export function getPostUserprofilesProfileIdCreativeAssetsAdvertiserIdCreativeAssetsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.userprofiles>['creativeAssets']
        >['creativeAssets']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['creativeAssets']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.userprofiles>['creativeAssets']
          >['creativeAssets']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.userprofiles>['creativeAssets']
        >['creativeAssets']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.userprofiles>['creativeAssets']
        >['creativeAssets']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserprofilesProfileIdCreativeAssetsAdvertiserIdCreativeAssetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(params)
        .creativeAssets(params2)
        .creativeAssets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserprofilesProfileIdCreativeAssetsAdvertiserIdCreativeAssets<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.userprofiles>['creativeAssets']
        >['creativeAssets']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['creativeAssets']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.userprofiles>['creativeAssets']
              >['creativeAssets']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.userprofiles>['creativeAssets']
            >['creativeAssets']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.userprofiles>['creativeAssets']
            >['creativeAssets']['post']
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
  const mutationDefaults =
    getPostUserprofilesProfileIdCreativeAssetsAdvertiserIdCreativeAssetsMutationOptions<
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

export function getUserprofilesProfileIdCreativeFieldsQueryKey(
  params: Parameters<typeof client.userprofiles>[0],
  options?: Parameters<ReturnType<typeof client.userprofiles>['creativeFields']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['userprofiles', '/userprofiles/{profileId}/creativeFields', params, keyArgs] as const
}

export function getUserprofilesProfileIdCreativeFieldsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: Parameters<ReturnType<typeof client.userprofiles>['creativeFields']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserprofilesProfileIdCreativeFieldsQueryKey>
  >({
    queryKey: getUserprofilesProfileIdCreativeFieldsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .userprofiles(params)
        .creativeFields.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserprofilesProfileIdCreativeFields<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdCreativeFieldsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['creativeFields']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserprofilesProfileIdCreativeFieldsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserprofilesProfileIdCreativeFields<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdCreativeFieldsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['creativeFields']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserprofilesProfileIdCreativeFieldsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutUserprofilesProfileIdCreativeFieldsMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/creativeFields', 'PUT'] as const
}

export function getPutUserprofilesProfileIdCreativeFieldsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.userprofiles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['creativeFields']['put']>[0]
      options?: Parameters<ReturnType<typeof client.userprofiles>['creativeFields']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUserprofilesProfileIdCreativeFieldsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.userprofiles(params).creativeFields.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUserprofilesProfileIdCreativeFields<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.userprofiles>['creativeFields']['put']>[0]
          options?: Parameters<ReturnType<typeof client.userprofiles>['creativeFields']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutUserprofilesProfileIdCreativeFieldsMutationOptions<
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

export function getPostUserprofilesProfileIdCreativeFieldsMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/creativeFields', 'POST'] as const
}

export function getPostUserprofilesProfileIdCreativeFieldsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.userprofiles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['creativeFields']['post']>[0]
      options?: Parameters<ReturnType<typeof client.userprofiles>['creativeFields']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserprofilesProfileIdCreativeFieldsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.userprofiles(params).creativeFields.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserprofilesProfileIdCreativeFields<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.userprofiles>['creativeFields']['post']>[0]
          options?: Parameters<ReturnType<typeof client.userprofiles>['creativeFields']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUserprofilesProfileIdCreativeFieldsMutationOptions<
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

export function getPatchUserprofilesProfileIdCreativeFieldsMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/creativeFields', 'PATCH'] as const
}

export function getPatchUserprofilesProfileIdCreativeFieldsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.userprofiles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['creativeFields']['patch']>[0]
      options: Parameters<ReturnType<typeof client.userprofiles>['creativeFields']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUserprofilesProfileIdCreativeFieldsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.userprofiles(params).creativeFields.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchUserprofilesProfileIdCreativeFields<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.userprofiles>['creativeFields']['patch']>[0]
          options: Parameters<ReturnType<typeof client.userprofiles>['creativeFields']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchUserprofilesProfileIdCreativeFieldsMutationOptions<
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

export function getUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesQueryKey(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['creativeFields']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.userprofiles>['creativeFields']
    >['creativeFieldValues']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'userprofiles',
    '/userprofiles/{profileId}/creativeFields/{creativeFieldId}/creativeFieldValues',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.userprofiles>['creativeFields']
        >['creativeFieldValues']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.userprofiles>['creativeFields']
        >['creativeFieldValues']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['creativeFields']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.userprofiles>['creativeFields']
    >['creativeFieldValues']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.userprofiles>['creativeFields']
          >['creativeFieldValues']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesQueryKey
    >
  >({
    queryKey: getUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .userprofiles(params)
        .creativeFields(params2)
        .creativeFieldValues.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValues<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.userprofiles>['creativeFields']
        >['creativeFieldValues']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.userprofiles>['creativeFields']
        >['creativeFieldValues']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['creativeFields']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.userprofiles>['creativeFields']
              >['creativeFieldValues']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.userprofiles>['creativeFields']
      >['creativeFieldValues']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValues<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.userprofiles>['creativeFields']
        >['creativeFieldValues']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.userprofiles>['creativeFields']
        >['creativeFieldValues']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['creativeFields']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.userprofiles>['creativeFields']
              >['creativeFieldValues']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.userprofiles>['creativeFields']
      >['creativeFieldValues']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesMutationKey() {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/creativeFields/{creativeFieldId}/creativeFieldValues',
    'PUT',
  ] as const
}

export function getPutUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.userprofiles>['creativeFields']
        >['creativeFieldValues']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['creativeFields']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.userprofiles>['creativeFields']
          >['creativeFieldValues']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.userprofiles>['creativeFields']
        >['creativeFieldValues']['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.userprofiles>['creativeFields']
        >['creativeFieldValues']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(params)
        .creativeFields(params2)
        .creativeFieldValues.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValues<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.userprofiles>['creativeFields']
        >['creativeFieldValues']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['creativeFields']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.userprofiles>['creativeFields']
              >['creativeFieldValues']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.userprofiles>['creativeFields']
            >['creativeFieldValues']['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.userprofiles>['creativeFields']
            >['creativeFieldValues']['put']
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
  const mutationDefaults =
    getPutUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesMutationOptions<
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

export function getPostUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesMutationKey() {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/creativeFields/{creativeFieldId}/creativeFieldValues',
    'POST',
  ] as const
}

export function getPostUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.userprofiles>['creativeFields']
        >['creativeFieldValues']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['creativeFields']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.userprofiles>['creativeFields']
          >['creativeFieldValues']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.userprofiles>['creativeFields']
        >['creativeFieldValues']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.userprofiles>['creativeFields']
        >['creativeFieldValues']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(params)
        .creativeFields(params2)
        .creativeFieldValues.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValues<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.userprofiles>['creativeFields']
        >['creativeFieldValues']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['creativeFields']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.userprofiles>['creativeFields']
              >['creativeFieldValues']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.userprofiles>['creativeFields']
            >['creativeFieldValues']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.userprofiles>['creativeFields']
            >['creativeFieldValues']['post']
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
  const mutationDefaults =
    getPostUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesMutationOptions<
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

export function getPatchUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesMutationKey() {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/creativeFields/{creativeFieldId}/creativeFieldValues',
    'PATCH',
  ] as const
}

export function getPatchUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.userprofiles>['creativeFields']
        >['creativeFieldValues']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['creativeFields']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.userprofiles>['creativeFields']
          >['creativeFieldValues']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.userprofiles>['creativeFields']
        >['creativeFieldValues']['patch']
      >[0]
      options: Parameters<
        ReturnType<
          ReturnType<typeof client.userprofiles>['creativeFields']
        >['creativeFieldValues']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPatchUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(params)
        .creativeFields(params2)
        .creativeFieldValues.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValues<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.userprofiles>['creativeFields']
        >['creativeFieldValues']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['creativeFields']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.userprofiles>['creativeFields']
              >['creativeFieldValues']['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.userprofiles>['creativeFields']
            >['creativeFieldValues']['patch']
          >[0]
          options: Parameters<
            ReturnType<
              ReturnType<typeof client.userprofiles>['creativeFields']
            >['creativeFieldValues']['patch']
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
  const mutationDefaults =
    getPatchUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesMutationOptions<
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

export function getUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesIdQueryKey(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['creativeFields']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']>['creativeFieldValues']
  >[0],
) {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/creativeFields/{creativeFieldId}/creativeFieldValues/{id}',
    params,
    params2,
    params3,
  ] as const
}

export function getUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.userprofiles>['creativeFields']
          >['creativeFieldValues']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.userprofiles>['creativeFields']
          >['creativeFieldValues']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['creativeFields']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']>['creativeFieldValues']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']>['creativeFieldValues']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.userprofiles>['creativeFields']
            >['creativeFieldValues']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesIdQueryKey
    >
  >({
    queryKey: getUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesIdQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .userprofiles(params)
        .creativeFields(params2)
        .creativeFieldValues(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.userprofiles>['creativeFields']
          >['creativeFieldValues']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.userprofiles>['creativeFields']
          >['creativeFieldValues']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['creativeFields']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']>['creativeFieldValues']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.userprofiles>['creativeFields']
                >['creativeFieldValues']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']>['creativeFieldValues']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.userprofiles>['creativeFields']
          >['creativeFieldValues']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.userprofiles>['creativeFields']
          >['creativeFieldValues']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['creativeFields']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']>['creativeFieldValues']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.userprofiles>['creativeFields']
                >['creativeFieldValues']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']>['creativeFieldValues']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesIdMutationKey() {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/creativeFields/{creativeFieldId}/creativeFieldValues/{id}',
    'DELETE',
  ] as const
}

export function getDeleteUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.userprofiles>['creativeFields']
          >['creativeFieldValues']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['creativeFields']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']>['creativeFieldValues']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.userprofiles>['creativeFields']
            >['creativeFieldValues']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.userprofiles>['creativeFields']
          >['creativeFieldValues']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.userprofiles>['creativeFields']
          >['creativeFieldValues']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(params)
        .creativeFields(params2)
        .creativeFieldValues(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.userprofiles>['creativeFields']
          >['creativeFieldValues']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['creativeFields']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']>['creativeFieldValues']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.userprofiles>['creativeFields']
                >['creativeFieldValues']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.userprofiles>['creativeFields']
              >['creativeFieldValues']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.userprofiles>['creativeFields']
              >['creativeFieldValues']
            >['delete']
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
  const mutationDefaults =
    getDeleteUserprofilesProfileIdCreativeFieldsCreativeFieldIdCreativeFieldValuesIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdCreativeFieldsIdQueryKey(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['creativeFields']>[0],
) {
  return ['userprofiles', '/userprofiles/{profileId}/creativeFields/{id}', params, params2] as const
}

export function getUserprofilesProfileIdCreativeFieldsIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['creativeFields']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserprofilesProfileIdCreativeFieldsIdQueryKey>
  >({
    queryKey: getUserprofilesProfileIdCreativeFieldsIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .userprofiles(params)
        .creativeFields(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserprofilesProfileIdCreativeFieldsId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['creativeFields']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdCreativeFieldsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserprofilesProfileIdCreativeFieldsIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserprofilesProfileIdCreativeFieldsId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['creativeFields']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdCreativeFieldsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserprofilesProfileIdCreativeFieldsIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteUserprofilesProfileIdCreativeFieldsIdMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/creativeFields/{id}', 'DELETE'] as const
}

export function getDeleteUserprofilesProfileIdCreativeFieldsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['creativeFields']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUserprofilesProfileIdCreativeFieldsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(params)
        .creativeFields(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUserprofilesProfileIdCreativeFieldsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['creativeFields']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.userprofiles>['creativeFields']>['delete']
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
  const mutationDefaults = getDeleteUserprofilesProfileIdCreativeFieldsIdMutationOptions<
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

export function getUserprofilesProfileIdCreativeGroupsQueryKey(
  params: Parameters<typeof client.userprofiles>[0],
  options?: Parameters<ReturnType<typeof client.userprofiles>['creativeGroups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['userprofiles', '/userprofiles/{profileId}/creativeGroups', params, keyArgs] as const
}

export function getUserprofilesProfileIdCreativeGroupsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creativeGroups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creativeGroups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: Parameters<ReturnType<typeof client.userprofiles>['creativeGroups']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creativeGroups']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserprofilesProfileIdCreativeGroupsQueryKey>
  >({
    queryKey: getUserprofilesProfileIdCreativeGroupsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .userprofiles(params)
        .creativeGroups.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserprofilesProfileIdCreativeGroups<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creativeGroups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creativeGroups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creativeGroups']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdCreativeGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['creativeGroups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserprofilesProfileIdCreativeGroupsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserprofilesProfileIdCreativeGroups<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creativeGroups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creativeGroups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creativeGroups']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdCreativeGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['creativeGroups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserprofilesProfileIdCreativeGroupsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutUserprofilesProfileIdCreativeGroupsMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/creativeGroups', 'PUT'] as const
}

export function getPutUserprofilesProfileIdCreativeGroupsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creativeGroups']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.userprofiles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creativeGroups']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['creativeGroups']['put']>[0]
      options?: Parameters<ReturnType<typeof client.userprofiles>['creativeGroups']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUserprofilesProfileIdCreativeGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.userprofiles(params).creativeGroups.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUserprofilesProfileIdCreativeGroups<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creativeGroups']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creativeGroups']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.userprofiles>['creativeGroups']['put']>[0]
          options?: Parameters<ReturnType<typeof client.userprofiles>['creativeGroups']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutUserprofilesProfileIdCreativeGroupsMutationOptions<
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

export function getPostUserprofilesProfileIdCreativeGroupsMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/creativeGroups', 'POST'] as const
}

export function getPostUserprofilesProfileIdCreativeGroupsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creativeGroups']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.userprofiles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creativeGroups']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['creativeGroups']['post']>[0]
      options?: Parameters<ReturnType<typeof client.userprofiles>['creativeGroups']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserprofilesProfileIdCreativeGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.userprofiles(params).creativeGroups.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserprofilesProfileIdCreativeGroups<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creativeGroups']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creativeGroups']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.userprofiles>['creativeGroups']['post']>[0]
          options?: Parameters<ReturnType<typeof client.userprofiles>['creativeGroups']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUserprofilesProfileIdCreativeGroupsMutationOptions<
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

export function getPatchUserprofilesProfileIdCreativeGroupsMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/creativeGroups', 'PATCH'] as const
}

export function getPatchUserprofilesProfileIdCreativeGroupsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creativeGroups']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.userprofiles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creativeGroups']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['creativeGroups']['patch']>[0]
      options: Parameters<ReturnType<typeof client.userprofiles>['creativeGroups']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUserprofilesProfileIdCreativeGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.userprofiles(params).creativeGroups.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchUserprofilesProfileIdCreativeGroups<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creativeGroups']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creativeGroups']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.userprofiles>['creativeGroups']['patch']>[0]
          options: Parameters<ReturnType<typeof client.userprofiles>['creativeGroups']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchUserprofilesProfileIdCreativeGroupsMutationOptions<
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

export function getUserprofilesProfileIdCreativeGroupsIdQueryKey(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['creativeGroups']>[0],
) {
  return ['userprofiles', '/userprofiles/{profileId}/creativeGroups/{id}', params, params2] as const
}

export function getUserprofilesProfileIdCreativeGroupsIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['creativeGroups']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['creativeGroups']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['creativeGroups']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.userprofiles>['creativeGroups']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['creativeGroups']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserprofilesProfileIdCreativeGroupsIdQueryKey>
  >({
    queryKey: getUserprofilesProfileIdCreativeGroupsIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .userprofiles(params)
        .creativeGroups(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserprofilesProfileIdCreativeGroupsId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['creativeGroups']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['creativeGroups']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['creativeGroups']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['creativeGroups']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdCreativeGroupsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['creativeGroups']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserprofilesProfileIdCreativeGroupsIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserprofilesProfileIdCreativeGroupsId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['creativeGroups']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['creativeGroups']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['creativeGroups']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['creativeGroups']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdCreativeGroupsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['creativeGroups']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserprofilesProfileIdCreativeGroupsIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdCreativesQueryKey(
  params: Parameters<typeof client.userprofiles>[0],
  options?: Parameters<ReturnType<typeof client.userprofiles>['creatives']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['userprofiles', '/userprofiles/{profileId}/creatives', params, keyArgs] as const
}

export function getUserprofilesProfileIdCreativesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creatives']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creatives']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: Parameters<ReturnType<typeof client.userprofiles>['creatives']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creatives']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserprofilesProfileIdCreativesQueryKey>
  >({
    queryKey: getUserprofilesProfileIdCreativesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .userprofiles(params)
        .creatives.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserprofilesProfileIdCreatives<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creatives']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creatives']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creatives']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdCreativesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['creatives']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserprofilesProfileIdCreativesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserprofilesProfileIdCreatives<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creatives']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creatives']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creatives']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdCreativesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['creatives']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserprofilesProfileIdCreativesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutUserprofilesProfileIdCreativesMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/creatives', 'PUT'] as const
}

export function getPutUserprofilesProfileIdCreativesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creatives']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.userprofiles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creatives']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['creatives']['put']>[0]
      options?: Parameters<ReturnType<typeof client.userprofiles>['creatives']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUserprofilesProfileIdCreativesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.userprofiles(params).creatives.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUserprofilesProfileIdCreatives<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creatives']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creatives']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.userprofiles>['creatives']['put']>[0]
          options?: Parameters<ReturnType<typeof client.userprofiles>['creatives']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutUserprofilesProfileIdCreativesMutationOptions<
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

export function getPostUserprofilesProfileIdCreativesMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/creatives', 'POST'] as const
}

export function getPostUserprofilesProfileIdCreativesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creatives']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.userprofiles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creatives']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['creatives']['post']>[0]
      options?: Parameters<ReturnType<typeof client.userprofiles>['creatives']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserprofilesProfileIdCreativesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.userprofiles(params).creatives.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserprofilesProfileIdCreatives<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creatives']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creatives']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.userprofiles>['creatives']['post']>[0]
          options?: Parameters<ReturnType<typeof client.userprofiles>['creatives']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUserprofilesProfileIdCreativesMutationOptions<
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

export function getPatchUserprofilesProfileIdCreativesMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/creatives', 'PATCH'] as const
}

export function getPatchUserprofilesProfileIdCreativesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creatives']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.userprofiles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creatives']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['creatives']['patch']>[0]
      options: Parameters<ReturnType<typeof client.userprofiles>['creatives']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUserprofilesProfileIdCreativesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.userprofiles(params).creatives.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchUserprofilesProfileIdCreatives<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creatives']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['creatives']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.userprofiles>['creatives']['patch']>[0]
          options: Parameters<ReturnType<typeof client.userprofiles>['creatives']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchUserprofilesProfileIdCreativesMutationOptions<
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

export function getUserprofilesProfileIdCreativesIdQueryKey(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['creatives']>[0],
) {
  return ['userprofiles', '/userprofiles/{profileId}/creatives/{id}', params, params2] as const
}

export function getUserprofilesProfileIdCreativesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['creatives']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['creatives']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['creatives']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['creatives']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['creatives']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserprofilesProfileIdCreativesIdQueryKey>
  >({
    queryKey: getUserprofilesProfileIdCreativesIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .userprofiles(params)
        .creatives(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserprofilesProfileIdCreativesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['creatives']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['creatives']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['creatives']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['creatives']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdCreativesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['creatives']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserprofilesProfileIdCreativesIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserprofilesProfileIdCreativesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['creatives']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['creatives']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['creatives']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['creatives']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdCreativesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['creatives']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserprofilesProfileIdCreativesIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostUserprofilesProfileIdCustomEventsBatchinsertMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/customEvents/batchinsert', 'POST'] as const
}

export function getPostUserprofilesProfileIdCustomEventsBatchinsertMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['customEvents']['batchinsert']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.userprofiles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.userprofiles>['customEvents']['batchinsert']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.userprofiles>['customEvents']['batchinsert']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.userprofiles>['customEvents']['batchinsert']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserprofilesProfileIdCustomEventsBatchinsertMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(params)
        .customEvents.batchinsert.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserprofilesProfileIdCustomEventsBatchinsert<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['customEvents']['batchinsert']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.userprofiles>['customEvents']['batchinsert']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.userprofiles>['customEvents']['batchinsert']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.userprofiles>['customEvents']['batchinsert']['post']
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
  const mutationDefaults = getPostUserprofilesProfileIdCustomEventsBatchinsertMutationOptions<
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

export function getPostUserprofilesProfileIdDimensionvaluesQueryMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/dimensionvalues/query', 'POST'] as const
}

export function getPostUserprofilesProfileIdDimensionvaluesQueryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['dimensionvalues']['query']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.userprofiles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.userprofiles>['dimensionvalues']['query']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.userprofiles>['dimensionvalues']['query']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.userprofiles>['dimensionvalues']['query']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserprofilesProfileIdDimensionvaluesQueryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(params)
        .dimensionvalues.query.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserprofilesProfileIdDimensionvaluesQuery<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['dimensionvalues']['query']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.userprofiles>['dimensionvalues']['query']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.userprofiles>['dimensionvalues']['query']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.userprofiles>['dimensionvalues']['query']['post']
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
  const mutationDefaults = getPostUserprofilesProfileIdDimensionvaluesQueryMutationOptions<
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

export function getUserprofilesProfileIdDirectorySitesQueryKey(
  params: Parameters<typeof client.userprofiles>[0],
  options?: Parameters<ReturnType<typeof client.userprofiles>['directorySites']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['userprofiles', '/userprofiles/{profileId}/directorySites', params, keyArgs] as const
}

export function getUserprofilesProfileIdDirectorySitesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['directorySites']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['directorySites']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: Parameters<ReturnType<typeof client.userprofiles>['directorySites']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['directorySites']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserprofilesProfileIdDirectorySitesQueryKey>
  >({
    queryKey: getUserprofilesProfileIdDirectorySitesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .userprofiles(params)
        .directorySites.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserprofilesProfileIdDirectorySites<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['directorySites']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['directorySites']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['directorySites']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdDirectorySitesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['directorySites']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserprofilesProfileIdDirectorySitesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserprofilesProfileIdDirectorySites<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['directorySites']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['directorySites']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['directorySites']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdDirectorySitesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['directorySites']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserprofilesProfileIdDirectorySitesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostUserprofilesProfileIdDirectorySitesMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/directorySites', 'POST'] as const
}

export function getPostUserprofilesProfileIdDirectorySitesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['directorySites']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.userprofiles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['directorySites']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['directorySites']['post']>[0]
      options?: Parameters<ReturnType<typeof client.userprofiles>['directorySites']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserprofilesProfileIdDirectorySitesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.userprofiles(params).directorySites.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserprofilesProfileIdDirectorySites<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['directorySites']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['directorySites']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.userprofiles>['directorySites']['post']>[0]
          options?: Parameters<ReturnType<typeof client.userprofiles>['directorySites']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUserprofilesProfileIdDirectorySitesMutationOptions<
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

export function getUserprofilesProfileIdDirectorySitesIdQueryKey(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['directorySites']>[0],
) {
  return ['userprofiles', '/userprofiles/{profileId}/directorySites/{id}', params, params2] as const
}

export function getUserprofilesProfileIdDirectorySitesIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['directorySites']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['directorySites']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['directorySites']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.userprofiles>['directorySites']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['directorySites']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserprofilesProfileIdDirectorySitesIdQueryKey>
  >({
    queryKey: getUserprofilesProfileIdDirectorySitesIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .userprofiles(params)
        .directorySites(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserprofilesProfileIdDirectorySitesId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['directorySites']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['directorySites']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['directorySites']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['directorySites']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdDirectorySitesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['directorySites']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserprofilesProfileIdDirectorySitesIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserprofilesProfileIdDirectorySitesId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['directorySites']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['directorySites']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['directorySites']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['directorySites']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdDirectorySitesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['directorySites']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserprofilesProfileIdDirectorySitesIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdDynamicTargetingKeysQueryKey(
  params: Parameters<typeof client.userprofiles>[0],
  options?: Parameters<ReturnType<typeof client.userprofiles>['dynamicTargetingKeys']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'userprofiles',
    '/userprofiles/{profileId}/dynamicTargetingKeys',
    params,
    keyArgs,
  ] as const
}

export function getUserprofilesProfileIdDynamicTargetingKeysQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['dynamicTargetingKeys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['dynamicTargetingKeys']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: Parameters<ReturnType<typeof client.userprofiles>['dynamicTargetingKeys']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['dynamicTargetingKeys']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserprofilesProfileIdDynamicTargetingKeysQueryKey>
  >({
    queryKey: getUserprofilesProfileIdDynamicTargetingKeysQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .userprofiles(params)
        .dynamicTargetingKeys.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserprofilesProfileIdDynamicTargetingKeys<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['dynamicTargetingKeys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['dynamicTargetingKeys']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.userprofiles>['dynamicTargetingKeys']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdDynamicTargetingKeysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['dynamicTargetingKeys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserprofilesProfileIdDynamicTargetingKeysQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserprofilesProfileIdDynamicTargetingKeys<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['dynamicTargetingKeys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['dynamicTargetingKeys']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.userprofiles>['dynamicTargetingKeys']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdDynamicTargetingKeysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['dynamicTargetingKeys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserprofilesProfileIdDynamicTargetingKeysQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostUserprofilesProfileIdDynamicTargetingKeysMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/dynamicTargetingKeys', 'POST'] as const
}

export function getPostUserprofilesProfileIdDynamicTargetingKeysMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['dynamicTargetingKeys']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.userprofiles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['dynamicTargetingKeys']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['dynamicTargetingKeys']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.userprofiles>['dynamicTargetingKeys']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserprofilesProfileIdDynamicTargetingKeysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(params)
        .dynamicTargetingKeys.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserprofilesProfileIdDynamicTargetingKeys<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['dynamicTargetingKeys']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.userprofiles>['dynamicTargetingKeys']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.userprofiles>['dynamicTargetingKeys']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.userprofiles>['dynamicTargetingKeys']['post']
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
  const mutationDefaults = getPostUserprofilesProfileIdDynamicTargetingKeysMutationOptions<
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

export function getDeleteUserprofilesProfileIdDynamicTargetingKeysObjectIdMutationKey() {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/dynamicTargetingKeys/{objectId}',
    'DELETE',
  ] as const
}

export function getDeleteUserprofilesProfileIdDynamicTargetingKeysObjectIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['dynamicTargetingKeys']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['dynamicTargetingKeys']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.userprofiles>['dynamicTargetingKeys']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.userprofiles>['dynamicTargetingKeys']>['delete']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.userprofiles>['dynamicTargetingKeys']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUserprofilesProfileIdDynamicTargetingKeysObjectIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(params)
        .dynamicTargetingKeys(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUserprofilesProfileIdDynamicTargetingKeysObjectId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['dynamicTargetingKeys']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['dynamicTargetingKeys']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.userprofiles>['dynamicTargetingKeys']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.userprofiles>['dynamicTargetingKeys']>['delete']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client.userprofiles>['dynamicTargetingKeys']>['delete']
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
  const mutationDefaults =
    getDeleteUserprofilesProfileIdDynamicTargetingKeysObjectIdMutationOptions<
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

export function getUserprofilesProfileIdEventTagsQueryKey(
  params: Parameters<typeof client.userprofiles>[0],
  options?: Parameters<ReturnType<typeof client.userprofiles>['eventTags']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['userprofiles', '/userprofiles/{profileId}/eventTags', params, keyArgs] as const
}

export function getUserprofilesProfileIdEventTagsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['eventTags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['eventTags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: Parameters<ReturnType<typeof client.userprofiles>['eventTags']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['eventTags']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserprofilesProfileIdEventTagsQueryKey>
  >({
    queryKey: getUserprofilesProfileIdEventTagsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .userprofiles(params)
        .eventTags.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserprofilesProfileIdEventTags<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['eventTags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['eventTags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['eventTags']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdEventTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['eventTags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserprofilesProfileIdEventTagsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserprofilesProfileIdEventTags<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['eventTags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['eventTags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['eventTags']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdEventTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['eventTags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserprofilesProfileIdEventTagsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutUserprofilesProfileIdEventTagsMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/eventTags', 'PUT'] as const
}

export function getPutUserprofilesProfileIdEventTagsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['eventTags']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.userprofiles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['eventTags']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['eventTags']['put']>[0]
      options?: Parameters<ReturnType<typeof client.userprofiles>['eventTags']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUserprofilesProfileIdEventTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.userprofiles(params).eventTags.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUserprofilesProfileIdEventTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['eventTags']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['eventTags']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.userprofiles>['eventTags']['put']>[0]
          options?: Parameters<ReturnType<typeof client.userprofiles>['eventTags']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutUserprofilesProfileIdEventTagsMutationOptions<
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

export function getPostUserprofilesProfileIdEventTagsMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/eventTags', 'POST'] as const
}

export function getPostUserprofilesProfileIdEventTagsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['eventTags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.userprofiles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['eventTags']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['eventTags']['post']>[0]
      options?: Parameters<ReturnType<typeof client.userprofiles>['eventTags']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserprofilesProfileIdEventTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.userprofiles(params).eventTags.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserprofilesProfileIdEventTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['eventTags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['eventTags']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.userprofiles>['eventTags']['post']>[0]
          options?: Parameters<ReturnType<typeof client.userprofiles>['eventTags']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUserprofilesProfileIdEventTagsMutationOptions<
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

export function getPatchUserprofilesProfileIdEventTagsMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/eventTags', 'PATCH'] as const
}

export function getPatchUserprofilesProfileIdEventTagsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['eventTags']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.userprofiles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['eventTags']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['eventTags']['patch']>[0]
      options: Parameters<ReturnType<typeof client.userprofiles>['eventTags']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUserprofilesProfileIdEventTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.userprofiles(params).eventTags.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchUserprofilesProfileIdEventTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['eventTags']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['eventTags']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.userprofiles>['eventTags']['patch']>[0]
          options: Parameters<ReturnType<typeof client.userprofiles>['eventTags']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchUserprofilesProfileIdEventTagsMutationOptions<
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

export function getUserprofilesProfileIdEventTagsIdQueryKey(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['eventTags']>[0],
) {
  return ['userprofiles', '/userprofiles/{profileId}/eventTags/{id}', params, params2] as const
}

export function getUserprofilesProfileIdEventTagsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['eventTags']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['eventTags']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['eventTags']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['eventTags']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['eventTags']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserprofilesProfileIdEventTagsIdQueryKey>
  >({
    queryKey: getUserprofilesProfileIdEventTagsIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .userprofiles(params)
        .eventTags(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserprofilesProfileIdEventTagsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['eventTags']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['eventTags']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['eventTags']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['eventTags']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdEventTagsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['eventTags']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserprofilesProfileIdEventTagsIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserprofilesProfileIdEventTagsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['eventTags']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['eventTags']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['eventTags']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['eventTags']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdEventTagsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['eventTags']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserprofilesProfileIdEventTagsIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteUserprofilesProfileIdEventTagsIdMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/eventTags/{id}', 'DELETE'] as const
}

export function getDeleteUserprofilesProfileIdEventTagsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['eventTags']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['eventTags']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['eventTags']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.userprofiles>['eventTags']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.userprofiles>['eventTags']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUserprofilesProfileIdEventTagsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(params)
        .eventTags(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUserprofilesProfileIdEventTagsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['eventTags']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['eventTags']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['eventTags']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.userprofiles>['eventTags']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.userprofiles>['eventTags']>['delete']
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
  const mutationDefaults = getDeleteUserprofilesProfileIdEventTagsIdMutationOptions<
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

export function getUserprofilesProfileIdFilesQueryKey(
  params: Parameters<typeof client.userprofiles>[0],
  options?: Parameters<ReturnType<typeof client.userprofiles>['files']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['userprofiles', '/userprofiles/{profileId}/files', params, keyArgs] as const
}

export function getUserprofilesProfileIdFilesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['files']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['files']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: Parameters<ReturnType<typeof client.userprofiles>['files']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['files']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserprofilesProfileIdFilesQueryKey>
  >({
    queryKey: getUserprofilesProfileIdFilesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .userprofiles(params)
        .files.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserprofilesProfileIdFiles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['files']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['files']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['files']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdFilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['files']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserprofilesProfileIdFilesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserprofilesProfileIdFiles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['files']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['files']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['files']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdFilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['files']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserprofilesProfileIdFilesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdFloodlightActivitiesQueryKey(
  params: Parameters<typeof client.userprofiles>[0],
  options?: Parameters<ReturnType<typeof client.userprofiles>['floodlightActivities']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'userprofiles',
    '/userprofiles/{profileId}/floodlightActivities',
    params,
    keyArgs,
  ] as const
}

export function getUserprofilesProfileIdFloodlightActivitiesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivities']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivities']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: Parameters<ReturnType<typeof client.userprofiles>['floodlightActivities']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivities']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserprofilesProfileIdFloodlightActivitiesQueryKey>
  >({
    queryKey: getUserprofilesProfileIdFloodlightActivitiesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .userprofiles(params)
        .floodlightActivities.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserprofilesProfileIdFloodlightActivities<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivities']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivities']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivities']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdFloodlightActivitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['floodlightActivities']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserprofilesProfileIdFloodlightActivitiesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserprofilesProfileIdFloodlightActivities<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivities']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivities']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivities']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdFloodlightActivitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['floodlightActivities']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserprofilesProfileIdFloodlightActivitiesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutUserprofilesProfileIdFloodlightActivitiesMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/floodlightActivities', 'PUT'] as const
}

export function getPutUserprofilesProfileIdFloodlightActivitiesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivities']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.userprofiles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivities']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['floodlightActivities']['put']>[0]
      options?: Parameters<ReturnType<typeof client.userprofiles>['floodlightActivities']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUserprofilesProfileIdFloodlightActivitiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(params)
        .floodlightActivities.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUserprofilesProfileIdFloodlightActivities<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivities']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivities']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.userprofiles>['floodlightActivities']['put']>[0]
          options?: Parameters<
            ReturnType<typeof client.userprofiles>['floodlightActivities']['put']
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
  const mutationDefaults = getPutUserprofilesProfileIdFloodlightActivitiesMutationOptions<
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

export function getPostUserprofilesProfileIdFloodlightActivitiesMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/floodlightActivities', 'POST'] as const
}

export function getPostUserprofilesProfileIdFloodlightActivitiesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivities']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.userprofiles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivities']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['floodlightActivities']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.userprofiles>['floodlightActivities']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserprofilesProfileIdFloodlightActivitiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(params)
        .floodlightActivities.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserprofilesProfileIdFloodlightActivities<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivities']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivities']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.userprofiles>['floodlightActivities']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.userprofiles>['floodlightActivities']['post']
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
  const mutationDefaults = getPostUserprofilesProfileIdFloodlightActivitiesMutationOptions<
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

export function getPatchUserprofilesProfileIdFloodlightActivitiesMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/floodlightActivities', 'PATCH'] as const
}

export function getPatchUserprofilesProfileIdFloodlightActivitiesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivities']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.userprofiles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivities']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['floodlightActivities']['patch']>[0]
      options: Parameters<
        ReturnType<typeof client.userprofiles>['floodlightActivities']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUserprofilesProfileIdFloodlightActivitiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(params)
        .floodlightActivities.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchUserprofilesProfileIdFloodlightActivities<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivities']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivities']['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.userprofiles>['floodlightActivities']['patch']
          >[0]
          options: Parameters<
            ReturnType<typeof client.userprofiles>['floodlightActivities']['patch']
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
  const mutationDefaults = getPatchUserprofilesProfileIdFloodlightActivitiesMutationOptions<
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

export function getPostUserprofilesProfileIdFloodlightActivitiesGeneratetagMutationKey() {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/floodlightActivities/generatetag',
    'POST',
  ] as const
}

export function getPostUserprofilesProfileIdFloodlightActivitiesGeneratetagMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.userprofiles>['floodlightActivities']['generatetag']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.userprofiles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.userprofiles>['floodlightActivities']['generatetag']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.userprofiles>['floodlightActivities']['generatetag']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.userprofiles>['floodlightActivities']['generatetag']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserprofilesProfileIdFloodlightActivitiesGeneratetagMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(params)
        .floodlightActivities.generatetag.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserprofilesProfileIdFloodlightActivitiesGeneratetag<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.userprofiles>['floodlightActivities']['generatetag']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.userprofiles>['floodlightActivities']['generatetag']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.userprofiles>['floodlightActivities']['generatetag']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.userprofiles>['floodlightActivities']['generatetag']['post']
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
  const mutationDefaults =
    getPostUserprofilesProfileIdFloodlightActivitiesGeneratetagMutationOptions<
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

export function getUserprofilesProfileIdFloodlightActivitiesIdQueryKey(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['floodlightActivities']>[0],
) {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/floodlightActivities/{id}',
    params,
    params2,
  ] as const
}

export function getUserprofilesProfileIdFloodlightActivitiesIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivities']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivities']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['floodlightActivities']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivities']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivities']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserprofilesProfileIdFloodlightActivitiesIdQueryKey>
  >({
    queryKey: getUserprofilesProfileIdFloodlightActivitiesIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .userprofiles(params)
        .floodlightActivities(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserprofilesProfileIdFloodlightActivitiesId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivities']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivities']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['floodlightActivities']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivities']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdFloodlightActivitiesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivities']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserprofilesProfileIdFloodlightActivitiesIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserprofilesProfileIdFloodlightActivitiesId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivities']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivities']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['floodlightActivities']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivities']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdFloodlightActivitiesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivities']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserprofilesProfileIdFloodlightActivitiesIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteUserprofilesProfileIdFloodlightActivitiesIdMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/floodlightActivities/{id}', 'DELETE'] as const
}

export function getDeleteUserprofilesProfileIdFloodlightActivitiesIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivities']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['floodlightActivities']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivities']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivities']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivities']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUserprofilesProfileIdFloodlightActivitiesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(params)
        .floodlightActivities(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUserprofilesProfileIdFloodlightActivitiesId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivities']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['floodlightActivities']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivities']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivities']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivities']>['delete']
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
  const mutationDefaults = getDeleteUserprofilesProfileIdFloodlightActivitiesIdMutationOptions<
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

export function getUserprofilesProfileIdFloodlightActivityGroupsQueryKey(
  params: Parameters<typeof client.userprofiles>[0],
  options?: Parameters<
    ReturnType<typeof client.userprofiles>['floodlightActivityGroups']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'userprofiles',
    '/userprofiles/{profileId}/floodlightActivityGroups',
    params,
    keyArgs,
  ] as const
}

export function getUserprofilesProfileIdFloodlightActivityGroupsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivityGroups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivityGroups']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: Parameters<
    ReturnType<typeof client.userprofiles>['floodlightActivityGroups']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivityGroups']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserprofilesProfileIdFloodlightActivityGroupsQueryKey>
  >({
    queryKey: getUserprofilesProfileIdFloodlightActivityGroupsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .userprofiles(params)
        .floodlightActivityGroups.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserprofilesProfileIdFloodlightActivityGroups<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivityGroups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivityGroups']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivityGroups']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdFloodlightActivityGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.userprofiles>['floodlightActivityGroups']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserprofilesProfileIdFloodlightActivityGroupsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserprofilesProfileIdFloodlightActivityGroups<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivityGroups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivityGroups']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivityGroups']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdFloodlightActivityGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.userprofiles>['floodlightActivityGroups']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserprofilesProfileIdFloodlightActivityGroupsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutUserprofilesProfileIdFloodlightActivityGroupsMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/floodlightActivityGroups', 'PUT'] as const
}

export function getPutUserprofilesProfileIdFloodlightActivityGroupsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivityGroups']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.userprofiles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivityGroups']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['floodlightActivityGroups']['put']>[0]
      options?: Parameters<
        ReturnType<typeof client.userprofiles>['floodlightActivityGroups']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUserprofilesProfileIdFloodlightActivityGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(params)
        .floodlightActivityGroups.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUserprofilesProfileIdFloodlightActivityGroups<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivityGroups']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivityGroups']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.userprofiles>['floodlightActivityGroups']['put']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.userprofiles>['floodlightActivityGroups']['put']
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
  const mutationDefaults = getPutUserprofilesProfileIdFloodlightActivityGroupsMutationOptions<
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

export function getPostUserprofilesProfileIdFloodlightActivityGroupsMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/floodlightActivityGroups', 'POST'] as const
}

export function getPostUserprofilesProfileIdFloodlightActivityGroupsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivityGroups']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.userprofiles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivityGroups']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.userprofiles>['floodlightActivityGroups']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.userprofiles>['floodlightActivityGroups']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserprofilesProfileIdFloodlightActivityGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(params)
        .floodlightActivityGroups.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserprofilesProfileIdFloodlightActivityGroups<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivityGroups']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivityGroups']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.userprofiles>['floodlightActivityGroups']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.userprofiles>['floodlightActivityGroups']['post']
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
  const mutationDefaults = getPostUserprofilesProfileIdFloodlightActivityGroupsMutationOptions<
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

export function getPatchUserprofilesProfileIdFloodlightActivityGroupsMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/floodlightActivityGroups', 'PATCH'] as const
}

export function getPatchUserprofilesProfileIdFloodlightActivityGroupsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivityGroups']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.userprofiles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivityGroups']['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.userprofiles>['floodlightActivityGroups']['patch']
      >[0]
      options: Parameters<
        ReturnType<typeof client.userprofiles>['floodlightActivityGroups']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUserprofilesProfileIdFloodlightActivityGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(params)
        .floodlightActivityGroups.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchUserprofilesProfileIdFloodlightActivityGroups<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivityGroups']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivityGroups']['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.userprofiles>['floodlightActivityGroups']['patch']
          >[0]
          options: Parameters<
            ReturnType<typeof client.userprofiles>['floodlightActivityGroups']['patch']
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
  const mutationDefaults = getPatchUserprofilesProfileIdFloodlightActivityGroupsMutationOptions<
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

export function getUserprofilesProfileIdFloodlightActivityGroupsIdQueryKey(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['floodlightActivityGroups']>[0],
) {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/floodlightActivityGroups/{id}',
    params,
    params2,
  ] as const
}

export function getUserprofilesProfileIdFloodlightActivityGroupsIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivityGroups']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivityGroups']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['floodlightActivityGroups']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivityGroups']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivityGroups']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserprofilesProfileIdFloodlightActivityGroupsIdQueryKey>
  >({
    queryKey: getUserprofilesProfileIdFloodlightActivityGroupsIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .userprofiles(params)
        .floodlightActivityGroups(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserprofilesProfileIdFloodlightActivityGroupsId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivityGroups']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivityGroups']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['floodlightActivityGroups']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivityGroups']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdFloodlightActivityGroupsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivityGroups']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserprofilesProfileIdFloodlightActivityGroupsIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserprofilesProfileIdFloodlightActivityGroupsId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivityGroups']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivityGroups']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['floodlightActivityGroups']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivityGroups']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdFloodlightActivityGroupsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['floodlightActivityGroups']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserprofilesProfileIdFloodlightActivityGroupsIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdFloodlightConfigurationsQueryKey(
  params: Parameters<typeof client.userprofiles>[0],
  options?: Parameters<
    ReturnType<typeof client.userprofiles>['floodlightConfigurations']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'userprofiles',
    '/userprofiles/{profileId}/floodlightConfigurations',
    params,
    keyArgs,
  ] as const
}

export function getUserprofilesProfileIdFloodlightConfigurationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['floodlightConfigurations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['floodlightConfigurations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: Parameters<
    ReturnType<typeof client.userprofiles>['floodlightConfigurations']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.userprofiles>['floodlightConfigurations']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserprofilesProfileIdFloodlightConfigurationsQueryKey>
  >({
    queryKey: getUserprofilesProfileIdFloodlightConfigurationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .userprofiles(params)
        .floodlightConfigurations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserprofilesProfileIdFloodlightConfigurations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['floodlightConfigurations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['floodlightConfigurations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.userprofiles>['floodlightConfigurations']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdFloodlightConfigurationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.userprofiles>['floodlightConfigurations']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserprofilesProfileIdFloodlightConfigurationsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserprofilesProfileIdFloodlightConfigurations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['floodlightConfigurations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['floodlightConfigurations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.userprofiles>['floodlightConfigurations']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdFloodlightConfigurationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.userprofiles>['floodlightConfigurations']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserprofilesProfileIdFloodlightConfigurationsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutUserprofilesProfileIdFloodlightConfigurationsMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/floodlightConfigurations', 'PUT'] as const
}

export function getPutUserprofilesProfileIdFloodlightConfigurationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['floodlightConfigurations']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.userprofiles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.userprofiles>['floodlightConfigurations']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['floodlightConfigurations']['put']>[0]
      options?: Parameters<
        ReturnType<typeof client.userprofiles>['floodlightConfigurations']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUserprofilesProfileIdFloodlightConfigurationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(params)
        .floodlightConfigurations.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUserprofilesProfileIdFloodlightConfigurations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['floodlightConfigurations']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.userprofiles>['floodlightConfigurations']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.userprofiles>['floodlightConfigurations']['put']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.userprofiles>['floodlightConfigurations']['put']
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
  const mutationDefaults = getPutUserprofilesProfileIdFloodlightConfigurationsMutationOptions<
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

export function getPatchUserprofilesProfileIdFloodlightConfigurationsMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/floodlightConfigurations', 'PATCH'] as const
}

export function getPatchUserprofilesProfileIdFloodlightConfigurationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['floodlightConfigurations']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.userprofiles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.userprofiles>['floodlightConfigurations']['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.userprofiles>['floodlightConfigurations']['patch']
      >[0]
      options: Parameters<
        ReturnType<typeof client.userprofiles>['floodlightConfigurations']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUserprofilesProfileIdFloodlightConfigurationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(params)
        .floodlightConfigurations.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchUserprofilesProfileIdFloodlightConfigurations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['floodlightConfigurations']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.userprofiles>['floodlightConfigurations']['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.userprofiles>['floodlightConfigurations']['patch']
          >[0]
          options: Parameters<
            ReturnType<typeof client.userprofiles>['floodlightConfigurations']['patch']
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
  const mutationDefaults = getPatchUserprofilesProfileIdFloodlightConfigurationsMutationOptions<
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

export function getUserprofilesProfileIdFloodlightConfigurationsIdQueryKey(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['floodlightConfigurations']>[0],
) {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/floodlightConfigurations/{id}',
    params,
    params2,
  ] as const
}

export function getUserprofilesProfileIdFloodlightConfigurationsIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['floodlightConfigurations']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['floodlightConfigurations']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['floodlightConfigurations']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.userprofiles>['floodlightConfigurations']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.userprofiles>['floodlightConfigurations']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserprofilesProfileIdFloodlightConfigurationsIdQueryKey>
  >({
    queryKey: getUserprofilesProfileIdFloodlightConfigurationsIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .userprofiles(params)
        .floodlightConfigurations(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserprofilesProfileIdFloodlightConfigurationsId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['floodlightConfigurations']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['floodlightConfigurations']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['floodlightConfigurations']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.userprofiles>['floodlightConfigurations']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdFloodlightConfigurationsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['floodlightConfigurations']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserprofilesProfileIdFloodlightConfigurationsIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserprofilesProfileIdFloodlightConfigurationsId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['floodlightConfigurations']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['floodlightConfigurations']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['floodlightConfigurations']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.userprofiles>['floodlightConfigurations']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdFloodlightConfigurationsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['floodlightConfigurations']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserprofilesProfileIdFloodlightConfigurationsIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdLanguagesQueryKey(
  params: Parameters<typeof client.userprofiles>[0],
) {
  return ['userprofiles', '/userprofiles/{profileId}/languages', params] as const
}

export function getUserprofilesProfileIdLanguagesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['languages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['languages']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: Parameters<ReturnType<typeof client.userprofiles>['languages']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['languages']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserprofilesProfileIdLanguagesQueryKey>
  >({
    queryKey: getUserprofilesProfileIdLanguagesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .userprofiles(params)
        .languages.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserprofilesProfileIdLanguages<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['languages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['languages']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['languages']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdLanguagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['languages']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserprofilesProfileIdLanguagesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserprofilesProfileIdLanguages<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['languages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['languages']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['languages']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdLanguagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['languages']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserprofilesProfileIdLanguagesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdMetrosQueryKey(
  params: Parameters<typeof client.userprofiles>[0],
) {
  return ['userprofiles', '/userprofiles/{profileId}/metros', params] as const
}

export function getUserprofilesProfileIdMetrosQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['metros']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['metros']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: Parameters<ReturnType<typeof client.userprofiles>['metros']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['metros']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserprofilesProfileIdMetrosQueryKey>
  >({
    queryKey: getUserprofilesProfileIdMetrosQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .userprofiles(params)
        .metros.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserprofilesProfileIdMetros<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['metros']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['metros']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['metros']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdMetrosQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['metros']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserprofilesProfileIdMetrosQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserprofilesProfileIdMetros<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['metros']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['metros']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['metros']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdMetrosQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['metros']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserprofilesProfileIdMetrosQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdMobileAppsQueryKey(
  params: Parameters<typeof client.userprofiles>[0],
  options?: Parameters<ReturnType<typeof client.userprofiles>['mobileApps']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['userprofiles', '/userprofiles/{profileId}/mobileApps', params, keyArgs] as const
}

export function getUserprofilesProfileIdMobileAppsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['mobileApps']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['mobileApps']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: Parameters<ReturnType<typeof client.userprofiles>['mobileApps']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['mobileApps']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserprofilesProfileIdMobileAppsQueryKey>
  >({
    queryKey: getUserprofilesProfileIdMobileAppsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .userprofiles(params)
        .mobileApps.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserprofilesProfileIdMobileApps<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['mobileApps']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['mobileApps']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['mobileApps']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdMobileAppsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['mobileApps']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserprofilesProfileIdMobileAppsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserprofilesProfileIdMobileApps<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['mobileApps']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['mobileApps']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['mobileApps']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdMobileAppsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['mobileApps']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserprofilesProfileIdMobileAppsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdMobileAppsIdQueryKey(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['mobileApps']>[0],
) {
  return ['userprofiles', '/userprofiles/{profileId}/mobileApps/{id}', params, params2] as const
}

export function getUserprofilesProfileIdMobileAppsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['mobileApps']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['mobileApps']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['mobileApps']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['mobileApps']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['mobileApps']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserprofilesProfileIdMobileAppsIdQueryKey>
  >({
    queryKey: getUserprofilesProfileIdMobileAppsIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .userprofiles(params)
        .mobileApps(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserprofilesProfileIdMobileAppsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['mobileApps']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['mobileApps']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['mobileApps']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['mobileApps']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdMobileAppsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['mobileApps']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserprofilesProfileIdMobileAppsIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserprofilesProfileIdMobileAppsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['mobileApps']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['mobileApps']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['mobileApps']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['mobileApps']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdMobileAppsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['mobileApps']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserprofilesProfileIdMobileAppsIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdMobileCarriersQueryKey(
  params: Parameters<typeof client.userprofiles>[0],
) {
  return ['userprofiles', '/userprofiles/{profileId}/mobileCarriers', params] as const
}

export function getUserprofilesProfileIdMobileCarriersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['mobileCarriers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['mobileCarriers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: Parameters<ReturnType<typeof client.userprofiles>['mobileCarriers']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['mobileCarriers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserprofilesProfileIdMobileCarriersQueryKey>
  >({
    queryKey: getUserprofilesProfileIdMobileCarriersQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .userprofiles(params)
        .mobileCarriers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserprofilesProfileIdMobileCarriers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['mobileCarriers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['mobileCarriers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['mobileCarriers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdMobileCarriersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['mobileCarriers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserprofilesProfileIdMobileCarriersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserprofilesProfileIdMobileCarriers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['mobileCarriers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['mobileCarriers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['mobileCarriers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdMobileCarriersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['mobileCarriers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserprofilesProfileIdMobileCarriersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdMobileCarriersIdQueryKey(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['mobileCarriers']>[0],
) {
  return ['userprofiles', '/userprofiles/{profileId}/mobileCarriers/{id}', params, params2] as const
}

export function getUserprofilesProfileIdMobileCarriersIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['mobileCarriers']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['mobileCarriers']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['mobileCarriers']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.userprofiles>['mobileCarriers']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['mobileCarriers']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserprofilesProfileIdMobileCarriersIdQueryKey>
  >({
    queryKey: getUserprofilesProfileIdMobileCarriersIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .userprofiles(params)
        .mobileCarriers(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserprofilesProfileIdMobileCarriersId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['mobileCarriers']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['mobileCarriers']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['mobileCarriers']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['mobileCarriers']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdMobileCarriersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['mobileCarriers']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserprofilesProfileIdMobileCarriersIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserprofilesProfileIdMobileCarriersId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['mobileCarriers']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['mobileCarriers']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['mobileCarriers']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['mobileCarriers']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdMobileCarriersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['mobileCarriers']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserprofilesProfileIdMobileCarriersIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdOperatingSystemVersionsQueryKey(
  params: Parameters<typeof client.userprofiles>[0],
) {
  return ['userprofiles', '/userprofiles/{profileId}/operatingSystemVersions', params] as const
}

export function getUserprofilesProfileIdOperatingSystemVersionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['operatingSystemVersions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['operatingSystemVersions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: Parameters<ReturnType<typeof client.userprofiles>['operatingSystemVersions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['operatingSystemVersions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserprofilesProfileIdOperatingSystemVersionsQueryKey>
  >({
    queryKey: getUserprofilesProfileIdOperatingSystemVersionsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .userprofiles(params)
        .operatingSystemVersions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserprofilesProfileIdOperatingSystemVersions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['operatingSystemVersions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['operatingSystemVersions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.userprofiles>['operatingSystemVersions']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdOperatingSystemVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.userprofiles>['operatingSystemVersions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserprofilesProfileIdOperatingSystemVersionsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserprofilesProfileIdOperatingSystemVersions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['operatingSystemVersions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['operatingSystemVersions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.userprofiles>['operatingSystemVersions']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdOperatingSystemVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.userprofiles>['operatingSystemVersions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserprofilesProfileIdOperatingSystemVersionsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdOperatingSystemVersionsIdQueryKey(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['operatingSystemVersions']>[0],
) {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/operatingSystemVersions/{id}',
    params,
    params2,
  ] as const
}

export function getUserprofilesProfileIdOperatingSystemVersionsIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['operatingSystemVersions']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['operatingSystemVersions']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['operatingSystemVersions']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.userprofiles>['operatingSystemVersions']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.userprofiles>['operatingSystemVersions']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserprofilesProfileIdOperatingSystemVersionsIdQueryKey>
  >({
    queryKey: getUserprofilesProfileIdOperatingSystemVersionsIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .userprofiles(params)
        .operatingSystemVersions(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserprofilesProfileIdOperatingSystemVersionsId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['operatingSystemVersions']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['operatingSystemVersions']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['operatingSystemVersions']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.userprofiles>['operatingSystemVersions']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdOperatingSystemVersionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['operatingSystemVersions']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserprofilesProfileIdOperatingSystemVersionsIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserprofilesProfileIdOperatingSystemVersionsId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['operatingSystemVersions']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['operatingSystemVersions']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['operatingSystemVersions']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.userprofiles>['operatingSystemVersions']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdOperatingSystemVersionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['operatingSystemVersions']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserprofilesProfileIdOperatingSystemVersionsIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdOperatingSystemsQueryKey(
  params: Parameters<typeof client.userprofiles>[0],
) {
  return ['userprofiles', '/userprofiles/{profileId}/operatingSystems', params] as const
}

export function getUserprofilesProfileIdOperatingSystemsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['operatingSystems']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['operatingSystems']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: Parameters<ReturnType<typeof client.userprofiles>['operatingSystems']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['operatingSystems']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserprofilesProfileIdOperatingSystemsQueryKey>
  >({
    queryKey: getUserprofilesProfileIdOperatingSystemsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .userprofiles(params)
        .operatingSystems.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserprofilesProfileIdOperatingSystems<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['operatingSystems']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['operatingSystems']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['operatingSystems']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdOperatingSystemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['operatingSystems']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserprofilesProfileIdOperatingSystemsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserprofilesProfileIdOperatingSystems<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['operatingSystems']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['operatingSystems']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['operatingSystems']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdOperatingSystemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['operatingSystems']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserprofilesProfileIdOperatingSystemsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdOperatingSystemsDartIdQueryKey(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['operatingSystems']>[0],
) {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/operatingSystems/{dartId}',
    params,
    params2,
  ] as const
}

export function getUserprofilesProfileIdOperatingSystemsDartIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['operatingSystems']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['operatingSystems']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['operatingSystems']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.userprofiles>['operatingSystems']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['operatingSystems']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserprofilesProfileIdOperatingSystemsDartIdQueryKey>
  >({
    queryKey: getUserprofilesProfileIdOperatingSystemsDartIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .userprofiles(params)
        .operatingSystems(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserprofilesProfileIdOperatingSystemsDartId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['operatingSystems']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['operatingSystems']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['operatingSystems']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.userprofiles>['operatingSystems']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdOperatingSystemsDartIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['operatingSystems']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserprofilesProfileIdOperatingSystemsDartIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserprofilesProfileIdOperatingSystemsDartId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['operatingSystems']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['operatingSystems']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['operatingSystems']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.userprofiles>['operatingSystems']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdOperatingSystemsDartIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['operatingSystems']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserprofilesProfileIdOperatingSystemsDartIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdPlacementGroupsQueryKey(
  params: Parameters<typeof client.userprofiles>[0],
  options?: Parameters<ReturnType<typeof client.userprofiles>['placementGroups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['userprofiles', '/userprofiles/{profileId}/placementGroups', params, keyArgs] as const
}

export function getUserprofilesProfileIdPlacementGroupsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placementGroups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placementGroups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: Parameters<ReturnType<typeof client.userprofiles>['placementGroups']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placementGroups']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserprofilesProfileIdPlacementGroupsQueryKey>
  >({
    queryKey: getUserprofilesProfileIdPlacementGroupsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .userprofiles(params)
        .placementGroups.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserprofilesProfileIdPlacementGroups<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placementGroups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placementGroups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placementGroups']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdPlacementGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['placementGroups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserprofilesProfileIdPlacementGroupsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserprofilesProfileIdPlacementGroups<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placementGroups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placementGroups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placementGroups']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdPlacementGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['placementGroups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserprofilesProfileIdPlacementGroupsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutUserprofilesProfileIdPlacementGroupsMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/placementGroups', 'PUT'] as const
}

export function getPutUserprofilesProfileIdPlacementGroupsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placementGroups']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.userprofiles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placementGroups']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['placementGroups']['put']>[0]
      options?: Parameters<ReturnType<typeof client.userprofiles>['placementGroups']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUserprofilesProfileIdPlacementGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.userprofiles(params).placementGroups.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUserprofilesProfileIdPlacementGroups<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placementGroups']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placementGroups']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.userprofiles>['placementGroups']['put']>[0]
          options?: Parameters<ReturnType<typeof client.userprofiles>['placementGroups']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutUserprofilesProfileIdPlacementGroupsMutationOptions<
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

export function getPostUserprofilesProfileIdPlacementGroupsMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/placementGroups', 'POST'] as const
}

export function getPostUserprofilesProfileIdPlacementGroupsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placementGroups']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.userprofiles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placementGroups']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['placementGroups']['post']>[0]
      options?: Parameters<ReturnType<typeof client.userprofiles>['placementGroups']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserprofilesProfileIdPlacementGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.userprofiles(params).placementGroups.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserprofilesProfileIdPlacementGroups<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placementGroups']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placementGroups']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.userprofiles>['placementGroups']['post']>[0]
          options?: Parameters<ReturnType<typeof client.userprofiles>['placementGroups']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUserprofilesProfileIdPlacementGroupsMutationOptions<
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

export function getPatchUserprofilesProfileIdPlacementGroupsMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/placementGroups', 'PATCH'] as const
}

export function getPatchUserprofilesProfileIdPlacementGroupsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['placementGroups']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.userprofiles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placementGroups']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['placementGroups']['patch']>[0]
      options: Parameters<ReturnType<typeof client.userprofiles>['placementGroups']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUserprofilesProfileIdPlacementGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.userprofiles(params).placementGroups.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchUserprofilesProfileIdPlacementGroups<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['placementGroups']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placementGroups']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.userprofiles>['placementGroups']['patch']>[0]
          options: Parameters<ReturnType<typeof client.userprofiles>['placementGroups']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchUserprofilesProfileIdPlacementGroupsMutationOptions<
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

export function getUserprofilesProfileIdPlacementGroupsIdQueryKey(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['placementGroups']>[0],
) {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/placementGroups/{id}',
    params,
    params2,
  ] as const
}

export function getUserprofilesProfileIdPlacementGroupsIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['placementGroups']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['placementGroups']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['placementGroups']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.userprofiles>['placementGroups']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['placementGroups']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserprofilesProfileIdPlacementGroupsIdQueryKey>
  >({
    queryKey: getUserprofilesProfileIdPlacementGroupsIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .userprofiles(params)
        .placementGroups(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserprofilesProfileIdPlacementGroupsId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['placementGroups']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['placementGroups']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['placementGroups']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['placementGroups']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdPlacementGroupsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['placementGroups']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserprofilesProfileIdPlacementGroupsIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserprofilesProfileIdPlacementGroupsId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['placementGroups']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['placementGroups']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['placementGroups']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['placementGroups']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdPlacementGroupsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['placementGroups']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserprofilesProfileIdPlacementGroupsIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdPlacementStrategiesQueryKey(
  params: Parameters<typeof client.userprofiles>[0],
  options?: Parameters<ReturnType<typeof client.userprofiles>['placementStrategies']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['userprofiles', '/userprofiles/{profileId}/placementStrategies', params, keyArgs] as const
}

export function getUserprofilesProfileIdPlacementStrategiesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placementStrategies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['placementStrategies']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: Parameters<ReturnType<typeof client.userprofiles>['placementStrategies']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placementStrategies']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserprofilesProfileIdPlacementStrategiesQueryKey>
  >({
    queryKey: getUserprofilesProfileIdPlacementStrategiesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .userprofiles(params)
        .placementStrategies.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserprofilesProfileIdPlacementStrategies<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placementStrategies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['placementStrategies']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placementStrategies']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdPlacementStrategiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['placementStrategies']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserprofilesProfileIdPlacementStrategiesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserprofilesProfileIdPlacementStrategies<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placementStrategies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['placementStrategies']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placementStrategies']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdPlacementStrategiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['placementStrategies']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserprofilesProfileIdPlacementStrategiesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutUserprofilesProfileIdPlacementStrategiesMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/placementStrategies', 'PUT'] as const
}

export function getPutUserprofilesProfileIdPlacementStrategiesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['placementStrategies']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.userprofiles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placementStrategies']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['placementStrategies']['put']>[0]
      options?: Parameters<ReturnType<typeof client.userprofiles>['placementStrategies']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUserprofilesProfileIdPlacementStrategiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(params)
        .placementStrategies.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUserprofilesProfileIdPlacementStrategies<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['placementStrategies']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placementStrategies']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.userprofiles>['placementStrategies']['put']>[0]
          options?: Parameters<
            ReturnType<typeof client.userprofiles>['placementStrategies']['put']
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
  const mutationDefaults = getPutUserprofilesProfileIdPlacementStrategiesMutationOptions<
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

export function getPostUserprofilesProfileIdPlacementStrategiesMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/placementStrategies', 'POST'] as const
}

export function getPostUserprofilesProfileIdPlacementStrategiesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['placementStrategies']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.userprofiles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placementStrategies']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['placementStrategies']['post']>[0]
      options?: Parameters<ReturnType<typeof client.userprofiles>['placementStrategies']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserprofilesProfileIdPlacementStrategiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(params)
        .placementStrategies.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserprofilesProfileIdPlacementStrategies<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['placementStrategies']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.userprofiles>['placementStrategies']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.userprofiles>['placementStrategies']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.userprofiles>['placementStrategies']['post']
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
  const mutationDefaults = getPostUserprofilesProfileIdPlacementStrategiesMutationOptions<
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

export function getPatchUserprofilesProfileIdPlacementStrategiesMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/placementStrategies', 'PATCH'] as const
}

export function getPatchUserprofilesProfileIdPlacementStrategiesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['placementStrategies']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.userprofiles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placementStrategies']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['placementStrategies']['patch']>[0]
      options: Parameters<ReturnType<typeof client.userprofiles>['placementStrategies']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUserprofilesProfileIdPlacementStrategiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(params)
        .placementStrategies.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchUserprofilesProfileIdPlacementStrategies<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['placementStrategies']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.userprofiles>['placementStrategies']['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.userprofiles>['placementStrategies']['patch']
          >[0]
          options: Parameters<
            ReturnType<typeof client.userprofiles>['placementStrategies']['patch']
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
  const mutationDefaults = getPatchUserprofilesProfileIdPlacementStrategiesMutationOptions<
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

export function getUserprofilesProfileIdPlacementStrategiesIdQueryKey(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['placementStrategies']>[0],
) {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/placementStrategies/{id}',
    params,
    params2,
  ] as const
}

export function getUserprofilesProfileIdPlacementStrategiesIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['placementStrategies']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['placementStrategies']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['placementStrategies']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.userprofiles>['placementStrategies']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['placementStrategies']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserprofilesProfileIdPlacementStrategiesIdQueryKey>
  >({
    queryKey: getUserprofilesProfileIdPlacementStrategiesIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .userprofiles(params)
        .placementStrategies(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserprofilesProfileIdPlacementStrategiesId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['placementStrategies']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['placementStrategies']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['placementStrategies']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.userprofiles>['placementStrategies']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdPlacementStrategiesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['placementStrategies']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserprofilesProfileIdPlacementStrategiesIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserprofilesProfileIdPlacementStrategiesId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['placementStrategies']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['placementStrategies']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['placementStrategies']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.userprofiles>['placementStrategies']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdPlacementStrategiesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['placementStrategies']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserprofilesProfileIdPlacementStrategiesIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteUserprofilesProfileIdPlacementStrategiesIdMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/placementStrategies/{id}', 'DELETE'] as const
}

export function getDeleteUserprofilesProfileIdPlacementStrategiesIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['placementStrategies']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['placementStrategies']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.userprofiles>['placementStrategies']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.userprofiles>['placementStrategies']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.userprofiles>['placementStrategies']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUserprofilesProfileIdPlacementStrategiesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(params)
        .placementStrategies(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUserprofilesProfileIdPlacementStrategiesId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['placementStrategies']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['placementStrategies']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.userprofiles>['placementStrategies']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.userprofiles>['placementStrategies']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.userprofiles>['placementStrategies']>['delete']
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
  const mutationDefaults = getDeleteUserprofilesProfileIdPlacementStrategiesIdMutationOptions<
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

export function getUserprofilesProfileIdPlacementsQueryKey(
  params: Parameters<typeof client.userprofiles>[0],
  options?: Parameters<ReturnType<typeof client.userprofiles>['placements']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['userprofiles', '/userprofiles/{profileId}/placements', params, keyArgs] as const
}

export function getUserprofilesProfileIdPlacementsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placements']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placements']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: Parameters<ReturnType<typeof client.userprofiles>['placements']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placements']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserprofilesProfileIdPlacementsQueryKey>
  >({
    queryKey: getUserprofilesProfileIdPlacementsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .userprofiles(params)
        .placements.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserprofilesProfileIdPlacements<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placements']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placements']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placements']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdPlacementsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['placements']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserprofilesProfileIdPlacementsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserprofilesProfileIdPlacements<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placements']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placements']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placements']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdPlacementsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['placements']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserprofilesProfileIdPlacementsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutUserprofilesProfileIdPlacementsMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/placements', 'PUT'] as const
}

export function getPutUserprofilesProfileIdPlacementsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placements']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.userprofiles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placements']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['placements']['put']>[0]
      options?: Parameters<ReturnType<typeof client.userprofiles>['placements']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUserprofilesProfileIdPlacementsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.userprofiles(params).placements.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUserprofilesProfileIdPlacements<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placements']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placements']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.userprofiles>['placements']['put']>[0]
          options?: Parameters<ReturnType<typeof client.userprofiles>['placements']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutUserprofilesProfileIdPlacementsMutationOptions<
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

export function getPostUserprofilesProfileIdPlacementsMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/placements', 'POST'] as const
}

export function getPostUserprofilesProfileIdPlacementsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placements']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.userprofiles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placements']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['placements']['post']>[0]
      options?: Parameters<ReturnType<typeof client.userprofiles>['placements']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserprofilesProfileIdPlacementsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.userprofiles(params).placements.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserprofilesProfileIdPlacements<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placements']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placements']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.userprofiles>['placements']['post']>[0]
          options?: Parameters<ReturnType<typeof client.userprofiles>['placements']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUserprofilesProfileIdPlacementsMutationOptions<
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

export function getPatchUserprofilesProfileIdPlacementsMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/placements', 'PATCH'] as const
}

export function getPatchUserprofilesProfileIdPlacementsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placements']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.userprofiles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placements']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['placements']['patch']>[0]
      options: Parameters<ReturnType<typeof client.userprofiles>['placements']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUserprofilesProfileIdPlacementsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.userprofiles(params).placements.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchUserprofilesProfileIdPlacements<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placements']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['placements']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.userprofiles>['placements']['patch']>[0]
          options: Parameters<ReturnType<typeof client.userprofiles>['placements']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchUserprofilesProfileIdPlacementsMutationOptions<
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

export function getPostUserprofilesProfileIdPlacementsGeneratetagsMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/placements/generatetags', 'POST'] as const
}

export function getPostUserprofilesProfileIdPlacementsGeneratetagsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['placements']['generatetags']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.userprofiles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.userprofiles>['placements']['generatetags']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.userprofiles>['placements']['generatetags']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.userprofiles>['placements']['generatetags']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserprofilesProfileIdPlacementsGeneratetagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(params)
        .placements.generatetags.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserprofilesProfileIdPlacementsGeneratetags<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['placements']['generatetags']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.userprofiles>['placements']['generatetags']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.userprofiles>['placements']['generatetags']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.userprofiles>['placements']['generatetags']['post']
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
  const mutationDefaults = getPostUserprofilesProfileIdPlacementsGeneratetagsMutationOptions<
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

export function getUserprofilesProfileIdPlacementsIdQueryKey(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['placements']>[0],
) {
  return ['userprofiles', '/userprofiles/{profileId}/placements/{id}', params, params2] as const
}

export function getUserprofilesProfileIdPlacementsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['placements']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['placements']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['placements']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['placements']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['placements']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserprofilesProfileIdPlacementsIdQueryKey>
  >({
    queryKey: getUserprofilesProfileIdPlacementsIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .userprofiles(params)
        .placements(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserprofilesProfileIdPlacementsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['placements']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['placements']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['placements']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['placements']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdPlacementsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['placements']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserprofilesProfileIdPlacementsIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserprofilesProfileIdPlacementsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['placements']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['placements']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['placements']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['placements']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdPlacementsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['placements']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserprofilesProfileIdPlacementsIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdPlatformTypesQueryKey(
  params: Parameters<typeof client.userprofiles>[0],
) {
  return ['userprofiles', '/userprofiles/{profileId}/platformTypes', params] as const
}

export function getUserprofilesProfileIdPlatformTypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['platformTypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['platformTypes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: Parameters<ReturnType<typeof client.userprofiles>['platformTypes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['platformTypes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserprofilesProfileIdPlatformTypesQueryKey>
  >({
    queryKey: getUserprofilesProfileIdPlatformTypesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .userprofiles(params)
        .platformTypes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserprofilesProfileIdPlatformTypes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['platformTypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['platformTypes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['platformTypes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdPlatformTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['platformTypes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserprofilesProfileIdPlatformTypesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserprofilesProfileIdPlatformTypes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['platformTypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['platformTypes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['platformTypes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdPlatformTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['platformTypes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserprofilesProfileIdPlatformTypesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdPlatformTypesIdQueryKey(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['platformTypes']>[0],
) {
  return ['userprofiles', '/userprofiles/{profileId}/platformTypes/{id}', params, params2] as const
}

export function getUserprofilesProfileIdPlatformTypesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['platformTypes']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['platformTypes']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['platformTypes']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.userprofiles>['platformTypes']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['platformTypes']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserprofilesProfileIdPlatformTypesIdQueryKey>
  >({
    queryKey: getUserprofilesProfileIdPlatformTypesIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .userprofiles(params)
        .platformTypes(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserprofilesProfileIdPlatformTypesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['platformTypes']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['platformTypes']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['platformTypes']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['platformTypes']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdPlatformTypesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['platformTypes']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserprofilesProfileIdPlatformTypesIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserprofilesProfileIdPlatformTypesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['platformTypes']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['platformTypes']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['platformTypes']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['platformTypes']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdPlatformTypesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['platformTypes']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserprofilesProfileIdPlatformTypesIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdPostalCodesQueryKey(
  params: Parameters<typeof client.userprofiles>[0],
) {
  return ['userprofiles', '/userprofiles/{profileId}/postalCodes', params] as const
}

export function getUserprofilesProfileIdPostalCodesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['postalCodes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['postalCodes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: Parameters<ReturnType<typeof client.userprofiles>['postalCodes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['postalCodes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserprofilesProfileIdPostalCodesQueryKey>
  >({
    queryKey: getUserprofilesProfileIdPostalCodesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .userprofiles(params)
        .postalCodes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserprofilesProfileIdPostalCodes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['postalCodes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['postalCodes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['postalCodes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdPostalCodesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['postalCodes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserprofilesProfileIdPostalCodesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserprofilesProfileIdPostalCodes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['postalCodes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['postalCodes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['postalCodes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdPostalCodesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['postalCodes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserprofilesProfileIdPostalCodesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdPostalCodesCodeQueryKey(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['postalCodes']>[0],
) {
  return ['userprofiles', '/userprofiles/{profileId}/postalCodes/{code}', params, params2] as const
}

export function getUserprofilesProfileIdPostalCodesCodeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['postalCodes']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['postalCodes']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['postalCodes']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['postalCodes']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['postalCodes']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserprofilesProfileIdPostalCodesCodeQueryKey>
  >({
    queryKey: getUserprofilesProfileIdPostalCodesCodeQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .userprofiles(params)
        .postalCodes(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserprofilesProfileIdPostalCodesCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['postalCodes']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['postalCodes']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['postalCodes']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['postalCodes']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdPostalCodesCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['postalCodes']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserprofilesProfileIdPostalCodesCodeQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserprofilesProfileIdPostalCodesCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['postalCodes']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['postalCodes']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['postalCodes']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['postalCodes']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdPostalCodesCodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['postalCodes']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserprofilesProfileIdPostalCodesCodeQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdProjectsQueryKey(
  params: Parameters<typeof client.userprofiles>[0],
  options?: Parameters<ReturnType<typeof client.userprofiles>['projects']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['userprofiles', '/userprofiles/{profileId}/projects', params, keyArgs] as const
}

export function getUserprofilesProfileIdProjectsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['projects']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['projects']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: Parameters<ReturnType<typeof client.userprofiles>['projects']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['projects']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserprofilesProfileIdProjectsQueryKey>
  >({
    queryKey: getUserprofilesProfileIdProjectsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .userprofiles(params)
        .projects.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserprofilesProfileIdProjects<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['projects']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['projects']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['projects']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdProjectsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['projects']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserprofilesProfileIdProjectsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserprofilesProfileIdProjects<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['projects']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['projects']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['projects']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdProjectsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['projects']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserprofilesProfileIdProjectsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdProjectsIdQueryKey(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['projects']>[0],
) {
  return ['userprofiles', '/userprofiles/{profileId}/projects/{id}', params, params2] as const
}

export function getUserprofilesProfileIdProjectsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['projects']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['projects']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['projects']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['projects']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['projects']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserprofilesProfileIdProjectsIdQueryKey>
  >({
    queryKey: getUserprofilesProfileIdProjectsIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .userprofiles(params)
        .projects(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserprofilesProfileIdProjectsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['projects']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['projects']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['projects']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['projects']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdProjectsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['projects']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserprofilesProfileIdProjectsIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserprofilesProfileIdProjectsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['projects']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['projects']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['projects']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['projects']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdProjectsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['projects']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserprofilesProfileIdProjectsIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdProjectsProjectIdInventoryItemsQueryKey(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['projects']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.userprofiles>['projects']>['inventoryItems']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'userprofiles',
    '/userprofiles/{profileId}/projects/{projectId}/inventoryItems',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getUserprofilesProfileIdProjectsProjectIdInventoryItemsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['projects']>['inventoryItems']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['projects']>['inventoryItems']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['projects']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.userprofiles>['projects']>['inventoryItems']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.userprofiles>['projects']>['inventoryItems']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserprofilesProfileIdProjectsProjectIdInventoryItemsQueryKey>
  >({
    queryKey: getUserprofilesProfileIdProjectsProjectIdInventoryItemsQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .userprofiles(params)
        .projects(params2)
        .inventoryItems.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserprofilesProfileIdProjectsProjectIdInventoryItems<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['projects']>['inventoryItems']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['projects']>['inventoryItems']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['projects']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.userprofiles>['projects']
              >['inventoryItems']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdProjectsProjectIdInventoryItemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['projects']>['inventoryItems']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserprofilesProfileIdProjectsProjectIdInventoryItemsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserprofilesProfileIdProjectsProjectIdInventoryItems<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['projects']>['inventoryItems']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['projects']>['inventoryItems']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['projects']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.userprofiles>['projects']
              >['inventoryItems']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdProjectsProjectIdInventoryItemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['projects']>['inventoryItems']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserprofilesProfileIdProjectsProjectIdInventoryItemsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdProjectsProjectIdInventoryItemsIdQueryKey(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.userprofiles>['projects']>['inventoryItems']
  >[0],
) {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/projects/{projectId}/inventoryItems/{id}',
    params,
    params2,
    params3,
  ] as const
}

export function getUserprofilesProfileIdProjectsProjectIdInventoryItemsIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.userprofiles>['projects']>['inventoryItems']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.userprofiles>['projects']>['inventoryItems']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.userprofiles>['projects']>['inventoryItems']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.userprofiles>['projects']>['inventoryItems']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.userprofiles>['projects']>['inventoryItems']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserprofilesProfileIdProjectsProjectIdInventoryItemsIdQueryKey>
  >({
    queryKey: getUserprofilesProfileIdProjectsProjectIdInventoryItemsIdQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .userprofiles(params)
        .projects(params2)
        .inventoryItems(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserprofilesProfileIdProjectsProjectIdInventoryItemsId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.userprofiles>['projects']>['inventoryItems']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.userprofiles>['projects']>['inventoryItems']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.userprofiles>['projects']>['inventoryItems']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.userprofiles>['projects']>['inventoryItems']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdProjectsProjectIdInventoryItemsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['projects']>['inventoryItems']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserprofilesProfileIdProjectsProjectIdInventoryItemsIdQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserprofilesProfileIdProjectsProjectIdInventoryItemsId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.userprofiles>['projects']>['inventoryItems']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.userprofiles>['projects']>['inventoryItems']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.userprofiles>['projects']>['inventoryItems']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.userprofiles>['projects']>['inventoryItems']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdProjectsProjectIdInventoryItemsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['projects']>['inventoryItems']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserprofilesProfileIdProjectsProjectIdInventoryItemsIdQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdProjectsProjectIdOrderDocumentsQueryKey(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['projects']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orderDocuments']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'userprofiles',
    '/userprofiles/{profileId}/projects/{projectId}/orderDocuments',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getUserprofilesProfileIdProjectsProjectIdOrderDocumentsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orderDocuments']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orderDocuments']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['projects']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orderDocuments']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orderDocuments']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserprofilesProfileIdProjectsProjectIdOrderDocumentsQueryKey>
  >({
    queryKey: getUserprofilesProfileIdProjectsProjectIdOrderDocumentsQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .userprofiles(params)
        .projects(params2)
        .orderDocuments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserprofilesProfileIdProjectsProjectIdOrderDocuments<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orderDocuments']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orderDocuments']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['projects']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.userprofiles>['projects']
              >['orderDocuments']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdProjectsProjectIdOrderDocumentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orderDocuments']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserprofilesProfileIdProjectsProjectIdOrderDocumentsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserprofilesProfileIdProjectsProjectIdOrderDocuments<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orderDocuments']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orderDocuments']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['projects']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.userprofiles>['projects']
              >['orderDocuments']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdProjectsProjectIdOrderDocumentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orderDocuments']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserprofilesProfileIdProjectsProjectIdOrderDocumentsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdProjectsProjectIdOrderDocumentsIdQueryKey(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orderDocuments']
  >[0],
) {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/projects/{projectId}/orderDocuments/{id}',
    params,
    params2,
    params3,
  ] as const
}

export function getUserprofilesProfileIdProjectsProjectIdOrderDocumentsIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orderDocuments']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orderDocuments']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orderDocuments']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orderDocuments']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orderDocuments']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserprofilesProfileIdProjectsProjectIdOrderDocumentsIdQueryKey>
  >({
    queryKey: getUserprofilesProfileIdProjectsProjectIdOrderDocumentsIdQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .userprofiles(params)
        .projects(params2)
        .orderDocuments(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserprofilesProfileIdProjectsProjectIdOrderDocumentsId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orderDocuments']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orderDocuments']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orderDocuments']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orderDocuments']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdProjectsProjectIdOrderDocumentsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orderDocuments']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserprofilesProfileIdProjectsProjectIdOrderDocumentsIdQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserprofilesProfileIdProjectsProjectIdOrderDocumentsId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orderDocuments']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orderDocuments']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orderDocuments']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orderDocuments']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdProjectsProjectIdOrderDocumentsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orderDocuments']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserprofilesProfileIdProjectsProjectIdOrderDocumentsIdQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdProjectsProjectIdOrdersQueryKey(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['projects']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orders']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'userprofiles',
    '/userprofiles/{profileId}/projects/{projectId}/orders',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getUserprofilesProfileIdProjectsProjectIdOrdersQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orders']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orders']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['projects']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orders']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orders']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserprofilesProfileIdProjectsProjectIdOrdersQueryKey>
  >({
    queryKey: getUserprofilesProfileIdProjectsProjectIdOrdersQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .userprofiles(params)
        .projects(params2)
        .orders.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserprofilesProfileIdProjectsProjectIdOrders<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orders']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orders']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['projects']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orders']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdProjectsProjectIdOrdersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orders']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserprofilesProfileIdProjectsProjectIdOrdersQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserprofilesProfileIdProjectsProjectIdOrders<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orders']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orders']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['projects']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orders']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdProjectsProjectIdOrdersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orders']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserprofilesProfileIdProjectsProjectIdOrdersQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdProjectsProjectIdOrdersIdQueryKey(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['projects']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orders']>[0],
) {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/projects/{projectId}/orders/{id}',
    params,
    params2,
    params3,
  ] as const
}

export function getUserprofilesProfileIdProjectsProjectIdOrdersIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orders']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orders']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['projects']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orders']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orders']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orders']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserprofilesProfileIdProjectsProjectIdOrdersIdQueryKey>
  >({
    queryKey: getUserprofilesProfileIdProjectsProjectIdOrdersIdQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .userprofiles(params)
        .projects(params2)
        .orders(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserprofilesProfileIdProjectsProjectIdOrdersId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orders']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orders']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['projects']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orders']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orders']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdProjectsProjectIdOrdersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orders']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserprofilesProfileIdProjectsProjectIdOrdersIdQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserprofilesProfileIdProjectsProjectIdOrdersId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orders']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orders']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['projects']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orders']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orders']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdProjectsProjectIdOrdersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['projects']>['orders']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserprofilesProfileIdProjectsProjectIdOrdersIdQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdRegionsQueryKey(
  params: Parameters<typeof client.userprofiles>[0],
) {
  return ['userprofiles', '/userprofiles/{profileId}/regions', params] as const
}

export function getUserprofilesProfileIdRegionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['regions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['regions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: Parameters<ReturnType<typeof client.userprofiles>['regions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['regions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserprofilesProfileIdRegionsQueryKey>
  >({
    queryKey: getUserprofilesProfileIdRegionsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .userprofiles(params)
        .regions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserprofilesProfileIdRegions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['regions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['regions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['regions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdRegionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['regions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserprofilesProfileIdRegionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserprofilesProfileIdRegions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['regions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['regions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['regions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdRegionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['regions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserprofilesProfileIdRegionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutUserprofilesProfileIdRemarketingListSharesMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/remarketingListShares', 'PUT'] as const
}

export function getPutUserprofilesProfileIdRemarketingListSharesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['remarketingListShares']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.userprofiles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['remarketingListShares']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['remarketingListShares']['put']>[0]
      options?: Parameters<
        ReturnType<typeof client.userprofiles>['remarketingListShares']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUserprofilesProfileIdRemarketingListSharesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(params)
        .remarketingListShares.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUserprofilesProfileIdRemarketingListShares<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['remarketingListShares']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.userprofiles>['remarketingListShares']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.userprofiles>['remarketingListShares']['put']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.userprofiles>['remarketingListShares']['put']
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
  const mutationDefaults = getPutUserprofilesProfileIdRemarketingListSharesMutationOptions<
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

export function getPatchUserprofilesProfileIdRemarketingListSharesMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/remarketingListShares', 'PATCH'] as const
}

export function getPatchUserprofilesProfileIdRemarketingListSharesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['remarketingListShares']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.userprofiles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['remarketingListShares']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['remarketingListShares']['patch']>[0]
      options: Parameters<
        ReturnType<typeof client.userprofiles>['remarketingListShares']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUserprofilesProfileIdRemarketingListSharesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(params)
        .remarketingListShares.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchUserprofilesProfileIdRemarketingListShares<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['remarketingListShares']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.userprofiles>['remarketingListShares']['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.userprofiles>['remarketingListShares']['patch']
          >[0]
          options: Parameters<
            ReturnType<typeof client.userprofiles>['remarketingListShares']['patch']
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
  const mutationDefaults = getPatchUserprofilesProfileIdRemarketingListSharesMutationOptions<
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

export function getUserprofilesProfileIdRemarketingListSharesRemarketingListIdQueryKey(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['remarketingListShares']>[0],
) {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/remarketingListShares/{remarketingListId}',
    params,
    params2,
  ] as const
}

export function getUserprofilesProfileIdRemarketingListSharesRemarketingListIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['remarketingListShares']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['remarketingListShares']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['remarketingListShares']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.userprofiles>['remarketingListShares']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.userprofiles>['remarketingListShares']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserprofilesProfileIdRemarketingListSharesRemarketingListIdQueryKey>
  >({
    queryKey: getUserprofilesProfileIdRemarketingListSharesRemarketingListIdQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .userprofiles(params)
        .remarketingListShares(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserprofilesProfileIdRemarketingListSharesRemarketingListId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['remarketingListShares']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['remarketingListShares']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['remarketingListShares']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.userprofiles>['remarketingListShares']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdRemarketingListSharesRemarketingListIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['remarketingListShares']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserprofilesProfileIdRemarketingListSharesRemarketingListIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserprofilesProfileIdRemarketingListSharesRemarketingListId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['remarketingListShares']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['remarketingListShares']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['remarketingListShares']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.userprofiles>['remarketingListShares']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdRemarketingListSharesRemarketingListIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['remarketingListShares']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserprofilesProfileIdRemarketingListSharesRemarketingListIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdRemarketingListsQueryKey(
  params: Parameters<typeof client.userprofiles>[0],
  options: Parameters<ReturnType<typeof client.userprofiles>['remarketingLists']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['userprofiles', '/userprofiles/{profileId}/remarketingLists', params, keyArgs] as const
}

export function getUserprofilesProfileIdRemarketingListsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['remarketingLists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['remarketingLists']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options: Parameters<ReturnType<typeof client.userprofiles>['remarketingLists']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['remarketingLists']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserprofilesProfileIdRemarketingListsQueryKey>
  >({
    queryKey: getUserprofilesProfileIdRemarketingListsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .userprofiles(params)
        .remarketingLists.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserprofilesProfileIdRemarketingLists<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['remarketingLists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['remarketingLists']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['remarketingLists']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdRemarketingListsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.userprofiles>['remarketingLists']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getUserprofilesProfileIdRemarketingListsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserprofilesProfileIdRemarketingLists<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['remarketingLists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['remarketingLists']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['remarketingLists']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdRemarketingListsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.userprofiles>['remarketingLists']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getUserprofilesProfileIdRemarketingListsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutUserprofilesProfileIdRemarketingListsMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/remarketingLists', 'PUT'] as const
}

export function getPutUserprofilesProfileIdRemarketingListsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['remarketingLists']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.userprofiles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['remarketingLists']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['remarketingLists']['put']>[0]
      options?: Parameters<ReturnType<typeof client.userprofiles>['remarketingLists']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUserprofilesProfileIdRemarketingListsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.userprofiles(params).remarketingLists.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUserprofilesProfileIdRemarketingLists<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['remarketingLists']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['remarketingLists']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.userprofiles>['remarketingLists']['put']>[0]
          options?: Parameters<ReturnType<typeof client.userprofiles>['remarketingLists']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutUserprofilesProfileIdRemarketingListsMutationOptions<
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

export function getPostUserprofilesProfileIdRemarketingListsMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/remarketingLists', 'POST'] as const
}

export function getPostUserprofilesProfileIdRemarketingListsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['remarketingLists']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.userprofiles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['remarketingLists']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['remarketingLists']['post']>[0]
      options?: Parameters<ReturnType<typeof client.userprofiles>['remarketingLists']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserprofilesProfileIdRemarketingListsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.userprofiles(params).remarketingLists.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserprofilesProfileIdRemarketingLists<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['remarketingLists']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['remarketingLists']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.userprofiles>['remarketingLists']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.userprofiles>['remarketingLists']['post']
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
  const mutationDefaults = getPostUserprofilesProfileIdRemarketingListsMutationOptions<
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

export function getPatchUserprofilesProfileIdRemarketingListsMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/remarketingLists', 'PATCH'] as const
}

export function getPatchUserprofilesProfileIdRemarketingListsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['remarketingLists']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.userprofiles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['remarketingLists']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['remarketingLists']['patch']>[0]
      options: Parameters<ReturnType<typeof client.userprofiles>['remarketingLists']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUserprofilesProfileIdRemarketingListsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(params)
        .remarketingLists.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchUserprofilesProfileIdRemarketingLists<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['remarketingLists']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['remarketingLists']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.userprofiles>['remarketingLists']['patch']>[0]
          options: Parameters<
            ReturnType<typeof client.userprofiles>['remarketingLists']['patch']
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
  const mutationDefaults = getPatchUserprofilesProfileIdRemarketingListsMutationOptions<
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

export function getUserprofilesProfileIdRemarketingListsIdQueryKey(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['remarketingLists']>[0],
) {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/remarketingLists/{id}',
    params,
    params2,
  ] as const
}

export function getUserprofilesProfileIdRemarketingListsIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['remarketingLists']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['remarketingLists']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['remarketingLists']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.userprofiles>['remarketingLists']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['remarketingLists']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserprofilesProfileIdRemarketingListsIdQueryKey>
  >({
    queryKey: getUserprofilesProfileIdRemarketingListsIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .userprofiles(params)
        .remarketingLists(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserprofilesProfileIdRemarketingListsId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['remarketingLists']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['remarketingLists']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['remarketingLists']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.userprofiles>['remarketingLists']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdRemarketingListsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['remarketingLists']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserprofilesProfileIdRemarketingListsIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserprofilesProfileIdRemarketingListsId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['remarketingLists']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['remarketingLists']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['remarketingLists']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.userprofiles>['remarketingLists']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdRemarketingListsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['remarketingLists']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserprofilesProfileIdRemarketingListsIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdReportsQueryKey(
  params: Parameters<typeof client.userprofiles>[0],
  options?: Parameters<ReturnType<typeof client.userprofiles>['reports']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['userprofiles', '/userprofiles/{profileId}/reports', params, keyArgs] as const
}

export function getUserprofilesProfileIdReportsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['reports']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['reports']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: Parameters<ReturnType<typeof client.userprofiles>['reports']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['reports']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserprofilesProfileIdReportsQueryKey>
  >({
    queryKey: getUserprofilesProfileIdReportsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .userprofiles(params)
        .reports.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserprofilesProfileIdReports<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['reports']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['reports']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['reports']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdReportsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['reports']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserprofilesProfileIdReportsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserprofilesProfileIdReports<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['reports']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['reports']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['reports']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdReportsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['reports']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserprofilesProfileIdReportsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostUserprofilesProfileIdReportsMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/reports', 'POST'] as const
}

export function getPostUserprofilesProfileIdReportsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['reports']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.userprofiles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['reports']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['reports']['post']>[0]
      options?: Parameters<ReturnType<typeof client.userprofiles>['reports']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserprofilesProfileIdReportsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.userprofiles(params).reports.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserprofilesProfileIdReports<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['reports']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['reports']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.userprofiles>['reports']['post']>[0]
          options?: Parameters<ReturnType<typeof client.userprofiles>['reports']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUserprofilesProfileIdReportsMutationOptions<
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

export function getPostUserprofilesProfileIdReportsCompatiblefieldsQueryMutationKey() {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/reports/compatiblefields/query',
    'POST',
  ] as const
}

export function getPostUserprofilesProfileIdReportsCompatiblefieldsQueryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.userprofiles>['reports']['compatiblefields']['query']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.userprofiles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.userprofiles>['reports']['compatiblefields']['query']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.userprofiles>['reports']['compatiblefields']['query']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.userprofiles>['reports']['compatiblefields']['query']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserprofilesProfileIdReportsCompatiblefieldsQueryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(params)
        .reports.compatiblefields.query.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserprofilesProfileIdReportsCompatiblefieldsQuery<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.userprofiles>['reports']['compatiblefields']['query']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.userprofiles>['reports']['compatiblefields']['query']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.userprofiles>['reports']['compatiblefields']['query']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.userprofiles>['reports']['compatiblefields']['query']['post']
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
  const mutationDefaults = getPostUserprofilesProfileIdReportsCompatiblefieldsQueryMutationOptions<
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

export function getUserprofilesProfileIdReportsReportIdQueryKey(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['reports']>[0],
) {
  return ['userprofiles', '/userprofiles/{profileId}/reports/{reportId}', params, params2] as const
}

export function getUserprofilesProfileIdReportsReportIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['reports']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserprofilesProfileIdReportsReportIdQueryKey>
  >({
    queryKey: getUserprofilesProfileIdReportsReportIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .userprofiles(params)
        .reports(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserprofilesProfileIdReportsReportId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['reports']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdReportsReportIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserprofilesProfileIdReportsReportIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserprofilesProfileIdReportsReportId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['reports']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdReportsReportIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserprofilesProfileIdReportsReportIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutUserprofilesProfileIdReportsReportIdMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/reports/{reportId}', 'PUT'] as const
}

export function getPutUserprofilesProfileIdReportsReportIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['reports']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUserprofilesProfileIdReportsReportIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.userprofiles(params).reports(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUserprofilesProfileIdReportsReportId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['reports']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['put']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.userprofiles>['reports']>['put']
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
  const mutationDefaults = getPutUserprofilesProfileIdReportsReportIdMutationOptions<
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

export function getDeleteUserprofilesProfileIdReportsReportIdMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/reports/{reportId}', 'DELETE'] as const
}

export function getDeleteUserprofilesProfileIdReportsReportIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['reports']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.userprofiles>['reports']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUserprofilesProfileIdReportsReportIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(params)
        .reports(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUserprofilesProfileIdReportsReportId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['reports']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.userprofiles>['reports']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.userprofiles>['reports']>['delete']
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
  const mutationDefaults = getDeleteUserprofilesProfileIdReportsReportIdMutationOptions<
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

export function getPatchUserprofilesProfileIdReportsReportIdMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/reports/{reportId}', 'PATCH'] as const
}

export function getPatchUserprofilesProfileIdReportsReportIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['reports']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['patch']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.userprofiles>['reports']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUserprofilesProfileIdReportsReportIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(params)
        .reports(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchUserprofilesProfileIdReportsReportId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['reports']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.userprofiles>['reports']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.userprofiles>['reports']>['patch']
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
  const mutationDefaults = getPatchUserprofilesProfileIdReportsReportIdMutationOptions<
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

export function getUserprofilesProfileIdReportsReportIdFilesQueryKey(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['reports']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.userprofiles>['reports']>['files']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'userprofiles',
    '/userprofiles/{profileId}/reports/{reportId}/files',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getUserprofilesProfileIdReportsReportIdFilesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['files']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['files']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['reports']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.userprofiles>['reports']>['files']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['files']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserprofilesProfileIdReportsReportIdFilesQueryKey>
  >({
    queryKey: getUserprofilesProfileIdReportsReportIdFilesQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .userprofiles(params)
        .reports(params2)
        .files.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserprofilesProfileIdReportsReportIdFiles<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['files']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['files']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['reports']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.userprofiles>['reports']>['files']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdReportsReportIdFilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['reports']>['files']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserprofilesProfileIdReportsReportIdFilesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserprofilesProfileIdReportsReportIdFiles<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['files']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['files']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['reports']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.userprofiles>['reports']>['files']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdReportsReportIdFilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['reports']>['files']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserprofilesProfileIdReportsReportIdFilesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdReportsReportIdFilesFileIdQueryKey(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['reports']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['files']>[0],
) {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/reports/{reportId}/files/{fileId}',
    params,
    params2,
    params3,
  ] as const
}

export function getUserprofilesProfileIdReportsReportIdFilesFileIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['files']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['files']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['reports']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['files']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['files']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['files']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserprofilesProfileIdReportsReportIdFilesFileIdQueryKey>
  >({
    queryKey: getUserprofilesProfileIdReportsReportIdFilesFileIdQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .userprofiles(params)
        .reports(params2)
        .files(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserprofilesProfileIdReportsReportIdFilesFileId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['files']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['files']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['reports']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['files']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.userprofiles>['reports']>['files']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdReportsReportIdFilesFileIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['files']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserprofilesProfileIdReportsReportIdFilesFileIdQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserprofilesProfileIdReportsReportIdFilesFileId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['files']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['files']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['reports']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['files']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.userprofiles>['reports']>['files']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdReportsReportIdFilesFileIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['files']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserprofilesProfileIdReportsReportIdFilesFileIdQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostUserprofilesProfileIdReportsReportIdRunMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/reports/{reportId}/run', 'POST'] as const
}

export function getPostUserprofilesProfileIdReportsReportIdRunMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['run']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['reports']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['run']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.userprofiles>['reports']>['run']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.userprofiles>['reports']>['run']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserprofilesProfileIdReportsReportIdRunMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(params)
        .reports(params2)
        .run.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserprofilesProfileIdReportsReportIdRun<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['run']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['reports']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['reports']>['run']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.userprofiles>['reports']>['run']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.userprofiles>['reports']>['run']['post']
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
  const mutationDefaults = getPostUserprofilesProfileIdReportsReportIdRunMutationOptions<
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

export function getUserprofilesProfileIdSitesQueryKey(
  params: Parameters<typeof client.userprofiles>[0],
  options?: Parameters<ReturnType<typeof client.userprofiles>['sites']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['userprofiles', '/userprofiles/{profileId}/sites', params, keyArgs] as const
}

export function getUserprofilesProfileIdSitesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['sites']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['sites']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: Parameters<ReturnType<typeof client.userprofiles>['sites']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['sites']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserprofilesProfileIdSitesQueryKey>
  >({
    queryKey: getUserprofilesProfileIdSitesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .userprofiles(params)
        .sites.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserprofilesProfileIdSites<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['sites']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['sites']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['sites']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdSitesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['sites']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserprofilesProfileIdSitesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserprofilesProfileIdSites<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['sites']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['sites']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['sites']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdSitesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['sites']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserprofilesProfileIdSitesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutUserprofilesProfileIdSitesMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/sites', 'PUT'] as const
}

export function getPutUserprofilesProfileIdSitesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['sites']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.userprofiles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['sites']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['sites']['put']>[0]
      options?: Parameters<ReturnType<typeof client.userprofiles>['sites']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUserprofilesProfileIdSitesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.userprofiles(params).sites.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUserprofilesProfileIdSites<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['sites']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['sites']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.userprofiles>['sites']['put']>[0]
          options?: Parameters<ReturnType<typeof client.userprofiles>['sites']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutUserprofilesProfileIdSitesMutationOptions<TError, TOnMutateResult>(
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

export function getPostUserprofilesProfileIdSitesMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/sites', 'POST'] as const
}

export function getPostUserprofilesProfileIdSitesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['sites']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.userprofiles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['sites']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['sites']['post']>[0]
      options?: Parameters<ReturnType<typeof client.userprofiles>['sites']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserprofilesProfileIdSitesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.userprofiles(params).sites.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserprofilesProfileIdSites<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['sites']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['sites']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.userprofiles>['sites']['post']>[0]
          options?: Parameters<ReturnType<typeof client.userprofiles>['sites']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUserprofilesProfileIdSitesMutationOptions<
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

export function getPatchUserprofilesProfileIdSitesMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/sites', 'PATCH'] as const
}

export function getPatchUserprofilesProfileIdSitesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['sites']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.userprofiles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['sites']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['sites']['patch']>[0]
      options: Parameters<ReturnType<typeof client.userprofiles>['sites']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUserprofilesProfileIdSitesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.userprofiles(params).sites.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchUserprofilesProfileIdSites<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['sites']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['sites']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.userprofiles>['sites']['patch']>[0]
          options: Parameters<ReturnType<typeof client.userprofiles>['sites']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchUserprofilesProfileIdSitesMutationOptions<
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

export function getUserprofilesProfileIdSitesIdQueryKey(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['sites']>[0],
) {
  return ['userprofiles', '/userprofiles/{profileId}/sites/{id}', params, params2] as const
}

export function getUserprofilesProfileIdSitesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['sites']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['sites']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['sites']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['sites']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['sites']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserprofilesProfileIdSitesIdQueryKey>
  >({
    queryKey: getUserprofilesProfileIdSitesIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .userprofiles(params)
        .sites(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserprofilesProfileIdSitesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['sites']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['sites']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['sites']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['sites']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdSitesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['sites']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserprofilesProfileIdSitesIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserprofilesProfileIdSitesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['sites']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['sites']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['sites']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['sites']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdSitesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['sites']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserprofilesProfileIdSitesIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdSizesQueryKey(
  params: Parameters<typeof client.userprofiles>[0],
  options?: Parameters<ReturnType<typeof client.userprofiles>['sizes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['userprofiles', '/userprofiles/{profileId}/sizes', params, keyArgs] as const
}

export function getUserprofilesProfileIdSizesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['sizes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['sizes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: Parameters<ReturnType<typeof client.userprofiles>['sizes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['sizes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserprofilesProfileIdSizesQueryKey>
  >({
    queryKey: getUserprofilesProfileIdSizesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .userprofiles(params)
        .sizes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserprofilesProfileIdSizes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['sizes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['sizes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['sizes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdSizesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['sizes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserprofilesProfileIdSizesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserprofilesProfileIdSizes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['sizes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['sizes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['sizes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdSizesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['sizes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserprofilesProfileIdSizesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostUserprofilesProfileIdSizesMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/sizes', 'POST'] as const
}

export function getPostUserprofilesProfileIdSizesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['sizes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.userprofiles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['sizes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['sizes']['post']>[0]
      options?: Parameters<ReturnType<typeof client.userprofiles>['sizes']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserprofilesProfileIdSizesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.userprofiles(params).sizes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserprofilesProfileIdSizes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['sizes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['sizes']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.userprofiles>['sizes']['post']>[0]
          options?: Parameters<ReturnType<typeof client.userprofiles>['sizes']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUserprofilesProfileIdSizesMutationOptions<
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

export function getUserprofilesProfileIdSizesIdQueryKey(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['sizes']>[0],
) {
  return ['userprofiles', '/userprofiles/{profileId}/sizes/{id}', params, params2] as const
}

export function getUserprofilesProfileIdSizesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['sizes']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['sizes']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['sizes']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['sizes']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['sizes']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserprofilesProfileIdSizesIdQueryKey>
  >({
    queryKey: getUserprofilesProfileIdSizesIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .userprofiles(params)
        .sizes(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserprofilesProfileIdSizesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['sizes']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['sizes']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['sizes']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['sizes']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdSizesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['sizes']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserprofilesProfileIdSizesIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserprofilesProfileIdSizesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['sizes']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['sizes']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['sizes']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['sizes']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdSizesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['sizes']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserprofilesProfileIdSizesIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdSubaccountsQueryKey(
  params: Parameters<typeof client.userprofiles>[0],
  options?: Parameters<ReturnType<typeof client.userprofiles>['subaccounts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['userprofiles', '/userprofiles/{profileId}/subaccounts', params, keyArgs] as const
}

export function getUserprofilesProfileIdSubaccountsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['subaccounts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['subaccounts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: Parameters<ReturnType<typeof client.userprofiles>['subaccounts']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['subaccounts']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserprofilesProfileIdSubaccountsQueryKey>
  >({
    queryKey: getUserprofilesProfileIdSubaccountsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .userprofiles(params)
        .subaccounts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserprofilesProfileIdSubaccounts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['subaccounts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['subaccounts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['subaccounts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdSubaccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['subaccounts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserprofilesProfileIdSubaccountsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserprofilesProfileIdSubaccounts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['subaccounts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['subaccounts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['subaccounts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdSubaccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['subaccounts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserprofilesProfileIdSubaccountsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutUserprofilesProfileIdSubaccountsMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/subaccounts', 'PUT'] as const
}

export function getPutUserprofilesProfileIdSubaccountsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['subaccounts']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.userprofiles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['subaccounts']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['subaccounts']['put']>[0]
      options?: Parameters<ReturnType<typeof client.userprofiles>['subaccounts']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUserprofilesProfileIdSubaccountsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.userprofiles(params).subaccounts.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUserprofilesProfileIdSubaccounts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['subaccounts']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['subaccounts']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.userprofiles>['subaccounts']['put']>[0]
          options?: Parameters<ReturnType<typeof client.userprofiles>['subaccounts']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutUserprofilesProfileIdSubaccountsMutationOptions<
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

export function getPostUserprofilesProfileIdSubaccountsMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/subaccounts', 'POST'] as const
}

export function getPostUserprofilesProfileIdSubaccountsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['subaccounts']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.userprofiles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['subaccounts']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['subaccounts']['post']>[0]
      options?: Parameters<ReturnType<typeof client.userprofiles>['subaccounts']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserprofilesProfileIdSubaccountsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.userprofiles(params).subaccounts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserprofilesProfileIdSubaccounts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['subaccounts']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['subaccounts']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.userprofiles>['subaccounts']['post']>[0]
          options?: Parameters<ReturnType<typeof client.userprofiles>['subaccounts']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUserprofilesProfileIdSubaccountsMutationOptions<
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

export function getPatchUserprofilesProfileIdSubaccountsMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/subaccounts', 'PATCH'] as const
}

export function getPatchUserprofilesProfileIdSubaccountsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['subaccounts']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.userprofiles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['subaccounts']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['subaccounts']['patch']>[0]
      options: Parameters<ReturnType<typeof client.userprofiles>['subaccounts']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUserprofilesProfileIdSubaccountsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.userprofiles(params).subaccounts.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchUserprofilesProfileIdSubaccounts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['subaccounts']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['subaccounts']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.userprofiles>['subaccounts']['patch']>[0]
          options: Parameters<ReturnType<typeof client.userprofiles>['subaccounts']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchUserprofilesProfileIdSubaccountsMutationOptions<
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

export function getUserprofilesProfileIdSubaccountsIdQueryKey(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['subaccounts']>[0],
) {
  return ['userprofiles', '/userprofiles/{profileId}/subaccounts/{id}', params, params2] as const
}

export function getUserprofilesProfileIdSubaccountsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['subaccounts']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['subaccounts']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['subaccounts']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['subaccounts']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['subaccounts']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserprofilesProfileIdSubaccountsIdQueryKey>
  >({
    queryKey: getUserprofilesProfileIdSubaccountsIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .userprofiles(params)
        .subaccounts(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserprofilesProfileIdSubaccountsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['subaccounts']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['subaccounts']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['subaccounts']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['subaccounts']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdSubaccountsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['subaccounts']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserprofilesProfileIdSubaccountsIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserprofilesProfileIdSubaccountsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['subaccounts']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['subaccounts']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['subaccounts']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['subaccounts']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdSubaccountsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['subaccounts']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserprofilesProfileIdSubaccountsIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdTargetableRemarketingListsQueryKey(
  params: Parameters<typeof client.userprofiles>[0],
  options: Parameters<
    ReturnType<typeof client.userprofiles>['targetableRemarketingLists']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'userprofiles',
    '/userprofiles/{profileId}/targetableRemarketingLists',
    params,
    keyArgs,
  ] as const
}

export function getUserprofilesProfileIdTargetableRemarketingListsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['targetableRemarketingLists']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['targetableRemarketingLists']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options: Parameters<
    ReturnType<typeof client.userprofiles>['targetableRemarketingLists']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.userprofiles>['targetableRemarketingLists']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserprofilesProfileIdTargetableRemarketingListsQueryKey>
  >({
    queryKey: getUserprofilesProfileIdTargetableRemarketingListsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .userprofiles(params)
        .targetableRemarketingLists.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserprofilesProfileIdTargetableRemarketingLists<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['targetableRemarketingLists']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['targetableRemarketingLists']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.userprofiles>['targetableRemarketingLists']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdTargetableRemarketingListsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.userprofiles>['targetableRemarketingLists']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getUserprofilesProfileIdTargetableRemarketingListsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserprofilesProfileIdTargetableRemarketingLists<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['targetableRemarketingLists']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['targetableRemarketingLists']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.userprofiles>['targetableRemarketingLists']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdTargetableRemarketingListsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.userprofiles>['targetableRemarketingLists']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getUserprofilesProfileIdTargetableRemarketingListsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdTargetableRemarketingListsIdQueryKey(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['targetableRemarketingLists']>[0],
) {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/targetableRemarketingLists/{id}',
    params,
    params2,
  ] as const
}

export function getUserprofilesProfileIdTargetableRemarketingListsIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['targetableRemarketingLists']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['targetableRemarketingLists']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['targetableRemarketingLists']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.userprofiles>['targetableRemarketingLists']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.userprofiles>['targetableRemarketingLists']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserprofilesProfileIdTargetableRemarketingListsIdQueryKey>
  >({
    queryKey: getUserprofilesProfileIdTargetableRemarketingListsIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .userprofiles(params)
        .targetableRemarketingLists(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserprofilesProfileIdTargetableRemarketingListsId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['targetableRemarketingLists']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['targetableRemarketingLists']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['targetableRemarketingLists']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.userprofiles>['targetableRemarketingLists']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdTargetableRemarketingListsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['targetableRemarketingLists']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserprofilesProfileIdTargetableRemarketingListsIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserprofilesProfileIdTargetableRemarketingListsId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['targetableRemarketingLists']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['targetableRemarketingLists']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['targetableRemarketingLists']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.userprofiles>['targetableRemarketingLists']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdTargetableRemarketingListsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['targetableRemarketingLists']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserprofilesProfileIdTargetableRemarketingListsIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdTargetingTemplatesQueryKey(
  params: Parameters<typeof client.userprofiles>[0],
  options?: Parameters<ReturnType<typeof client.userprofiles>['targetingTemplates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['userprofiles', '/userprofiles/{profileId}/targetingTemplates', params, keyArgs] as const
}

export function getUserprofilesProfileIdTargetingTemplatesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['targetingTemplates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['targetingTemplates']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: Parameters<ReturnType<typeof client.userprofiles>['targetingTemplates']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['targetingTemplates']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserprofilesProfileIdTargetingTemplatesQueryKey>
  >({
    queryKey: getUserprofilesProfileIdTargetingTemplatesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .userprofiles(params)
        .targetingTemplates.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserprofilesProfileIdTargetingTemplates<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['targetingTemplates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['targetingTemplates']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['targetingTemplates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdTargetingTemplatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['targetingTemplates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserprofilesProfileIdTargetingTemplatesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserprofilesProfileIdTargetingTemplates<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['targetingTemplates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['targetingTemplates']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['targetingTemplates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdTargetingTemplatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['targetingTemplates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserprofilesProfileIdTargetingTemplatesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutUserprofilesProfileIdTargetingTemplatesMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/targetingTemplates', 'PUT'] as const
}

export function getPutUserprofilesProfileIdTargetingTemplatesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['targetingTemplates']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.userprofiles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['targetingTemplates']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['targetingTemplates']['put']>[0]
      options?: Parameters<ReturnType<typeof client.userprofiles>['targetingTemplates']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUserprofilesProfileIdTargetingTemplatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(params)
        .targetingTemplates.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUserprofilesProfileIdTargetingTemplates<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['targetingTemplates']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['targetingTemplates']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.userprofiles>['targetingTemplates']['put']>[0]
          options?: Parameters<
            ReturnType<typeof client.userprofiles>['targetingTemplates']['put']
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
  const mutationDefaults = getPutUserprofilesProfileIdTargetingTemplatesMutationOptions<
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

export function getPostUserprofilesProfileIdTargetingTemplatesMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/targetingTemplates', 'POST'] as const
}

export function getPostUserprofilesProfileIdTargetingTemplatesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['targetingTemplates']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.userprofiles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['targetingTemplates']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['targetingTemplates']['post']>[0]
      options?: Parameters<ReturnType<typeof client.userprofiles>['targetingTemplates']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserprofilesProfileIdTargetingTemplatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(params)
        .targetingTemplates.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserprofilesProfileIdTargetingTemplates<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['targetingTemplates']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['targetingTemplates']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.userprofiles>['targetingTemplates']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.userprofiles>['targetingTemplates']['post']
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
  const mutationDefaults = getPostUserprofilesProfileIdTargetingTemplatesMutationOptions<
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

export function getPatchUserprofilesProfileIdTargetingTemplatesMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/targetingTemplates', 'PATCH'] as const
}

export function getPatchUserprofilesProfileIdTargetingTemplatesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['targetingTemplates']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.userprofiles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['targetingTemplates']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['targetingTemplates']['patch']>[0]
      options: Parameters<ReturnType<typeof client.userprofiles>['targetingTemplates']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUserprofilesProfileIdTargetingTemplatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(params)
        .targetingTemplates.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchUserprofilesProfileIdTargetingTemplates<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['targetingTemplates']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.userprofiles>['targetingTemplates']['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.userprofiles>['targetingTemplates']['patch']>[0]
          options: Parameters<
            ReturnType<typeof client.userprofiles>['targetingTemplates']['patch']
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
  const mutationDefaults = getPatchUserprofilesProfileIdTargetingTemplatesMutationOptions<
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

export function getUserprofilesProfileIdTargetingTemplatesIdQueryKey(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['targetingTemplates']>[0],
) {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/targetingTemplates/{id}',
    params,
    params2,
  ] as const
}

export function getUserprofilesProfileIdTargetingTemplatesIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['targetingTemplates']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['targetingTemplates']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['targetingTemplates']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.userprofiles>['targetingTemplates']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['targetingTemplates']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserprofilesProfileIdTargetingTemplatesIdQueryKey>
  >({
    queryKey: getUserprofilesProfileIdTargetingTemplatesIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .userprofiles(params)
        .targetingTemplates(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserprofilesProfileIdTargetingTemplatesId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['targetingTemplates']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['targetingTemplates']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['targetingTemplates']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.userprofiles>['targetingTemplates']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdTargetingTemplatesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['targetingTemplates']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserprofilesProfileIdTargetingTemplatesIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserprofilesProfileIdTargetingTemplatesId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['targetingTemplates']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['targetingTemplates']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['targetingTemplates']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.userprofiles>['targetingTemplates']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdTargetingTemplatesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['targetingTemplates']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserprofilesProfileIdTargetingTemplatesIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdUserRolePermissionGroupsQueryKey(
  params: Parameters<typeof client.userprofiles>[0],
) {
  return ['userprofiles', '/userprofiles/{profileId}/userRolePermissionGroups', params] as const
}

export function getUserprofilesProfileIdUserRolePermissionGroupsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['userRolePermissionGroups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['userRolePermissionGroups']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: Parameters<
    ReturnType<typeof client.userprofiles>['userRolePermissionGroups']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.userprofiles>['userRolePermissionGroups']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserprofilesProfileIdUserRolePermissionGroupsQueryKey>
  >({
    queryKey: getUserprofilesProfileIdUserRolePermissionGroupsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .userprofiles(params)
        .userRolePermissionGroups.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserprofilesProfileIdUserRolePermissionGroups<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['userRolePermissionGroups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['userRolePermissionGroups']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.userprofiles>['userRolePermissionGroups']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdUserRolePermissionGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.userprofiles>['userRolePermissionGroups']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserprofilesProfileIdUserRolePermissionGroupsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserprofilesProfileIdUserRolePermissionGroups<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['userRolePermissionGroups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['userRolePermissionGroups']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.userprofiles>['userRolePermissionGroups']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdUserRolePermissionGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.userprofiles>['userRolePermissionGroups']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserprofilesProfileIdUserRolePermissionGroupsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdUserRolePermissionGroupsIdQueryKey(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['userRolePermissionGroups']>[0],
) {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/userRolePermissionGroups/{id}',
    params,
    params2,
  ] as const
}

export function getUserprofilesProfileIdUserRolePermissionGroupsIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['userRolePermissionGroups']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['userRolePermissionGroups']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['userRolePermissionGroups']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.userprofiles>['userRolePermissionGroups']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.userprofiles>['userRolePermissionGroups']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserprofilesProfileIdUserRolePermissionGroupsIdQueryKey>
  >({
    queryKey: getUserprofilesProfileIdUserRolePermissionGroupsIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .userprofiles(params)
        .userRolePermissionGroups(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserprofilesProfileIdUserRolePermissionGroupsId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['userRolePermissionGroups']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['userRolePermissionGroups']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['userRolePermissionGroups']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.userprofiles>['userRolePermissionGroups']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdUserRolePermissionGroupsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['userRolePermissionGroups']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserprofilesProfileIdUserRolePermissionGroupsIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserprofilesProfileIdUserRolePermissionGroupsId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['userRolePermissionGroups']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.userprofiles>['userRolePermissionGroups']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['userRolePermissionGroups']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.userprofiles>['userRolePermissionGroups']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdUserRolePermissionGroupsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['userRolePermissionGroups']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserprofilesProfileIdUserRolePermissionGroupsIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdUserRolePermissionsQueryKey(
  params: Parameters<typeof client.userprofiles>[0],
  options?: Parameters<ReturnType<typeof client.userprofiles>['userRolePermissions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['userprofiles', '/userprofiles/{profileId}/userRolePermissions', params, keyArgs] as const
}

export function getUserprofilesProfileIdUserRolePermissionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['userRolePermissions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['userRolePermissions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: Parameters<ReturnType<typeof client.userprofiles>['userRolePermissions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['userRolePermissions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserprofilesProfileIdUserRolePermissionsQueryKey>
  >({
    queryKey: getUserprofilesProfileIdUserRolePermissionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .userprofiles(params)
        .userRolePermissions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserprofilesProfileIdUserRolePermissions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['userRolePermissions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['userRolePermissions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['userRolePermissions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdUserRolePermissionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['userRolePermissions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserprofilesProfileIdUserRolePermissionsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserprofilesProfileIdUserRolePermissions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['userRolePermissions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.userprofiles>['userRolePermissions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['userRolePermissions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdUserRolePermissionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['userRolePermissions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserprofilesProfileIdUserRolePermissionsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdUserRolePermissionsIdQueryKey(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['userRolePermissions']>[0],
) {
  return [
    'userprofiles',
    '/userprofiles/{profileId}/userRolePermissions/{id}',
    params,
    params2,
  ] as const
}

export function getUserprofilesProfileIdUserRolePermissionsIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['userRolePermissions']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['userRolePermissions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['userRolePermissions']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.userprofiles>['userRolePermissions']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['userRolePermissions']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserprofilesProfileIdUserRolePermissionsIdQueryKey>
  >({
    queryKey: getUserprofilesProfileIdUserRolePermissionsIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .userprofiles(params)
        .userRolePermissions(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserprofilesProfileIdUserRolePermissionsId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['userRolePermissions']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['userRolePermissions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['userRolePermissions']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.userprofiles>['userRolePermissions']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdUserRolePermissionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['userRolePermissions']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserprofilesProfileIdUserRolePermissionsIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserprofilesProfileIdUserRolePermissionsId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['userRolePermissions']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['userRolePermissions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['userRolePermissions']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.userprofiles>['userRolePermissions']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdUserRolePermissionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['userRolePermissions']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserprofilesProfileIdUserRolePermissionsIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdUserRolesQueryKey(
  params: Parameters<typeof client.userprofiles>[0],
  options?: Parameters<ReturnType<typeof client.userprofiles>['userRoles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['userprofiles', '/userprofiles/{profileId}/userRoles', params, keyArgs] as const
}

export function getUserprofilesProfileIdUserRolesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['userRoles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['userRoles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: Parameters<ReturnType<typeof client.userprofiles>['userRoles']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['userRoles']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserprofilesProfileIdUserRolesQueryKey>
  >({
    queryKey: getUserprofilesProfileIdUserRolesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .userprofiles(params)
        .userRoles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserprofilesProfileIdUserRoles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['userRoles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['userRoles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['userRoles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdUserRolesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['userRoles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserprofilesProfileIdUserRolesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserprofilesProfileIdUserRoles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['userRoles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['userRoles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['userRoles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdUserRolesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['userRoles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserprofilesProfileIdUserRolesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutUserprofilesProfileIdUserRolesMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/userRoles', 'PUT'] as const
}

export function getPutUserprofilesProfileIdUserRolesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['userRoles']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.userprofiles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['userRoles']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['userRoles']['put']>[0]
      options?: Parameters<ReturnType<typeof client.userprofiles>['userRoles']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUserprofilesProfileIdUserRolesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.userprofiles(params).userRoles.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUserprofilesProfileIdUserRoles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['userRoles']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['userRoles']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.userprofiles>['userRoles']['put']>[0]
          options?: Parameters<ReturnType<typeof client.userprofiles>['userRoles']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutUserprofilesProfileIdUserRolesMutationOptions<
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

export function getPostUserprofilesProfileIdUserRolesMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/userRoles', 'POST'] as const
}

export function getPostUserprofilesProfileIdUserRolesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['userRoles']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.userprofiles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['userRoles']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['userRoles']['post']>[0]
      options?: Parameters<ReturnType<typeof client.userprofiles>['userRoles']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserprofilesProfileIdUserRolesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.userprofiles(params).userRoles.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserprofilesProfileIdUserRoles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['userRoles']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['userRoles']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.userprofiles>['userRoles']['post']>[0]
          options?: Parameters<ReturnType<typeof client.userprofiles>['userRoles']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUserprofilesProfileIdUserRolesMutationOptions<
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

export function getPatchUserprofilesProfileIdUserRolesMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/userRoles', 'PATCH'] as const
}

export function getPatchUserprofilesProfileIdUserRolesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['userRoles']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.userprofiles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['userRoles']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.userprofiles>['userRoles']['patch']>[0]
      options: Parameters<ReturnType<typeof client.userprofiles>['userRoles']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchUserprofilesProfileIdUserRolesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.userprofiles(params).userRoles.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchUserprofilesProfileIdUserRoles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['userRoles']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['userRoles']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.userprofiles>['userRoles']['patch']>[0]
          options: Parameters<ReturnType<typeof client.userprofiles>['userRoles']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchUserprofilesProfileIdUserRolesMutationOptions<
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

export function getUserprofilesProfileIdUserRolesIdQueryKey(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['userRoles']>[0],
) {
  return ['userprofiles', '/userprofiles/{profileId}/userRoles/{id}', params, params2] as const
}

export function getUserprofilesProfileIdUserRolesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['userRoles']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['userRoles']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['userRoles']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['userRoles']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['userRoles']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserprofilesProfileIdUserRolesIdQueryKey>
  >({
    queryKey: getUserprofilesProfileIdUserRolesIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .userprofiles(params)
        .userRoles(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserprofilesProfileIdUserRolesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['userRoles']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['userRoles']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['userRoles']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['userRoles']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdUserRolesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['userRoles']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserprofilesProfileIdUserRolesIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserprofilesProfileIdUserRolesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['userRoles']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['userRoles']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['userRoles']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['userRoles']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdUserRolesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.userprofiles>['userRoles']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserprofilesProfileIdUserRolesIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteUserprofilesProfileIdUserRolesIdMutationKey() {
  return ['userprofiles', '/userprofiles/{profileId}/userRoles/{id}', 'DELETE'] as const
}

export function getDeleteUserprofilesProfileIdUserRolesIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['userRoles']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['userRoles']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['userRoles']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.userprofiles>['userRoles']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.userprofiles>['userRoles']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUserprofilesProfileIdUserRolesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .userprofiles(params)
        .userRoles(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUserprofilesProfileIdUserRolesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['userRoles']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['userRoles']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['userRoles']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.userprofiles>['userRoles']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.userprofiles>['userRoles']>['delete']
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
  const mutationDefaults = getDeleteUserprofilesProfileIdUserRolesIdMutationOptions<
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

export function getUserprofilesProfileIdVideoFormatsQueryKey(
  params: Parameters<typeof client.userprofiles>[0],
) {
  return ['userprofiles', '/userprofiles/{profileId}/videoFormats', params] as const
}

export function getUserprofilesProfileIdVideoFormatsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['videoFormats']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['videoFormats']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: Parameters<ReturnType<typeof client.userprofiles>['videoFormats']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.userprofiles>['videoFormats']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserprofilesProfileIdVideoFormatsQueryKey>
  >({
    queryKey: getUserprofilesProfileIdVideoFormatsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .userprofiles(params)
        .videoFormats.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserprofilesProfileIdVideoFormats<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['videoFormats']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['videoFormats']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['videoFormats']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdVideoFormatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['videoFormats']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserprofilesProfileIdVideoFormatsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserprofilesProfileIdVideoFormats<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['videoFormats']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.userprofiles>['videoFormats']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.userprofiles>['videoFormats']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdVideoFormatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.userprofiles>['videoFormats']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserprofilesProfileIdVideoFormatsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUserprofilesProfileIdVideoFormatsIdQueryKey(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['videoFormats']>[0],
) {
  return ['userprofiles', '/userprofiles/{profileId}/videoFormats/{id}', params, params2] as const
}

export function getUserprofilesProfileIdVideoFormatsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['videoFormats']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['videoFormats']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['videoFormats']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.userprofiles>['videoFormats']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['videoFormats']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserprofilesProfileIdVideoFormatsIdQueryKey>
  >({
    queryKey: getUserprofilesProfileIdVideoFormatsIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .userprofiles(params)
        .videoFormats(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserprofilesProfileIdVideoFormatsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['videoFormats']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['videoFormats']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['videoFormats']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['videoFormats']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdVideoFormatsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['videoFormats']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserprofilesProfileIdVideoFormatsIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserprofilesProfileIdVideoFormatsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['videoFormats']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['videoFormats']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.userprofiles>[0],
  params2: Parameters<ReturnType<typeof client.userprofiles>['videoFormats']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.userprofiles>['videoFormats']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserprofilesProfileIdVideoFormatsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.userprofiles>['videoFormats']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserprofilesProfileIdVideoFormatsIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}
