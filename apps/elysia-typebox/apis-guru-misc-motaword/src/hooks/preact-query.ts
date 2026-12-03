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

export function getAsyncKey() {
  return ['async'] as const
}

export function getBlogsKey() {
  return ['blogs'] as const
}

export function getCacheKey() {
  return ['cache'] as const
}

export function getCommissionsKey() {
  return ['commissions'] as const
}

export function getContinuousProjectsKey() {
  return ['continuous_projects'] as const
}

export function getCorporateKey() {
  return ['corporate'] as const
}

export function getCorporatesKey() {
  return ['corporates'] as const
}

export function getDeleteAccountKey() {
  return ['delete-account'] as const
}

export function getDocumentsKey() {
  return ['documents'] as const
}

export function getDowngradeProofreaderKey() {
  return ['downgrade-proofreader'] as const
}

export function getEarningsKey() {
  return ['earnings'] as const
}

export function getFormatsKey() {
  return ['formats'] as const
}

export function getFreezeAccountKey() {
  return ['freeze-account'] as const
}

export function getGlossaryKey() {
  return ['glossary'] as const
}

export function getIntegrationsKey() {
  return ['integrations'] as const
}

export function getInvitationKey() {
  return ['invitation'] as const
}

export function getLanguagesKey() {
  return ['languages'] as const
}

export function getLocationKey() {
  return ['location'] as const
}

export function getMakeProofreaderKey() {
  return ['make-proofreader'] as const
}

export function getMeKey() {
  return ['me'] as const
}

export function getMlKey() {
  return ['ml'] as const
}

export function getNotificationsKey() {
  return ['notifications'] as const
}

export function getPamKey() {
  return ['pam'] as const
}

export function getPasswordKey() {
  return ['password'] as const
}

export function getPaymentKey() {
  return ['payment'] as const
}

export function getPermissionsKey() {
  return ['permissions'] as const
}

export function getProfilePictureKey() {
  return ['profile-picture'] as const
}

export function getProjectsKey() {
  return ['projects'] as const
}

export function getReportsKey() {
  return ['reports'] as const
}

export function getResendEmailConfirmationKey() {
  return ['resend-email-confirmation'] as const
}

export function getResponsivityKey() {
  return ['responsivity'] as const
}

export function getSearchKey() {
  return ['search'] as const
}

export function getStatsKey() {
  return ['stats'] as const
}

export function getStringsKey() {
  return ['strings'] as const
}

export function getStyleguideKey() {
  return ['styleguide'] as const
}

export function getSurveysKey() {
  return ['surveys'] as const
}

export function getSwaggerKey() {
  return ['swagger'] as const
}

export function getTokenKey() {
  return ['token'] as const
}

export function getUnfreezeAccountKey() {
  return ['unfreeze-account'] as const
}

export function getUserGroupsKey() {
  return ['user-groups'] as const
}

export function getUsersKey() {
  return ['users'] as const
}

export function getUserIdKey() {
  return ['{userId}'] as const
}

export function getIndexQueryKey() {
  return ['', '/'] as const
}

export function getIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get>>['error'], null>,
>(options?: Parameters<typeof client.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIndexQueryKey>
  >({
    queryKey: getIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useIndex<
  TData = Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseIndex<
  TData = Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAsyncDownloadQueryKey(options: Parameters<typeof client.async.download.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['async', '/async/download', keyArgs] as const
}

export function getAsyncDownloadQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.async.download.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.async.download.get>>['error'], null>,
>(options: Parameters<typeof client.async.download.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.async.download.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAsyncDownloadQueryKey>
  >({
    queryKey: getAsyncDownloadQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.async.download.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAsyncDownload<
  TData = Extract<Awaited<ReturnType<typeof client.async.download.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.async.download.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.async.download.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAsyncDownloadQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.async.download.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getAsyncDownloadQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAsyncDownload<
  TData = Extract<Awaited<ReturnType<typeof client.async.download.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.async.download.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.async.download.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAsyncDownloadQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.async.download.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getAsyncDownloadQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getBlogsQueryKey(options?: Parameters<typeof client.blogs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['blogs', '/blogs', keyArgs] as const
}

export function getBlogsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.blogs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.blogs.get>>['error'], null>,
>(options?: Parameters<typeof client.blogs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.blogs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBlogsQueryKey>
  >({
    queryKey: getBlogsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.blogs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBlogs<
  TData = Extract<Awaited<ReturnType<typeof client.blogs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.blogs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.blogs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBlogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.blogs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBlogsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBlogs<
  TData = Extract<Awaited<ReturnType<typeof client.blogs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.blogs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.blogs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBlogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.blogs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBlogsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteCacheKeyMutationKey() {
  return ['cache', '/cache/{key}', 'DELETE'] as const
}

export function getDeleteCacheKeyMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.cache>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.cache>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.cache>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.cache>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.cache>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCacheKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cache(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCacheKey<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.cache>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.cache>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.cache>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.cache>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.cache>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteCacheKeyMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCommissionsQueryKey() {
  return ['commissions', '/commissions'] as const
}

export function getCommissionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.commissions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.commissions.get>>['error'], null>,
>(options?: Parameters<typeof client.commissions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.commissions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCommissionsQueryKey>
  >({
    queryKey: getCommissionsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.commissions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCommissions<
  TData = Extract<Awaited<ReturnType<typeof client.commissions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.commissions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.commissions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCommissionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.commissions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCommissionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCommissions<
  TData = Extract<Awaited<ReturnType<typeof client.commissions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.commissions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.commissions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCommissionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.commissions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCommissionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostCommissionsMutationKey() {
  return ['commissions', '/commissions', 'POST'] as const
}

export function getPostCommissionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.commissions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.commissions.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.commissions.post>[0]
      options?: Parameters<typeof client.commissions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCommissionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.commissions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCommissions<
  TError = Exclude<Awaited<ReturnType<typeof client.commissions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.commissions.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.commissions.post>[0]
          options?: Parameters<typeof client.commissions.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCommissionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getContinuousProjectsQueryKey(
  options?: Parameters<typeof client.continuous_projects.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['continuous_projects', '/continuous_projects', keyArgs] as const
}

export function getContinuousProjectsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.continuous_projects.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.continuous_projects.get>>['error'], null>,
>(options?: Parameters<typeof client.continuous_projects.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.continuous_projects.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getContinuousProjectsQueryKey>
  >({
    queryKey: getContinuousProjectsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.continuous_projects.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useContinuousProjects<
  TData = Extract<
    Awaited<ReturnType<typeof client.continuous_projects.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.continuous_projects.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.continuous_projects.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContinuousProjectsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.continuous_projects.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getContinuousProjectsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseContinuousProjects<
  TData = Extract<
    Awaited<ReturnType<typeof client.continuous_projects.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.continuous_projects.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.continuous_projects.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContinuousProjectsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.continuous_projects.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getContinuousProjectsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostContinuousProjectsMutationKey() {
  return ['continuous_projects', '/continuous_projects', 'POST'] as const
}

export function getPostContinuousProjectsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.continuous_projects.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.continuous_projects.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.continuous_projects.post>[0]
      options?: Parameters<typeof client.continuous_projects.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostContinuousProjectsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.continuous_projects.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostContinuousProjects<
  TError = Exclude<Awaited<ReturnType<typeof client.continuous_projects.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.continuous_projects.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.continuous_projects.post>[0]
          options?: Parameters<typeof client.continuous_projects.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostContinuousProjectsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getContinuousProjectsIdQueryKey(
  params: Parameters<typeof client.continuous_projects>[0],
) {
  return ['continuous_projects', '/continuous_projects/{id}', params] as const
}

export function getContinuousProjectsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.continuous_projects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.continuous_projects>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.continuous_projects>[0],
  options?: Parameters<ReturnType<typeof client.continuous_projects>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.continuous_projects>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getContinuousProjectsIdQueryKey>
  >({
    queryKey: getContinuousProjectsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .continuous_projects(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useContinuousProjectsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.continuous_projects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.continuous_projects>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.continuous_projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.continuous_projects>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContinuousProjectsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.continuous_projects>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getContinuousProjectsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseContinuousProjectsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.continuous_projects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.continuous_projects>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.continuous_projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.continuous_projects>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContinuousProjectsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.continuous_projects>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getContinuousProjectsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostContinuousProjectsIdMutationKey() {
  return ['continuous_projects', '/continuous_projects/{id}', 'POST'] as const
}

export function getPostContinuousProjectsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.continuous_projects>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.continuous_projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.continuous_projects>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.continuous_projects>['post']>[0]
      options?: Parameters<ReturnType<typeof client.continuous_projects>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostContinuousProjectsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.continuous_projects(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostContinuousProjectsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.continuous_projects>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.continuous_projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.continuous_projects>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.continuous_projects>['post']>[0]
          options?: Parameters<ReturnType<typeof client.continuous_projects>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostContinuousProjectsIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteContinuousProjectsIdMutationKey() {
  return ['continuous_projects', '/continuous_projects/{id}', 'DELETE'] as const
}

export function getDeleteContinuousProjectsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.continuous_projects>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.continuous_projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.continuous_projects>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.continuous_projects>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.continuous_projects>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteContinuousProjectsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.continuous_projects(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteContinuousProjectsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.continuous_projects>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.continuous_projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.continuous_projects>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.continuous_projects>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.continuous_projects>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteContinuousProjectsIdMutationOptions<TError, TOnMutateResult>(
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

export function getContinuousProjectsIdAnalyticsTokenQueryKey(
  params: Parameters<typeof client.continuous_projects>[0],
) {
  return ['continuous_projects', '/continuous_projects/{id}/analytics-token', params] as const
}

export function getContinuousProjectsIdAnalyticsTokenQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.continuous_projects>['analytics-token']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.continuous_projects>['analytics-token']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.continuous_projects>[0],
  options?: Parameters<ReturnType<typeof client.continuous_projects>['analytics-token']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.continuous_projects>['analytics-token']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getContinuousProjectsIdAnalyticsTokenQueryKey>
  >({
    queryKey: getContinuousProjectsIdAnalyticsTokenQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .continuous_projects(params)
        ['analytics-token'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useContinuousProjectsIdAnalyticsToken<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.continuous_projects>['analytics-token']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.continuous_projects>['analytics-token']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.continuous_projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.continuous_projects>['analytics-token']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContinuousProjectsIdAnalyticsTokenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.continuous_projects>['analytics-token']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getContinuousProjectsIdAnalyticsTokenQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseContinuousProjectsIdAnalyticsToken<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.continuous_projects>['analytics-token']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.continuous_projects>['analytics-token']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.continuous_projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.continuous_projects>['analytics-token']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContinuousProjectsIdAnalyticsTokenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.continuous_projects>['analytics-token']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getContinuousProjectsIdAnalyticsTokenQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostContinuousProjectsIdCollectAnalyticsMutationKey() {
  return ['continuous_projects', '/continuous_projects/{id}/collect-analytics', 'POST'] as const
}

export function getPostContinuousProjectsIdCollectAnalyticsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.continuous_projects>['collect-analytics']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.continuous_projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.continuous_projects>['collect-analytics']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.continuous_projects>['collect-analytics']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.continuous_projects>['collect-analytics']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostContinuousProjectsIdCollectAnalyticsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .continuous_projects(params)
        ['collect-analytics'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostContinuousProjectsIdCollectAnalytics<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.continuous_projects>['collect-analytics']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.continuous_projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.continuous_projects>['collect-analytics']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.continuous_projects>['collect-analytics']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.continuous_projects>['collect-analytics']['post']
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
  const mutationDefaults = getPostContinuousProjectsIdCollectAnalyticsMutationOptions<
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

export function getPostContinuousProjectsIdCompleteMutationKey() {
  return ['continuous_projects', '/continuous_projects/{id}/complete', 'POST'] as const
}

export function getPostContinuousProjectsIdCompleteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.continuous_projects>['complete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.continuous_projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.continuous_projects>['complete']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.continuous_projects>['complete']['post']>[0]
      options?: Parameters<ReturnType<typeof client.continuous_projects>['complete']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostContinuousProjectsIdCompleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.continuous_projects(params).complete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostContinuousProjectsIdComplete<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.continuous_projects>['complete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.continuous_projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.continuous_projects>['complete']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.continuous_projects>['complete']['post']>[0]
          options?: Parameters<ReturnType<typeof client.continuous_projects>['complete']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostContinuousProjectsIdCompleteMutationOptions<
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

export function getPostContinuousProjectsIdDocumentsQuoteMutationKey() {
  return ['continuous_projects', '/continuous_projects/{id}/documents/quote', 'POST'] as const
}

export function getPostContinuousProjectsIdDocumentsQuoteMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.continuous_projects>['documents']['quote']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.continuous_projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.continuous_projects>['documents']['quote']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.continuous_projects>['documents']['quote']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.continuous_projects>['documents']['quote']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostContinuousProjectsIdDocumentsQuoteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .continuous_projects(params)
        .documents.quote.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostContinuousProjectsIdDocumentsQuote<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.continuous_projects>['documents']['quote']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.continuous_projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.continuous_projects>['documents']['quote']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.continuous_projects>['documents']['quote']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.continuous_projects>['documents']['quote']['post']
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
  const mutationDefaults = getPostContinuousProjectsIdDocumentsQuoteMutationOptions<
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

export function getPostContinuousProjectsIdDocumentsDocumentIdCompleteMutationKey() {
  return [
    'continuous_projects',
    '/continuous_projects/{id}/documents/{documentId}/complete',
    'POST',
  ] as const
}

export function getPostContinuousProjectsIdDocumentsDocumentIdCompleteMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.continuous_projects>['documents']>['complete']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.continuous_projects>[0],
  params2: Parameters<ReturnType<typeof client.continuous_projects>['documents']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.continuous_projects>['documents']>['complete']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.continuous_projects>['documents']>['complete']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.continuous_projects>['documents']>['complete']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostContinuousProjectsIdDocumentsDocumentIdCompleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .continuous_projects(params)
        .documents(params2)
        .complete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostContinuousProjectsIdDocumentsDocumentIdComplete<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.continuous_projects>['documents']>['complete']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.continuous_projects>[0],
  params2: Parameters<ReturnType<typeof client.continuous_projects>['documents']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.continuous_projects>['documents']
              >['complete']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<typeof client.continuous_projects>['documents']
            >['complete']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.continuous_projects>['documents']
            >['complete']['post']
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
  const mutationDefaults = getPostContinuousProjectsIdDocumentsDocumentIdCompleteMutationOptions<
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

export function getPostContinuousProjectsIdDocumentsDocumentIdQuoteMutationKey() {
  return [
    'continuous_projects',
    '/continuous_projects/{id}/documents/{documentId}/quote',
    'POST',
  ] as const
}

export function getPostContinuousProjectsIdDocumentsDocumentIdQuoteMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.continuous_projects>['documents']>['quote']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.continuous_projects>[0],
  params2: Parameters<ReturnType<typeof client.continuous_projects>['documents']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.continuous_projects>['documents']>['quote']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.continuous_projects>['documents']>['quote']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.continuous_projects>['documents']>['quote']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostContinuousProjectsIdDocumentsDocumentIdQuoteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .continuous_projects(params)
        .documents(params2)
        .quote.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostContinuousProjectsIdDocumentsDocumentIdQuote<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.continuous_projects>['documents']>['quote']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.continuous_projects>[0],
  params2: Parameters<ReturnType<typeof client.continuous_projects>['documents']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.continuous_projects>['documents']
              >['quote']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.continuous_projects>['documents']>['quote']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.continuous_projects>['documents']>['quote']['post']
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
  const mutationDefaults = getPostContinuousProjectsIdDocumentsDocumentIdQuoteMutationOptions<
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

export function getPostContinuousProjectsIdLanguagesQuoteMutationKey() {
  return ['continuous_projects', '/continuous_projects/{id}/languages/quote', 'POST'] as const
}

export function getPostContinuousProjectsIdLanguagesQuoteMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.continuous_projects>['languages']['quote']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.continuous_projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.continuous_projects>['languages']['quote']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.continuous_projects>['languages']['quote']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.continuous_projects>['languages']['quote']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostContinuousProjectsIdLanguagesQuoteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .continuous_projects(params)
        .languages.quote.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostContinuousProjectsIdLanguagesQuote<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.continuous_projects>['languages']['quote']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.continuous_projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.continuous_projects>['languages']['quote']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.continuous_projects>['languages']['quote']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.continuous_projects>['languages']['quote']['post']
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
  const mutationDefaults = getPostContinuousProjectsIdLanguagesQuoteMutationOptions<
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

export function getPostContinuousProjectsIdLanguagesTargetLanguageCompleteMutationKey() {
  return [
    'continuous_projects',
    '/continuous_projects/{id}/languages/{targetLanguage}/complete',
    'POST',
  ] as const
}

export function getPostContinuousProjectsIdLanguagesTargetLanguageCompleteMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.continuous_projects>['languages']>['complete']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.continuous_projects>[0],
  params2: Parameters<ReturnType<typeof client.continuous_projects>['languages']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.continuous_projects>['languages']>['complete']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.continuous_projects>['languages']>['complete']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.continuous_projects>['languages']>['complete']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostContinuousProjectsIdLanguagesTargetLanguageCompleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .continuous_projects(params)
        .languages(params2)
        .complete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostContinuousProjectsIdLanguagesTargetLanguageComplete<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.continuous_projects>['languages']>['complete']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.continuous_projects>[0],
  params2: Parameters<ReturnType<typeof client.continuous_projects>['languages']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.continuous_projects>['languages']
              >['complete']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<typeof client.continuous_projects>['languages']
            >['complete']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.continuous_projects>['languages']
            >['complete']['post']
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
    getPostContinuousProjectsIdLanguagesTargetLanguageCompleteMutationOptions<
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

export function getPostContinuousProjectsIdLanguagesTargetLanguageQuoteMutationKey() {
  return [
    'continuous_projects',
    '/continuous_projects/{id}/languages/{targetLanguage}/quote',
    'POST',
  ] as const
}

export function getPostContinuousProjectsIdLanguagesTargetLanguageQuoteMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.continuous_projects>['languages']>['quote']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.continuous_projects>[0],
  params2: Parameters<ReturnType<typeof client.continuous_projects>['languages']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.continuous_projects>['languages']>['quote']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.continuous_projects>['languages']>['quote']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.continuous_projects>['languages']>['quote']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostContinuousProjectsIdLanguagesTargetLanguageQuoteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .continuous_projects(params)
        .languages(params2)
        .quote.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostContinuousProjectsIdLanguagesTargetLanguageQuote<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.continuous_projects>['languages']>['quote']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.continuous_projects>[0],
  params2: Parameters<ReturnType<typeof client.continuous_projects>['languages']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.continuous_projects>['languages']
              >['quote']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.continuous_projects>['languages']>['quote']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.continuous_projects>['languages']>['quote']['post']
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
  const mutationDefaults = getPostContinuousProjectsIdLanguagesTargetLanguageQuoteMutationOptions<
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

export function getContinuousProjectsIdSubscriptionQueryKey(
  params: Parameters<typeof client.continuous_projects>[0],
) {
  return ['continuous_projects', '/continuous_projects/{id}/subscription', params] as const
}

export function getContinuousProjectsIdSubscriptionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.continuous_projects>['subscription']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.continuous_projects>['subscription']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.continuous_projects>[0],
  options?: Parameters<ReturnType<typeof client.continuous_projects>['subscription']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.continuous_projects>['subscription']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getContinuousProjectsIdSubscriptionQueryKey>
  >({
    queryKey: getContinuousProjectsIdSubscriptionQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .continuous_projects(params)
        .subscription.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useContinuousProjectsIdSubscription<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.continuous_projects>['subscription']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.continuous_projects>['subscription']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.continuous_projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.continuous_projects>['subscription']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContinuousProjectsIdSubscriptionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.continuous_projects>['subscription']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getContinuousProjectsIdSubscriptionQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseContinuousProjectsIdSubscription<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.continuous_projects>['subscription']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.continuous_projects>['subscription']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.continuous_projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.continuous_projects>['subscription']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContinuousProjectsIdSubscriptionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.continuous_projects>['subscription']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getContinuousProjectsIdSubscriptionQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutContinuousProjectsIdSubscriptionMutationKey() {
  return ['continuous_projects', '/continuous_projects/{id}/subscription', 'PUT'] as const
}

export function getPutContinuousProjectsIdSubscriptionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.continuous_projects>['subscription']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.continuous_projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.continuous_projects>['subscription']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.continuous_projects>['subscription']['put']>[0]
      options?: Parameters<ReturnType<typeof client.continuous_projects>['subscription']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutContinuousProjectsIdSubscriptionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .continuous_projects(params)
        .subscription.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutContinuousProjectsIdSubscription<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.continuous_projects>['subscription']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.continuous_projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.continuous_projects>['subscription']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.continuous_projects>['subscription']['put']>[0]
          options?: Parameters<
            ReturnType<typeof client.continuous_projects>['subscription']['put']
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
  const mutationDefaults = getPutContinuousProjectsIdSubscriptionMutationOptions<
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

export function getPostContinuousProjectsIdSubscriptionMutationKey() {
  return ['continuous_projects', '/continuous_projects/{id}/subscription', 'POST'] as const
}

export function getPostContinuousProjectsIdSubscriptionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.continuous_projects>['subscription']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.continuous_projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.continuous_projects>['subscription']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.continuous_projects>['subscription']['post']>[0]
      options?: Parameters<ReturnType<typeof client.continuous_projects>['subscription']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostContinuousProjectsIdSubscriptionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .continuous_projects(params)
        .subscription.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostContinuousProjectsIdSubscription<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.continuous_projects>['subscription']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.continuous_projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.continuous_projects>['subscription']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.continuous_projects>['subscription']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.continuous_projects>['subscription']['post']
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
  const mutationDefaults = getPostContinuousProjectsIdSubscriptionMutationOptions<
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

export function getDeleteContinuousProjectsIdSubscriptionMutationKey() {
  return ['continuous_projects', '/continuous_projects/{id}/subscription', 'DELETE'] as const
}

export function getDeleteContinuousProjectsIdSubscriptionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.continuous_projects>['subscription']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.continuous_projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.continuous_projects>['subscription']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.continuous_projects>['subscription']['delete']>[0]
      options?: Parameters<
        ReturnType<typeof client.continuous_projects>['subscription']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteContinuousProjectsIdSubscriptionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .continuous_projects(params)
        .subscription.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteContinuousProjectsIdSubscription<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.continuous_projects>['subscription']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.continuous_projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.continuous_projects>['subscription']['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.continuous_projects>['subscription']['delete']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.continuous_projects>['subscription']['delete']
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
  const mutationDefaults = getDeleteContinuousProjectsIdSubscriptionMutationOptions<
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

export function getPutContinuousProjectsIdSubscriptionPaymentMutationKey() {
  return ['continuous_projects', '/continuous_projects/{id}/subscription/payment', 'PUT'] as const
}

export function getPutContinuousProjectsIdSubscriptionPaymentMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.continuous_projects>['subscription']['payment']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.continuous_projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.continuous_projects>['subscription']['payment']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.continuous_projects>['subscription']['payment']['put']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.continuous_projects>['subscription']['payment']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutContinuousProjectsIdSubscriptionPaymentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .continuous_projects(params)
        .subscription.payment.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutContinuousProjectsIdSubscriptionPayment<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.continuous_projects>['subscription']['payment']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.continuous_projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.continuous_projects>['subscription']['payment']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.continuous_projects>['subscription']['payment']['put']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.continuous_projects>['subscription']['payment']['put']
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
  const mutationDefaults = getPutContinuousProjectsIdSubscriptionPaymentMutationOptions<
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

export function getPostContinuousProjectsIdTranslateTargetLanguageMutationKey() {
  return [
    'continuous_projects',
    '/continuous_projects/{id}/translate/{targetLanguage}',
    'POST',
  ] as const
}

export function getPostContinuousProjectsIdTranslateTargetLanguageMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.continuous_projects>['translate']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.continuous_projects>[0],
  params2: Parameters<ReturnType<typeof client.continuous_projects>['translate']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.continuous_projects>['translate']>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.continuous_projects>['translate']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.continuous_projects>['translate']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostContinuousProjectsIdTranslateTargetLanguageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .continuous_projects(params)
        .translate(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostContinuousProjectsIdTranslateTargetLanguage<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.continuous_projects>['translate']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.continuous_projects>[0],
  params2: Parameters<ReturnType<typeof client.continuous_projects>['translate']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.continuous_projects>['translate']>['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.continuous_projects>['translate']>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.continuous_projects>['translate']>['post']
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
  const mutationDefaults = getPostContinuousProjectsIdTranslateTargetLanguageMutationOptions<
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

export function getContinuousProjectsProjectIdDocumentsQueryKey(
  params: Parameters<typeof client.continuous_projects>[0],
  options?: Parameters<ReturnType<typeof client.continuous_projects>['documents']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'continuous_projects',
    '/continuous_projects/{projectId}/documents',
    params,
    keyArgs,
  ] as const
}

export function getContinuousProjectsProjectIdDocumentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.continuous_projects>['documents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.continuous_projects>['documents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.continuous_projects>[0],
  options?: Parameters<ReturnType<typeof client.continuous_projects>['documents']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.continuous_projects>['documents']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getContinuousProjectsProjectIdDocumentsQueryKey>
  >({
    queryKey: getContinuousProjectsProjectIdDocumentsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .continuous_projects(params)
        .documents.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useContinuousProjectsProjectIdDocuments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.continuous_projects>['documents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.continuous_projects>['documents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.continuous_projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.continuous_projects>['documents']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContinuousProjectsProjectIdDocumentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.continuous_projects>['documents']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getContinuousProjectsProjectIdDocumentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseContinuousProjectsProjectIdDocuments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.continuous_projects>['documents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.continuous_projects>['documents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.continuous_projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.continuous_projects>['documents']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContinuousProjectsProjectIdDocumentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.continuous_projects>['documents']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getContinuousProjectsProjectIdDocumentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostContinuousProjectsProjectIdDocumentsMutationKey() {
  return ['continuous_projects', '/continuous_projects/{projectId}/documents', 'POST'] as const
}

export function getPostContinuousProjectsProjectIdDocumentsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.continuous_projects>['documents']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.continuous_projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.continuous_projects>['documents']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.continuous_projects>['documents']['post']>[0]
      options?: Parameters<ReturnType<typeof client.continuous_projects>['documents']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostContinuousProjectsProjectIdDocumentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.continuous_projects(params).documents.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostContinuousProjectsProjectIdDocuments<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.continuous_projects>['documents']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.continuous_projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.continuous_projects>['documents']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.continuous_projects>['documents']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.continuous_projects>['documents']['post']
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
  const mutationDefaults = getPostContinuousProjectsProjectIdDocumentsMutationOptions<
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

export function getPostContinuousProjectsProjectIdDocumentsProgressMutationKey() {
  return [
    'continuous_projects',
    '/continuous_projects/{projectId}/documents/progress',
    'POST',
  ] as const
}

export function getPostContinuousProjectsProjectIdDocumentsProgressMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.continuous_projects>['documents']['progress']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.continuous_projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.continuous_projects>['documents']['progress']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.continuous_projects>['documents']['progress']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.continuous_projects>['documents']['progress']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostContinuousProjectsProjectIdDocumentsProgressMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .continuous_projects(params)
        .documents.progress.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostContinuousProjectsProjectIdDocumentsProgress<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.continuous_projects>['documents']['progress']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.continuous_projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.continuous_projects>['documents']['progress']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.continuous_projects>['documents']['progress']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.continuous_projects>['documents']['progress']['post']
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
  const mutationDefaults = getPostContinuousProjectsProjectIdDocumentsProgressMutationOptions<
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

export function getPostContinuousProjectsProjectIdDocumentsStringsMutationKey() {
  return [
    'continuous_projects',
    '/continuous_projects/{projectId}/documents/strings',
    'POST',
  ] as const
}

export function getPostContinuousProjectsProjectIdDocumentsStringsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.continuous_projects>['documents']['strings']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.continuous_projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.continuous_projects>['documents']['strings']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.continuous_projects>['documents']['strings']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.continuous_projects>['documents']['strings']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostContinuousProjectsProjectIdDocumentsStringsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .continuous_projects(params)
        .documents.strings.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostContinuousProjectsProjectIdDocumentsStrings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.continuous_projects>['documents']['strings']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.continuous_projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.continuous_projects>['documents']['strings']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.continuous_projects>['documents']['strings']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.continuous_projects>['documents']['strings']['post']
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
  const mutationDefaults = getPostContinuousProjectsProjectIdDocumentsStringsMutationOptions<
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

export function getContinuousProjectsProjectIdDocumentsDocumentIdQueryKey(
  params: Parameters<typeof client.continuous_projects>[0],
  params2: Parameters<ReturnType<typeof client.continuous_projects>['documents']>[0],
) {
  return [
    'continuous_projects',
    '/continuous_projects/{projectId}/documents/{documentId}',
    params,
    params2,
  ] as const
}

export function getContinuousProjectsProjectIdDocumentsDocumentIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.continuous_projects>['documents']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.continuous_projects>['documents']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.continuous_projects>[0],
  params2: Parameters<ReturnType<typeof client.continuous_projects>['documents']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.continuous_projects>['documents']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.continuous_projects>['documents']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getContinuousProjectsProjectIdDocumentsDocumentIdQueryKey>
  >({
    queryKey: getContinuousProjectsProjectIdDocumentsDocumentIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .continuous_projects(params)
        .documents(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useContinuousProjectsProjectIdDocumentsDocumentId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.continuous_projects>['documents']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.continuous_projects>['documents']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.continuous_projects>[0],
  params2: Parameters<ReturnType<typeof client.continuous_projects>['documents']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.continuous_projects>['documents']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContinuousProjectsProjectIdDocumentsDocumentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.continuous_projects>['documents']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getContinuousProjectsProjectIdDocumentsDocumentIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseContinuousProjectsProjectIdDocumentsDocumentId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.continuous_projects>['documents']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.continuous_projects>['documents']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.continuous_projects>[0],
  params2: Parameters<ReturnType<typeof client.continuous_projects>['documents']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.continuous_projects>['documents']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContinuousProjectsProjectIdDocumentsDocumentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.continuous_projects>['documents']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getContinuousProjectsProjectIdDocumentsDocumentIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostContinuousProjectsProjectIdDocumentsDocumentIdMutationKey() {
  return [
    'continuous_projects',
    '/continuous_projects/{projectId}/documents/{documentId}',
    'POST',
  ] as const
}

export function getPostContinuousProjectsProjectIdDocumentsDocumentIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.continuous_projects>['documents']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.continuous_projects>[0],
  params2: Parameters<ReturnType<typeof client.continuous_projects>['documents']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.continuous_projects>['documents']>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.continuous_projects>['documents']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.continuous_projects>['documents']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostContinuousProjectsProjectIdDocumentsDocumentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .continuous_projects(params)
        .documents(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostContinuousProjectsProjectIdDocumentsDocumentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.continuous_projects>['documents']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.continuous_projects>[0],
  params2: Parameters<ReturnType<typeof client.continuous_projects>['documents']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.continuous_projects>['documents']>['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.continuous_projects>['documents']>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.continuous_projects>['documents']>['post']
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
  const mutationDefaults = getPostContinuousProjectsProjectIdDocumentsDocumentIdMutationOptions<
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

export function getContinuousProjectsProjectIdDocumentsDocumentIdProgressQueryKey(
  params: Parameters<typeof client.continuous_projects>[0],
  params2: Parameters<ReturnType<typeof client.continuous_projects>['documents']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.continuous_projects>['documents']>['progress']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'continuous_projects',
    '/continuous_projects/{projectId}/documents/{documentId}/progress',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getContinuousProjectsProjectIdDocumentsDocumentIdProgressQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.continuous_projects>['documents']>['progress']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.continuous_projects>['documents']>['progress']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.continuous_projects>[0],
  params2: Parameters<ReturnType<typeof client.continuous_projects>['documents']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.continuous_projects>['documents']>['progress']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.continuous_projects>['documents']>['progress']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getContinuousProjectsProjectIdDocumentsDocumentIdProgressQueryKey>
  >({
    queryKey: getContinuousProjectsProjectIdDocumentsDocumentIdProgressQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .continuous_projects(params)
        .documents(params2)
        .progress.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useContinuousProjectsProjectIdDocumentsDocumentIdProgress<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.continuous_projects>['documents']>['progress']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.continuous_projects>['documents']>['progress']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.continuous_projects>[0],
  params2: Parameters<ReturnType<typeof client.continuous_projects>['documents']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.continuous_projects>['documents']
              >['progress']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContinuousProjectsProjectIdDocumentsDocumentIdProgressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.continuous_projects>['documents']>['progress']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getContinuousProjectsProjectIdDocumentsDocumentIdProgressQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseContinuousProjectsProjectIdDocumentsDocumentIdProgress<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.continuous_projects>['documents']>['progress']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.continuous_projects>['documents']>['progress']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.continuous_projects>[0],
  params2: Parameters<ReturnType<typeof client.continuous_projects>['documents']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.continuous_projects>['documents']
              >['progress']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContinuousProjectsProjectIdDocumentsDocumentIdProgressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.continuous_projects>['documents']>['progress']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getContinuousProjectsProjectIdDocumentsDocumentIdProgressQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getContinuousProjectsProjectIdDocumentsDocumentIdStringsQueryKey(
  params: Parameters<typeof client.continuous_projects>[0],
  params2: Parameters<ReturnType<typeof client.continuous_projects>['documents']>[0],
) {
  return [
    'continuous_projects',
    '/continuous_projects/{projectId}/documents/{documentId}/strings',
    params,
    params2,
  ] as const
}

export function getContinuousProjectsProjectIdDocumentsDocumentIdStringsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.continuous_projects>['documents']>['strings']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.continuous_projects>['documents']>['strings']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.continuous_projects>[0],
  params2: Parameters<ReturnType<typeof client.continuous_projects>['documents']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.continuous_projects>['documents']>['strings']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.continuous_projects>['documents']>['strings']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getContinuousProjectsProjectIdDocumentsDocumentIdStringsQueryKey>
  >({
    queryKey: getContinuousProjectsProjectIdDocumentsDocumentIdStringsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .continuous_projects(params)
        .documents(params2)
        .strings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useContinuousProjectsProjectIdDocumentsDocumentIdStrings<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.continuous_projects>['documents']>['strings']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.continuous_projects>['documents']>['strings']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.continuous_projects>[0],
  params2: Parameters<ReturnType<typeof client.continuous_projects>['documents']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.continuous_projects>['documents']
              >['strings']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContinuousProjectsProjectIdDocumentsDocumentIdStringsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.continuous_projects>['documents']>['strings']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getContinuousProjectsProjectIdDocumentsDocumentIdStringsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseContinuousProjectsProjectIdDocumentsDocumentIdStrings<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.continuous_projects>['documents']>['strings']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.continuous_projects>['documents']>['strings']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.continuous_projects>[0],
  params2: Parameters<ReturnType<typeof client.continuous_projects>['documents']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.continuous_projects>['documents']
              >['strings']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContinuousProjectsProjectIdDocumentsDocumentIdStringsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.continuous_projects>['documents']>['strings']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getContinuousProjectsProjectIdDocumentsDocumentIdStringsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getContinuousProjectsProjectIdInvoicesQueryKey(
  params: Parameters<typeof client.continuous_projects>[0],
) {
  return ['continuous_projects', '/continuous_projects/{projectId}/invoices', params] as const
}

export function getContinuousProjectsProjectIdInvoicesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.continuous_projects>['invoices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.continuous_projects>['invoices']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.continuous_projects>[0],
  options?: Parameters<ReturnType<typeof client.continuous_projects>['invoices']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.continuous_projects>['invoices']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getContinuousProjectsProjectIdInvoicesQueryKey>
  >({
    queryKey: getContinuousProjectsProjectIdInvoicesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .continuous_projects(params)
        .invoices.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useContinuousProjectsProjectIdInvoices<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.continuous_projects>['invoices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.continuous_projects>['invoices']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.continuous_projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.continuous_projects>['invoices']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContinuousProjectsProjectIdInvoicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.continuous_projects>['invoices']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getContinuousProjectsProjectIdInvoicesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseContinuousProjectsProjectIdInvoices<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.continuous_projects>['invoices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.continuous_projects>['invoices']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.continuous_projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.continuous_projects>['invoices']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContinuousProjectsProjectIdInvoicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.continuous_projects>['invoices']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getContinuousProjectsProjectIdInvoicesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getContinuousProjectsProjectIdProgressQueryKey(
  params: Parameters<typeof client.continuous_projects>[0],
  options?: Parameters<ReturnType<typeof client.continuous_projects>['progress']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'continuous_projects',
    '/continuous_projects/{projectId}/progress',
    params,
    keyArgs,
  ] as const
}

export function getContinuousProjectsProjectIdProgressQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.continuous_projects>['progress']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.continuous_projects>['progress']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.continuous_projects>[0],
  options?: Parameters<ReturnType<typeof client.continuous_projects>['progress']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.continuous_projects>['progress']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getContinuousProjectsProjectIdProgressQueryKey>
  >({
    queryKey: getContinuousProjectsProjectIdProgressQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .continuous_projects(params)
        .progress.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useContinuousProjectsProjectIdProgress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.continuous_projects>['progress']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.continuous_projects>['progress']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.continuous_projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.continuous_projects>['progress']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContinuousProjectsProjectIdProgressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.continuous_projects>['progress']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getContinuousProjectsProjectIdProgressQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseContinuousProjectsProjectIdProgress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.continuous_projects>['progress']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.continuous_projects>['progress']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.continuous_projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.continuous_projects>['progress']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContinuousProjectsProjectIdProgressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.continuous_projects>['progress']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getContinuousProjectsProjectIdProgressQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getContinuousProjectsProjectIdStringsQueryKey(
  params: Parameters<typeof client.continuous_projects>[0],
) {
  return ['continuous_projects', '/continuous_projects/{projectId}/strings', params] as const
}

export function getContinuousProjectsProjectIdStringsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.continuous_projects>['strings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.continuous_projects>['strings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.continuous_projects>[0],
  options?: Parameters<ReturnType<typeof client.continuous_projects>['strings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.continuous_projects>['strings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getContinuousProjectsProjectIdStringsQueryKey>
  >({
    queryKey: getContinuousProjectsProjectIdStringsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .continuous_projects(params)
        .strings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useContinuousProjectsProjectIdStrings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.continuous_projects>['strings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.continuous_projects>['strings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.continuous_projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.continuous_projects>['strings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContinuousProjectsProjectIdStringsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.continuous_projects>['strings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getContinuousProjectsProjectIdStringsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseContinuousProjectsProjectIdStrings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.continuous_projects>['strings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.continuous_projects>['strings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.continuous_projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.continuous_projects>['strings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContinuousProjectsProjectIdStringsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.continuous_projects>['strings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getContinuousProjectsProjectIdStringsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getContinuousProjectsProjectIdStringsCachedQueryKey(
  params: Parameters<typeof client.continuous_projects>[0],
  options?: Parameters<
    ReturnType<typeof client.continuous_projects>['strings']['cached']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'continuous_projects',
    '/continuous_projects/{projectId}/strings/cached',
    params,
    keyArgs,
  ] as const
}

export function getContinuousProjectsProjectIdStringsCachedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.continuous_projects>['strings']['cached']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.continuous_projects>['strings']['cached']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.continuous_projects>[0],
  options?: Parameters<
    ReturnType<typeof client.continuous_projects>['strings']['cached']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.continuous_projects>['strings']['cached']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getContinuousProjectsProjectIdStringsCachedQueryKey>
  >({
    queryKey: getContinuousProjectsProjectIdStringsCachedQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .continuous_projects(params)
        .strings.cached.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useContinuousProjectsProjectIdStringsCached<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.continuous_projects>['strings']['cached']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.continuous_projects>['strings']['cached']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.continuous_projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.continuous_projects>['strings']['cached']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContinuousProjectsProjectIdStringsCachedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.continuous_projects>['strings']['cached']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getContinuousProjectsProjectIdStringsCachedQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseContinuousProjectsProjectIdStringsCached<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.continuous_projects>['strings']['cached']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.continuous_projects>['strings']['cached']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.continuous_projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.continuous_projects>['strings']['cached']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContinuousProjectsProjectIdStringsCachedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.continuous_projects>['strings']['cached']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getContinuousProjectsProjectIdStringsCachedQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteContinuousProjectsProjectIdStringsCachedMutationKey() {
  return [
    'continuous_projects',
    '/continuous_projects/{projectId}/strings/cached',
    'DELETE',
  ] as const
}

export function getDeleteContinuousProjectsProjectIdStringsCachedMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.continuous_projects>['strings']['cached']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.continuous_projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.continuous_projects>['strings']['cached']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.continuous_projects>['strings']['cached']['delete']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.continuous_projects>['strings']['cached']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteContinuousProjectsProjectIdStringsCachedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .continuous_projects(params)
        .strings.cached.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteContinuousProjectsProjectIdStringsCached<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.continuous_projects>['strings']['cached']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.continuous_projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.continuous_projects>['strings']['cached']['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.continuous_projects>['strings']['cached']['delete']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.continuous_projects>['strings']['cached']['delete']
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
  const mutationDefaults = getDeleteContinuousProjectsProjectIdStringsCachedMutationOptions<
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

export function getPostContinuousProjectsProjectIdStringsRecacheTmsMutationKey() {
  return [
    'continuous_projects',
    '/continuous_projects/{projectId}/strings/recache-tms',
    'POST',
  ] as const
}

export function getPostContinuousProjectsProjectIdStringsRecacheTmsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.continuous_projects>['strings']['recache-tms']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.continuous_projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.continuous_projects>['strings']['recache-tms']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.continuous_projects>['strings']['recache-tms']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.continuous_projects>['strings']['recache-tms']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostContinuousProjectsProjectIdStringsRecacheTmsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .continuous_projects(params)
        .strings['recache-tms'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostContinuousProjectsProjectIdStringsRecacheTms<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.continuous_projects>['strings']['recache-tms']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.continuous_projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.continuous_projects>['strings']['recache-tms']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.continuous_projects>['strings']['recache-tms']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.continuous_projects>['strings']['recache-tms']['post']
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
  const mutationDefaults = getPostContinuousProjectsProjectIdStringsRecacheTmsMutationOptions<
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

export function getContinuousProjectsProjectIdWidgetsQueryKey(
  params: Parameters<typeof client.continuous_projects>[0],
) {
  return ['continuous_projects', '/continuous_projects/{projectId}/widgets', params] as const
}

export function getContinuousProjectsProjectIdWidgetsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.continuous_projects>['widgets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.continuous_projects>['widgets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.continuous_projects>[0],
  options?: Parameters<ReturnType<typeof client.continuous_projects>['widgets']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.continuous_projects>['widgets']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getContinuousProjectsProjectIdWidgetsQueryKey>
  >({
    queryKey: getContinuousProjectsProjectIdWidgetsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .continuous_projects(params)
        .widgets.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useContinuousProjectsProjectIdWidgets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.continuous_projects>['widgets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.continuous_projects>['widgets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.continuous_projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.continuous_projects>['widgets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContinuousProjectsProjectIdWidgetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.continuous_projects>['widgets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getContinuousProjectsProjectIdWidgetsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseContinuousProjectsProjectIdWidgets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.continuous_projects>['widgets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.continuous_projects>['widgets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.continuous_projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.continuous_projects>['widgets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContinuousProjectsProjectIdWidgetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.continuous_projects>['widgets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getContinuousProjectsProjectIdWidgetsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostContinuousProjectsProjectIdWidgetsMutationKey() {
  return ['continuous_projects', '/continuous_projects/{projectId}/widgets', 'POST'] as const
}

export function getPostContinuousProjectsProjectIdWidgetsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.continuous_projects>['widgets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.continuous_projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.continuous_projects>['widgets']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.continuous_projects>['widgets']['post']>[0]
      options?: Parameters<ReturnType<typeof client.continuous_projects>['widgets']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostContinuousProjectsProjectIdWidgetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.continuous_projects(params).widgets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostContinuousProjectsProjectIdWidgets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.continuous_projects>['widgets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.continuous_projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.continuous_projects>['widgets']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.continuous_projects>['widgets']['post']>[0]
          options?: Parameters<ReturnType<typeof client.continuous_projects>['widgets']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostContinuousProjectsProjectIdWidgetsMutationOptions<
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

export function getContinuousProjectsProjectIdWidgetsWidgetIdQueryKey(
  params: Parameters<typeof client.continuous_projects>[0],
  params2: Parameters<ReturnType<typeof client.continuous_projects>['widgets']>[0],
) {
  return [
    'continuous_projects',
    '/continuous_projects/{projectId}/widgets/{widgetId}',
    params,
    params2,
  ] as const
}

export function getContinuousProjectsProjectIdWidgetsWidgetIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.continuous_projects>['widgets']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.continuous_projects>['widgets']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.continuous_projects>[0],
  params2: Parameters<ReturnType<typeof client.continuous_projects>['widgets']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.continuous_projects>['widgets']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.continuous_projects>['widgets']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getContinuousProjectsProjectIdWidgetsWidgetIdQueryKey>
  >({
    queryKey: getContinuousProjectsProjectIdWidgetsWidgetIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .continuous_projects(params)
        .widgets(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useContinuousProjectsProjectIdWidgetsWidgetId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.continuous_projects>['widgets']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.continuous_projects>['widgets']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.continuous_projects>[0],
  params2: Parameters<ReturnType<typeof client.continuous_projects>['widgets']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.continuous_projects>['widgets']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContinuousProjectsProjectIdWidgetsWidgetIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.continuous_projects>['widgets']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getContinuousProjectsProjectIdWidgetsWidgetIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseContinuousProjectsProjectIdWidgetsWidgetId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.continuous_projects>['widgets']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.continuous_projects>['widgets']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.continuous_projects>[0],
  params2: Parameters<ReturnType<typeof client.continuous_projects>['widgets']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.continuous_projects>['widgets']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getContinuousProjectsProjectIdWidgetsWidgetIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.continuous_projects>['widgets']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getContinuousProjectsProjectIdWidgetsWidgetIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostContinuousProjectsProjectIdWidgetsWidgetIdMutationKey() {
  return [
    'continuous_projects',
    '/continuous_projects/{projectId}/widgets/{widgetId}',
    'POST',
  ] as const
}

export function getPostContinuousProjectsProjectIdWidgetsWidgetIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.continuous_projects>['widgets']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.continuous_projects>[0],
  params2: Parameters<ReturnType<typeof client.continuous_projects>['widgets']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.continuous_projects>['widgets']>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.continuous_projects>['widgets']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.continuous_projects>['widgets']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostContinuousProjectsProjectIdWidgetsWidgetIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .continuous_projects(params)
        .widgets(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostContinuousProjectsProjectIdWidgetsWidgetId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.continuous_projects>['widgets']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.continuous_projects>[0],
  params2: Parameters<ReturnType<typeof client.continuous_projects>['widgets']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.continuous_projects>['widgets']>['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.continuous_projects>['widgets']>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.continuous_projects>['widgets']>['post']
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
  const mutationDefaults = getPostContinuousProjectsProjectIdWidgetsWidgetIdMutationOptions<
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

export function getDeleteContinuousProjectsProjectIdWidgetsWidgetIdMutationKey() {
  return [
    'continuous_projects',
    '/continuous_projects/{projectId}/widgets/{widgetId}',
    'DELETE',
  ] as const
}

export function getDeleteContinuousProjectsProjectIdWidgetsWidgetIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.continuous_projects>['widgets']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.continuous_projects>[0],
  params2: Parameters<ReturnType<typeof client.continuous_projects>['widgets']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.continuous_projects>['widgets']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.continuous_projects>['widgets']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.continuous_projects>['widgets']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteContinuousProjectsProjectIdWidgetsWidgetIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .continuous_projects(params)
        .widgets(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteContinuousProjectsProjectIdWidgetsWidgetId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.continuous_projects>['widgets']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.continuous_projects>[0],
  params2: Parameters<ReturnType<typeof client.continuous_projects>['widgets']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.continuous_projects>['widgets']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.continuous_projects>['widgets']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.continuous_projects>['widgets']>['delete']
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
  const mutationDefaults = getDeleteContinuousProjectsProjectIdWidgetsWidgetIdMutationOptions<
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

export function getPostContinuousProjectsProjectIdWidgetsWidgetIdResetTokenMutationKey() {
  return [
    'continuous_projects',
    '/continuous_projects/{projectId}/widgets/{widgetId}/reset-token',
    'POST',
  ] as const
}

export function getPostContinuousProjectsProjectIdWidgetsWidgetIdResetTokenMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.continuous_projects>['widgets']>['reset-token']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.continuous_projects>[0],
  params2: Parameters<ReturnType<typeof client.continuous_projects>['widgets']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.continuous_projects>['widgets']
          >['reset-token']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.continuous_projects>['widgets']>['reset-token']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.continuous_projects>['widgets']>['reset-token']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostContinuousProjectsProjectIdWidgetsWidgetIdResetTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .continuous_projects(params)
        .widgets(params2)
        ['reset-token'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostContinuousProjectsProjectIdWidgetsWidgetIdResetToken<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.continuous_projects>['widgets']>['reset-token']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.continuous_projects>[0],
  params2: Parameters<ReturnType<typeof client.continuous_projects>['widgets']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.continuous_projects>['widgets']
              >['reset-token']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<typeof client.continuous_projects>['widgets']
            >['reset-token']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.continuous_projects>['widgets']
            >['reset-token']['post']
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
    getPostContinuousProjectsProjectIdWidgetsWidgetIdResetTokenMutationOptions<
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

export function getCorporateQueryKey() {
  return ['corporate', '/corporate'] as const
}

export function getCorporateQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.corporate.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.corporate.get>>['error'], null>,
>(options?: Parameters<typeof client.corporate.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.corporate.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCorporateQueryKey>
  >({
    queryKey: getCorporateQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.corporate.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCorporate<
  TData = Extract<Awaited<ReturnType<typeof client.corporate.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.corporate.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.corporate.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCorporateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.corporate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCorporateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCorporate<
  TData = Extract<Awaited<ReturnType<typeof client.corporate.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.corporate.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.corporate.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCorporateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.corporate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCorporateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCorporatePermissionsQueryKey() {
  return ['corporate', '/corporate/permissions'] as const
}

export function getCorporatePermissionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.corporate.permissions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.corporate.permissions.get>>['error'], null>,
>(options?: Parameters<typeof client.corporate.permissions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.corporate.permissions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCorporatePermissionsQueryKey>
  >({
    queryKey: getCorporatePermissionsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.corporate.permissions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCorporatePermissions<
  TData = Extract<
    Awaited<ReturnType<typeof client.corporate.permissions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.corporate.permissions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.corporate.permissions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCorporatePermissionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.corporate.permissions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCorporatePermissionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCorporatePermissions<
  TData = Extract<
    Awaited<ReturnType<typeof client.corporate.permissions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.corporate.permissions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.corporate.permissions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCorporatePermissionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.corporate.permissions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCorporatePermissionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCorporateUserGroupsQueryKey() {
  return ['corporate', '/corporate/user-groups'] as const
}

export function getCorporateUserGroupsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.corporate)['user-groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.corporate)['user-groups']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.corporate)['user-groups']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.corporate)['user-groups']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCorporateUserGroupsQueryKey>
  >({
    queryKey: getCorporateUserGroupsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.corporate['user-groups'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCorporateUserGroups<
  TData = Extract<
    Awaited<ReturnType<(typeof client.corporate)['user-groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.corporate)['user-groups']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.corporate)['user-groups']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCorporateUserGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.corporate)['user-groups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCorporateUserGroupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCorporateUserGroups<
  TData = Extract<
    Awaited<ReturnType<(typeof client.corporate)['user-groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.corporate)['user-groups']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.corporate)['user-groups']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCorporateUserGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.corporate)['user-groups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCorporateUserGroupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostCorporateUserGroupsMutationKey() {
  return ['corporate', '/corporate/user-groups', 'POST'] as const
}

export function getPostCorporateUserGroupsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.corporate)['user-groups']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.corporate)['user-groups']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.corporate)['user-groups']['post']>[0]
      options?: Parameters<(typeof client.corporate)['user-groups']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCorporateUserGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.corporate['user-groups'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCorporateUserGroups<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.corporate)['user-groups']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.corporate)['user-groups']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.corporate)['user-groups']['post']>[0]
          options?: Parameters<(typeof client.corporate)['user-groups']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCorporateUserGroupsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCorporateUsersQueryKey() {
  return ['corporate', '/corporate/users'] as const
}

export function getCorporateUsersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.corporate.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.corporate.users.get>>['error'], null>,
>(options?: Parameters<typeof client.corporate.users.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.corporate.users.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCorporateUsersQueryKey>
  >({
    queryKey: getCorporateUsersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.corporate.users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCorporateUsers<
  TData = Extract<Awaited<ReturnType<typeof client.corporate.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.corporate.users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.corporate.users.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCorporateUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.corporate.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCorporateUsersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCorporateUsers<
  TData = Extract<Awaited<ReturnType<typeof client.corporate.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.corporate.users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.corporate.users.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCorporateUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.corporate.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCorporateUsersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostCorporateUsersMutationKey() {
  return ['corporate', '/corporate/users', 'POST'] as const
}

export function getPostCorporateUsersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.corporate.users.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.corporate.users.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.corporate.users.post>[0]
      options?: Parameters<typeof client.corporate.users.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCorporateUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.corporate.users.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCorporateUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.corporate.users.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.corporate.users.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.corporate.users.post>[0]
          options?: Parameters<typeof client.corporate.users.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCorporateUsersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCorporatesAllQueryKey() {
  return ['corporates', '/corporates/all'] as const
}

export function getCorporatesAllQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.corporates.all.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.corporates.all.get>>['error'], null>,
>(options?: Parameters<typeof client.corporates.all.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.corporates.all.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCorporatesAllQueryKey>
  >({
    queryKey: getCorporatesAllQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.corporates.all.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCorporatesAll<
  TData = Extract<Awaited<ReturnType<typeof client.corporates.all.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.corporates.all.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.corporates.all.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCorporatesAllQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.corporates.all.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCorporatesAllQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCorporatesAll<
  TData = Extract<Awaited<ReturnType<typeof client.corporates.all.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.corporates.all.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.corporates.all.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCorporatesAllQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.corporates.all.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCorporatesAllQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCorporatesCorporateIdQueryKey(params: Parameters<typeof client.corporates>[0]) {
  return ['corporates', '/corporates/{corporateId}', params] as const
}

export function getCorporatesCorporateIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.corporates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.corporates>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.corporates>[0],
  options?: Parameters<ReturnType<typeof client.corporates>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.corporates>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCorporatesCorporateIdQueryKey>
  >({
    queryKey: getCorporatesCorporateIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .corporates(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCorporatesCorporateId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.corporates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.corporates>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.corporates>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.corporates>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCorporatesCorporateIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.corporates>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCorporatesCorporateIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCorporatesCorporateId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.corporates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.corporates>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.corporates>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.corporates>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCorporatesCorporateIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.corporates>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCorporatesCorporateIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCorporatesCorporateIdPermissionsQueryKey(
  params: Parameters<typeof client.corporates>[0],
) {
  return ['corporates', '/corporates/{corporateId}/permissions', params] as const
}

export function getCorporatesCorporateIdPermissionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.corporates>['permissions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.corporates>['permissions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.corporates>[0],
  options?: Parameters<ReturnType<typeof client.corporates>['permissions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.corporates>['permissions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCorporatesCorporateIdPermissionsQueryKey>
  >({
    queryKey: getCorporatesCorporateIdPermissionsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .corporates(params)
        .permissions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCorporatesCorporateIdPermissions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.corporates>['permissions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.corporates>['permissions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.corporates>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.corporates>['permissions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCorporatesCorporateIdPermissionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.corporates>['permissions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCorporatesCorporateIdPermissionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCorporatesCorporateIdPermissions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.corporates>['permissions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.corporates>['permissions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.corporates>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.corporates>['permissions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCorporatesCorporateIdPermissionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.corporates>['permissions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCorporatesCorporateIdPermissionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCorporatesCorporateIdUserGroupsQueryKey(
  params: Parameters<typeof client.corporates>[0],
) {
  return ['corporates', '/corporates/{corporateId}/user-groups', params] as const
}

export function getCorporatesCorporateIdUserGroupsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.corporates>['user-groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.corporates>['user-groups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.corporates>[0],
  options?: Parameters<ReturnType<typeof client.corporates>['user-groups']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.corporates>['user-groups']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCorporatesCorporateIdUserGroupsQueryKey>
  >({
    queryKey: getCorporatesCorporateIdUserGroupsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .corporates(params)
        ['user-groups'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCorporatesCorporateIdUserGroups<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.corporates>['user-groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.corporates>['user-groups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.corporates>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.corporates>['user-groups']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCorporatesCorporateIdUserGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.corporates>['user-groups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCorporatesCorporateIdUserGroupsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCorporatesCorporateIdUserGroups<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.corporates>['user-groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.corporates>['user-groups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.corporates>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.corporates>['user-groups']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCorporatesCorporateIdUserGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.corporates>['user-groups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCorporatesCorporateIdUserGroupsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostCorporatesCorporateIdUserGroupsMutationKey() {
  return ['corporates', '/corporates/{corporateId}/user-groups', 'POST'] as const
}

export function getPostCorporatesCorporateIdUserGroupsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.corporates>['user-groups']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.corporates>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.corporates>['user-groups']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.corporates>['user-groups']['post']>[0]
      options?: Parameters<ReturnType<typeof client.corporates>['user-groups']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCorporatesCorporateIdUserGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.corporates(params)['user-groups'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCorporatesCorporateIdUserGroups<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.corporates>['user-groups']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.corporates>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.corporates>['user-groups']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.corporates>['user-groups']['post']>[0]
          options?: Parameters<ReturnType<typeof client.corporates>['user-groups']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCorporatesCorporateIdUserGroupsMutationOptions<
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

export function getCorporatesCorporateIdUsersQueryKey(
  params: Parameters<typeof client.corporates>[0],
) {
  return ['corporates', '/corporates/{corporateId}/users', params] as const
}

export function getCorporatesCorporateIdUsersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.corporates>['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.corporates>['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.corporates>[0],
  options?: Parameters<ReturnType<typeof client.corporates>['users']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.corporates>['users']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCorporatesCorporateIdUsersQueryKey>
  >({
    queryKey: getCorporatesCorporateIdUsersQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .corporates(params)
        .users.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCorporatesCorporateIdUsers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.corporates>['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.corporates>['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.corporates>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.corporates>['users']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCorporatesCorporateIdUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.corporates>['users']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCorporatesCorporateIdUsersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCorporatesCorporateIdUsers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.corporates>['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.corporates>['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.corporates>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.corporates>['users']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCorporatesCorporateIdUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.corporates>['users']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCorporatesCorporateIdUsersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteDeleteAccountMutationKey() {
  return ['delete-account', '/delete-account', 'DELETE'] as const
}

export function getDeleteDeleteAccountMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['delete-account']['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['delete-account']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['delete-account']['delete']>[0]
      options?: Parameters<(typeof client)['delete-account']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDeleteAccountMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['delete-account'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDeleteAccount<
  TError = Exclude<Awaited<ReturnType<(typeof client)['delete-account']['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['delete-account']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client)['delete-account']['delete']>[0]
          options?: Parameters<(typeof client)['delete-account']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteDeleteAccountMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDocumentsQueryKey(options?: Parameters<typeof client.documents.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['documents', '/documents', keyArgs] as const
}

export function getDocumentsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.documents.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.documents.get>>['error'], null>,
>(options?: Parameters<typeof client.documents.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.documents.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDocumentsQueryKey>
  >({
    queryKey: getDocumentsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.documents.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDocuments<
  TData = Extract<Awaited<ReturnType<typeof client.documents.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.documents.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.documents.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDocumentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.documents.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDocumentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDocuments<
  TData = Extract<Awaited<ReturnType<typeof client.documents.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.documents.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.documents.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDocumentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.documents.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDocumentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDocumentsSubjectsQueryKey() {
  return ['documents', '/documents/subjects'] as const
}

export function getDocumentsSubjectsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.documents.subjects.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.documents.subjects.get>>['error'], null>,
>(options?: Parameters<typeof client.documents.subjects.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.documents.subjects.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDocumentsSubjectsQueryKey>
  >({
    queryKey: getDocumentsSubjectsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.documents.subjects.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDocumentsSubjects<
  TData = Extract<
    Awaited<ReturnType<typeof client.documents.subjects.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.documents.subjects.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.documents.subjects.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDocumentsSubjectsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.documents.subjects.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDocumentsSubjectsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDocumentsSubjects<
  TData = Extract<
    Awaited<ReturnType<typeof client.documents.subjects.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.documents.subjects.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.documents.subjects.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDocumentsSubjectsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.documents.subjects.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDocumentsSubjectsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDocumentsDocumentIdQueryKey(params: Parameters<typeof client.documents>[0]) {
  return ['documents', '/documents/{documentId}', params] as const
}

export function getDocumentsDocumentIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.documents>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.documents>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.documents>[0],
  options?: Parameters<ReturnType<typeof client.documents>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.documents>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDocumentsDocumentIdQueryKey>
  >({
    queryKey: getDocumentsDocumentIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .documents(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDocumentsDocumentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.documents>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.documents>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.documents>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.documents>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDocumentsDocumentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.documents>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDocumentsDocumentIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDocumentsDocumentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.documents>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.documents>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.documents>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.documents>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDocumentsDocumentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.documents>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDocumentsDocumentIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDocumentsDocumentIdProgressQueryKey(
  params: Parameters<typeof client.documents>[0],
) {
  return ['documents', '/documents/{documentId}/progress', params] as const
}

export function getDocumentsDocumentIdProgressQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.documents>['progress']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.documents>['progress']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.documents>[0],
  options?: Parameters<ReturnType<typeof client.documents>['progress']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.documents>['progress']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDocumentsDocumentIdProgressQueryKey>
  >({
    queryKey: getDocumentsDocumentIdProgressQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .documents(params)
        .progress.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDocumentsDocumentIdProgress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.documents>['progress']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.documents>['progress']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.documents>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.documents>['progress']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDocumentsDocumentIdProgressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.documents>['progress']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDocumentsDocumentIdProgressQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDocumentsDocumentIdProgress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.documents>['progress']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.documents>['progress']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.documents>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.documents>['progress']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDocumentsDocumentIdProgressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.documents>['progress']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDocumentsDocumentIdProgressQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostDocumentsDocumentIdRegeneratePreviewMutationKey() {
  return ['documents', '/documents/{documentId}/regenerate_preview', 'POST'] as const
}

export function getPostDocumentsDocumentIdRegeneratePreviewMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.documents>['regenerate_preview']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.documents>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.documents>['regenerate_preview']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.documents>['regenerate_preview']['post']>[0]
      options?: Parameters<ReturnType<typeof client.documents>['regenerate_preview']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDocumentsDocumentIdRegeneratePreviewMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.documents(params).regenerate_preview.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDocumentsDocumentIdRegeneratePreview<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.documents>['regenerate_preview']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.documents>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.documents>['regenerate_preview']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.documents>['regenerate_preview']['post']>[0]
          options?: Parameters<ReturnType<typeof client.documents>['regenerate_preview']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDocumentsDocumentIdRegeneratePreviewMutationOptions<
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

export function getDocumentsDocumentIdSimilarsQueryKey(
  params: Parameters<typeof client.documents>[0],
  options?: Parameters<ReturnType<typeof client.documents>['similars']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['documents', '/documents/{documentId}/similars', params, keyArgs] as const
}

export function getDocumentsDocumentIdSimilarsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.documents>['similars']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.documents>['similars']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.documents>[0],
  options?: Parameters<ReturnType<typeof client.documents>['similars']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.documents>['similars']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDocumentsDocumentIdSimilarsQueryKey>
  >({
    queryKey: getDocumentsDocumentIdSimilarsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .documents(params)
        .similars.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDocumentsDocumentIdSimilars<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.documents>['similars']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.documents>['similars']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.documents>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.documents>['similars']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDocumentsDocumentIdSimilarsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.documents>['similars']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDocumentsDocumentIdSimilarsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDocumentsDocumentIdSimilars<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.documents>['similars']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.documents>['similars']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.documents>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.documents>['similars']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDocumentsDocumentIdSimilarsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.documents>['similars']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDocumentsDocumentIdSimilarsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostDocumentsDocumentIdUseAsDraftMutationKey() {
  return ['documents', '/documents/{documentId}/use_as_draft', 'POST'] as const
}

export function getPostDocumentsDocumentIdUseAsDraftMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.documents>['use_as_draft']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.documents>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.documents>['use_as_draft']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.documents>['use_as_draft']['post']>[0]
      options?: Parameters<ReturnType<typeof client.documents>['use_as_draft']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDocumentsDocumentIdUseAsDraftMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.documents(params).use_as_draft.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDocumentsDocumentIdUseAsDraft<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.documents>['use_as_draft']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.documents>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.documents>['use_as_draft']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.documents>['use_as_draft']['post']>[0]
          options?: Parameters<ReturnType<typeof client.documents>['use_as_draft']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDocumentsDocumentIdUseAsDraftMutationOptions<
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

export function getPostDocumentsDocumentIdUseAsRegularMutationKey() {
  return ['documents', '/documents/{documentId}/use_as_regular', 'POST'] as const
}

export function getPostDocumentsDocumentIdUseAsRegularMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.documents>['use_as_regular']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.documents>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.documents>['use_as_regular']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.documents>['use_as_regular']['post']>[0]
      options?: Parameters<ReturnType<typeof client.documents>['use_as_regular']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDocumentsDocumentIdUseAsRegularMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.documents(params).use_as_regular.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDocumentsDocumentIdUseAsRegular<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.documents>['use_as_regular']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.documents>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.documents>['use_as_regular']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.documents>['use_as_regular']['post']>[0]
          options?: Parameters<ReturnType<typeof client.documents>['use_as_regular']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDocumentsDocumentIdUseAsRegularMutationOptions<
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

export function getPostDowngradeProofreaderMutationKey() {
  return ['downgrade-proofreader', '/downgrade-proofreader', 'POST'] as const
}

export function getPostDowngradeProofreaderMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['downgrade-proofreader']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['downgrade-proofreader']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['downgrade-proofreader']['post']>[0]
      options?: Parameters<(typeof client)['downgrade-proofreader']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDowngradeProofreaderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['downgrade-proofreader'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDowngradeProofreader<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['downgrade-proofreader']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['downgrade-proofreader']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client)['downgrade-proofreader']['post']>[0]
          options?: Parameters<(typeof client)['downgrade-proofreader']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDowngradeProofreaderMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getEarningsQueryKey() {
  return ['earnings', '/earnings'] as const
}

export function getEarningsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.earnings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.earnings.get>>['error'], null>,
>(options?: Parameters<typeof client.earnings.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.earnings.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEarningsQueryKey>
  >({
    queryKey: getEarningsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.earnings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEarnings<
  TData = Extract<Awaited<ReturnType<typeof client.earnings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.earnings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.earnings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEarningsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.earnings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEarningsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEarnings<
  TData = Extract<Awaited<ReturnType<typeof client.earnings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.earnings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.earnings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEarningsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.earnings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEarningsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getFormatsQueryKey() {
  return ['formats', '/formats'] as const
}

export function getFormatsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.formats.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.formats.get>>['error'], null>,
>(options?: Parameters<typeof client.formats.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.formats.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFormatsQueryKey>
  >({
    queryKey: getFormatsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.formats.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFormats<
  TData = Extract<Awaited<ReturnType<typeof client.formats.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.formats.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.formats.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFormatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.formats.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFormatsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFormats<
  TData = Extract<Awaited<ReturnType<typeof client.formats.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.formats.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.formats.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFormatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.formats.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFormatsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostFreezeAccountMutationKey() {
  return ['freeze-account', '/freeze-account', 'POST'] as const
}

export function getPostFreezeAccountMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['freeze-account']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['freeze-account']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['freeze-account']['post']>[0]
      options?: Parameters<(typeof client)['freeze-account']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFreezeAccountMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['freeze-account'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFreezeAccount<
  TError = Exclude<Awaited<ReturnType<(typeof client)['freeze-account']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['freeze-account']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client)['freeze-account']['post']>[0]
          options?: Parameters<(typeof client)['freeze-account']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFreezeAccountMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getGlossaryQueryKey() {
  return ['glossary', '/glossary'] as const
}

export function getGlossaryQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.glossary.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.glossary.get>>['error'], null>,
>(options?: Parameters<typeof client.glossary.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.glossary.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGlossaryQueryKey>
  >({
    queryKey: getGlossaryQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.glossary.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useGlossary<
  TData = Extract<Awaited<ReturnType<typeof client.glossary.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.glossary.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.glossary.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGlossaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.glossary.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getGlossaryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGlossary<
  TData = Extract<Awaited<ReturnType<typeof client.glossary.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.glossary.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.glossary.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGlossaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.glossary.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getGlossaryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostGlossaryMutationKey() {
  return ['glossary', '/glossary', 'POST'] as const
}

export function getPostGlossaryMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.glossary.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.glossary.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.glossary.post>[0]
      options?: Parameters<typeof client.glossary.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGlossaryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.glossary.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGlossary<
  TError = Exclude<Awaited<ReturnType<typeof client.glossary.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.glossary.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.glossary.post>[0]
          options?: Parameters<typeof client.glossary.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostGlossaryMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getIntegrationsTokenQueryKey() {
  return ['integrations', '/integrations/token'] as const
}

export function getIntegrationsTokenQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.integrations.token.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.integrations.token.get>>['error'], null>,
>(options?: Parameters<typeof client.integrations.token.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.integrations.token.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIntegrationsTokenQueryKey>
  >({
    queryKey: getIntegrationsTokenQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.integrations.token.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useIntegrationsToken<
  TData = Extract<
    Awaited<ReturnType<typeof client.integrations.token.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.integrations.token.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.integrations.token.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIntegrationsTokenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.integrations.token.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getIntegrationsTokenQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseIntegrationsToken<
  TData = Extract<
    Awaited<ReturnType<typeof client.integrations.token.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.integrations.token.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.integrations.token.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIntegrationsTokenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.integrations.token.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getIntegrationsTokenQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostInvitationVendorsMutationKey() {
  return ['invitation', '/invitation/vendors', 'POST'] as const
}

export function getPostInvitationVendorsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.invitation.vendors.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.invitation.vendors.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.invitation.vendors.post>[0]
      options?: Parameters<typeof client.invitation.vendors.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInvitationVendorsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.invitation.vendors.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostInvitationVendors<
  TError = Exclude<Awaited<ReturnType<typeof client.invitation.vendors.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.invitation.vendors.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.invitation.vendors.post>[0]
          options?: Parameters<typeof client.invitation.vendors.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostInvitationVendorsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getLanguagesQueryKey() {
  return ['languages', '/languages'] as const
}

export function getLanguagesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.languages.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.languages.get>>['error'], null>,
>(options?: Parameters<typeof client.languages.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.languages.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLanguagesQueryKey>
  >({
    queryKey: getLanguagesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.languages.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useLanguages<
  TData = Extract<Awaited<ReturnType<typeof client.languages.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.languages.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.languages.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLanguagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.languages.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getLanguagesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseLanguages<
  TData = Extract<Awaited<ReturnType<typeof client.languages.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.languages.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.languages.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLanguagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.languages.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getLanguagesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostLocationMutationKey() {
  return ['location', '/location', 'POST'] as const
}

export function getPostLocationMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.location.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.location.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.location.post>[0]
      options?: Parameters<typeof client.location.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLocationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.location.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLocation<
  TError = Exclude<Awaited<ReturnType<typeof client.location.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.location.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.location.post>[0]
          options?: Parameters<typeof client.location.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostLocationMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostMakeProofreaderMutationKey() {
  return ['make-proofreader', '/make-proofreader', 'POST'] as const
}

export function getPostMakeProofreaderMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['make-proofreader']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['make-proofreader']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['make-proofreader']['post']>[0]
      options?: Parameters<(typeof client)['make-proofreader']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMakeProofreaderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['make-proofreader'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMakeProofreader<
  TError = Exclude<Awaited<ReturnType<(typeof client)['make-proofreader']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['make-proofreader']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client)['make-proofreader']['post']>[0]
          options?: Parameters<(typeof client)['make-proofreader']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMakeProofreaderMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMeQueryKey() {
  return ['me', '/me'] as const
}

export function getMeQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.get>>['error'], null>,
>(options?: Parameters<typeof client.me.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMeQueryKey>
  >({
    queryKey: getMeQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.me.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMe<
  TData = Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMe<
  TData = Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostMeMutationKey() {
  return ['me', '/me', 'POST'] as const
}

export function getPostMeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.me.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.me.post>>, { error: null }>['data'],
    TError,
    { body: Parameters<typeof client.me.post>[0]; options?: Parameters<typeof client.me.post>[1] },
    TOnMutateResult
  >({
    mutationKey: getPostMeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.me.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMe<
  TError = Exclude<Awaited<ReturnType<typeof client.me.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.me.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.me.post>[0]
          options?: Parameters<typeof client.me.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostMlDeliveryPredictionMutationKey() {
  return ['ml', '/ml/delivery-prediction', 'POST'] as const
}

export function getPostMlDeliveryPredictionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ml)['delivery-prediction']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.ml)['delivery-prediction']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.ml)['delivery-prediction']['post']>[0]
      options?: Parameters<(typeof client.ml)['delivery-prediction']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMlDeliveryPredictionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ml['delivery-prediction'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMlDeliveryPrediction<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ml)['delivery-prediction']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.ml)['delivery-prediction']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.ml)['delivery-prediction']['post']>[0]
          options?: Parameters<(typeof client.ml)['delivery-prediction']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMlDeliveryPredictionMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostNotificationsSubscribeMutationKey() {
  return ['notifications', '/notifications/subscribe', 'POST'] as const
}

export function getPostNotificationsSubscribeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.notifications.subscribe.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.notifications.subscribe.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.notifications.subscribe.post>[0]
      options?: Parameters<typeof client.notifications.subscribe.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNotificationsSubscribeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.notifications.subscribe.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNotificationsSubscribe<
  TError = Exclude<Awaited<ReturnType<typeof client.notifications.subscribe.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.notifications.subscribe.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.notifications.subscribe.post>[0]
          options?: Parameters<typeof client.notifications.subscribe.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostNotificationsSubscribeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostNotificationsUnsubscribeMutationKey() {
  return ['notifications', '/notifications/unsubscribe', 'POST'] as const
}

export function getPostNotificationsUnsubscribeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.notifications.unsubscribe.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.notifications.unsubscribe.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.notifications.unsubscribe.post>[0]
      options?: Parameters<typeof client.notifications.unsubscribe.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNotificationsUnsubscribeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.notifications.unsubscribe.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNotificationsUnsubscribe<
  TError = Exclude<
    Awaited<ReturnType<typeof client.notifications.unsubscribe.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.notifications.unsubscribe.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.notifications.unsubscribe.post>[0]
          options?: Parameters<typeof client.notifications.unsubscribe.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostNotificationsUnsubscribeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostPamChatMutationKey() {
  return ['pam', '/pam/chat', 'POST'] as const
}

export function getPostPamChatMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.pam.chat.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.pam.chat.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.pam.chat.post>[0]
      options?: Parameters<typeof client.pam.chat.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPamChatMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.pam.chat.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPamChat<
  TError = Exclude<Awaited<ReturnType<typeof client.pam.chat.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.pam.chat.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.pam.chat.post>[0]
          options?: Parameters<typeof client.pam.chat.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPamChatMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPamProfilesClientClientIdQueryKey(
  params: Parameters<typeof client.pam.profiles.client>[0],
) {
  return ['pam', '/pam/profiles/client/{clientId}', params] as const
}

export function getPamProfilesClientClientIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pam.profiles.client>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pam.profiles.client>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.pam.profiles.client>[0],
  options?: Parameters<ReturnType<typeof client.pam.profiles.client>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.pam.profiles.client>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPamProfilesClientClientIdQueryKey>
  >({
    queryKey: getPamProfilesClientClientIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.pam.profiles
        .client(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePamProfilesClientClientId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pam.profiles.client>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pam.profiles.client>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.pam.profiles.client>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.pam.profiles.client>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPamProfilesClientClientIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.pam.profiles.client>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPamProfilesClientClientIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePamProfilesClientClientId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pam.profiles.client>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.pam.profiles.client>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.pam.profiles.client>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.pam.profiles.client>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPamProfilesClientClientIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.pam.profiles.client>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPamProfilesClientClientIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPamProjectsProjectIdCompletionReportQueryKey(
  params: Parameters<typeof client.pam.projects>[0],
) {
  return ['pam', '/pam/projects/{projectId}/completion-report', params] as const
}

export function getPamProjectsProjectIdCompletionReportQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pam.projects>['completion-report']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.pam.projects>['completion-report']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.pam.projects>[0],
  options?: Parameters<ReturnType<typeof client.pam.projects>['completion-report']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.pam.projects>['completion-report']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPamProjectsProjectIdCompletionReportQueryKey>
  >({
    queryKey: getPamProjectsProjectIdCompletionReportQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.pam
        .projects(params)
        ['completion-report'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePamProjectsProjectIdCompletionReport<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pam.projects>['completion-report']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.pam.projects>['completion-report']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.pam.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.pam.projects>['completion-report']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPamProjectsProjectIdCompletionReportQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.pam.projects>['completion-report']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPamProjectsProjectIdCompletionReportQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePamProjectsProjectIdCompletionReport<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.pam.projects>['completion-report']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.pam.projects>['completion-report']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.pam.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.pam.projects>['completion-report']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPamProjectsProjectIdCompletionReportQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.pam.projects>['completion-report']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPamProjectsProjectIdCompletionReportQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostPasswordMutationKey() {
  return ['password', '/password', 'POST'] as const
}

export function getPostPasswordMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.password.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.password.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.password.post>[0]
      options?: Parameters<typeof client.password.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPasswordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.password.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPassword<
  TError = Exclude<Awaited<ReturnType<typeof client.password.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.password.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.password.post>[0]
          options?: Parameters<typeof client.password.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPasswordMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPaymentQueryKey() {
  return ['payment', '/payment'] as const
}

export function getPaymentQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.payment.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.payment.get>>['error'], null>,
>(options?: Parameters<typeof client.payment.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.payment.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPaymentQueryKey>
  >({
    queryKey: getPaymentQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.payment.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePayment<
  TData = Extract<Awaited<ReturnType<typeof client.payment.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.payment.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.payment.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPaymentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.payment.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPaymentQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePayment<
  TData = Extract<Awaited<ReturnType<typeof client.payment.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.payment.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.payment.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPaymentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.payment.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPaymentQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostPaymentMutationKey() {
  return ['payment', '/payment', 'POST'] as const
}

export function getPostPaymentMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.payment.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.payment.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.payment.post>[0]
      options?: Parameters<typeof client.payment.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPaymentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.payment.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPayment<
  TError = Exclude<Awaited<ReturnType<typeof client.payment.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.payment.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.payment.post>[0]
          options?: Parameters<typeof client.payment.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPaymentMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostPaymentResetCorporatePaymentCodeMutationKey() {
  return ['payment', '/payment/reset-corporate-payment-code', 'POST'] as const
}

export function getPostPaymentResetCorporatePaymentCodeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.payment)['reset-corporate-payment-code']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.payment)['reset-corporate-payment-code']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.payment)['reset-corporate-payment-code']['post']>[0]
      options?: Parameters<(typeof client.payment)['reset-corporate-payment-code']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPaymentResetCorporatePaymentCodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.payment['reset-corporate-payment-code'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostPaymentResetCorporatePaymentCode<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.payment)['reset-corporate-payment-code']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.payment)['reset-corporate-payment-code']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client.payment)['reset-corporate-payment-code']['post']>[0]
          options?: Parameters<(typeof client.payment)['reset-corporate-payment-code']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPaymentResetCorporatePaymentCodeMutationOptions<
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

export function getPostPaymentToggleCorporateAutoChargeMutationKey() {
  return ['payment', '/payment/toggle-corporate-auto-charge', 'POST'] as const
}

export function getPostPaymentToggleCorporateAutoChargeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.payment)['toggle-corporate-auto-charge']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.payment)['toggle-corporate-auto-charge']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.payment)['toggle-corporate-auto-charge']['post']>[0]
      options?: Parameters<(typeof client.payment)['toggle-corporate-auto-charge']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPaymentToggleCorporateAutoChargeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.payment['toggle-corporate-auto-charge'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostPaymentToggleCorporateAutoCharge<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.payment)['toggle-corporate-auto-charge']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.payment)['toggle-corporate-auto-charge']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client.payment)['toggle-corporate-auto-charge']['post']>[0]
          options?: Parameters<(typeof client.payment)['toggle-corporate-auto-charge']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPaymentToggleCorporateAutoChargeMutationOptions<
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

export function getPaymentCardIdQueryKey(params: Parameters<typeof client.payment>[0]) {
  return ['payment', '/payment/{cardId}', params] as const
}

export function getPaymentCardIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.payment>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.payment>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.payment>[0],
  options?: Parameters<ReturnType<typeof client.payment>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.payment>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPaymentCardIdQueryKey>
  >({
    queryKey: getPaymentCardIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .payment(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePaymentCardId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.payment>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.payment>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.payment>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.payment>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPaymentCardIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.payment>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPaymentCardIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePaymentCardId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.payment>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.payment>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.payment>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.payment>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPaymentCardIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.payment>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPaymentCardIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeletePaymentCardIdDeleteMutationKey() {
  return ['payment', '/payment/{cardId}/delete', 'DELETE'] as const
}

export function getDeletePaymentCardIdDeleteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.payment>['delete']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.payment>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.payment>['delete']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.payment>['delete']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.payment>['delete']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePaymentCardIdDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.payment(params).delete.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePaymentCardIdDelete<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.payment>['delete']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.payment>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.payment>['delete']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.payment>['delete']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.payment>['delete']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeletePaymentCardIdDeleteMutationOptions<TError, TOnMutateResult>(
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

export function getPostPaymentCardIdResetPaymentCodeMutationKey() {
  return ['payment', '/payment/{cardId}/reset-payment-code', 'POST'] as const
}

export function getPostPaymentCardIdResetPaymentCodeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.payment>['reset-payment-code']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.payment>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.payment>['reset-payment-code']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.payment>['reset-payment-code']['post']>[0]
      options?: Parameters<ReturnType<typeof client.payment>['reset-payment-code']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPaymentCardIdResetPaymentCodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.payment(params)['reset-payment-code'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPaymentCardIdResetPaymentCode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.payment>['reset-payment-code']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.payment>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.payment>['reset-payment-code']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.payment>['reset-payment-code']['post']>[0]
          options?: Parameters<ReturnType<typeof client.payment>['reset-payment-code']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPaymentCardIdResetPaymentCodeMutationOptions<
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

export function getPermissionsQueryKey() {
  return ['permissions', '/permissions'] as const
}

export function getPermissionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.permissions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.permissions.get>>['error'], null>,
>(options?: Parameters<typeof client.permissions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.permissions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPermissionsQueryKey>
  >({
    queryKey: getPermissionsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.permissions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePermissions<
  TData = Extract<Awaited<ReturnType<typeof client.permissions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.permissions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.permissions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPermissionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.permissions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPermissionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePermissions<
  TData = Extract<Awaited<ReturnType<typeof client.permissions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.permissions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.permissions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPermissionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.permissions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPermissionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostProfilePictureMutationKey() {
  return ['profile-picture', '/profile-picture', 'POST'] as const
}

export function getPostProfilePictureMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['profile-picture']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['profile-picture']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['profile-picture']['post']>[0]
      options?: Parameters<(typeof client)['profile-picture']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProfilePictureMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['profile-picture'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProfilePicture<
  TError = Exclude<Awaited<ReturnType<(typeof client)['profile-picture']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['profile-picture']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['profile-picture']['post']>[0]
          options?: Parameters<(typeof client)['profile-picture']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProfilePictureMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getProjectsQueryKey(options?: Parameters<typeof client.projects.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['projects', '/projects', keyArgs] as const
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
    queryKey: getProjectsQueryKey(options),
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
      body: Parameters<typeof client.projects.post>[0]
      options?: Parameters<typeof client.projects.post>[1]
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
          body: Parameters<typeof client.projects.post>[0]
          options?: Parameters<typeof client.projects.post>[1]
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

export function getProjectsFromInternalIdProjectIdQueryKey(
  params: Parameters<(typeof client.projects)['from-internal-id']>[0],
) {
  return ['projects', '/projects/from-internal-id/{projectId}', params] as const
}

export function getProjectsFromInternalIdProjectIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.projects)['from-internal-id']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.projects)['from-internal-id']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.projects)['from-internal-id']>[0],
  options?: Parameters<ReturnType<(typeof client.projects)['from-internal-id']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.projects)['from-internal-id']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsFromInternalIdProjectIdQueryKey>
  >({
    queryKey: getProjectsFromInternalIdProjectIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.projects['from-internal-id'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useProjectsFromInternalIdProjectId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.projects)['from-internal-id']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.projects)['from-internal-id']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.projects)['from-internal-id']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.projects)['from-internal-id']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsFromInternalIdProjectIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.projects)['from-internal-id']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProjectsFromInternalIdProjectIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProjectsFromInternalIdProjectId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.projects)['from-internal-id']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.projects)['from-internal-id']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.projects)['from-internal-id']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.projects)['from-internal-id']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsFromInternalIdProjectIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.projects)['from-internal-id']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProjectsFromInternalIdProjectIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getProjectsVendorQueryKey(
  options?: Parameters<typeof client.projects.vendor.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['projects', '/projects/vendor', keyArgs] as const
}

export function getProjectsVendorQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.projects.vendor.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.projects.vendor.get>>['error'], null>,
>(options?: Parameters<typeof client.projects.vendor.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.projects.vendor.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsVendorQueryKey>
  >({
    queryKey: getProjectsVendorQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.projects.vendor.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useProjectsVendor<
  TData = Extract<Awaited<ReturnType<typeof client.projects.vendor.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.projects.vendor.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.projects.vendor.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsVendorQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.projects.vendor.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getProjectsVendorQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseProjectsVendor<
  TData = Extract<Awaited<ReturnType<typeof client.projects.vendor.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.projects.vendor.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.projects.vendor.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsVendorQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.projects.vendor.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getProjectsVendorQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getProjectsIdQueryKey(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['projects', '/projects/{id}', params, keyArgs] as const
}

export function getProjectsIdQueryOptions<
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
    ReturnType<typeof getProjectsIdQueryKey>
  >({
    queryKey: getProjectsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProjectsId<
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
        ReturnType<typeof getProjectsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getProjectsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseProjectsId<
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
        ReturnType<typeof getProjectsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getProjectsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutProjectsIdMutationKey() {
  return ['projects', '/projects/{id}', 'PUT'] as const
}

export function getPutProjectsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.projects>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.projects>['put']>[0]
      options?: Parameters<ReturnType<typeof client.projects>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutProjectsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutProjectsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.projects>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.projects>['put']>[0]
          options?: Parameters<ReturnType<typeof client.projects>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutProjectsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteProjectsIdMutationKey() {
  return ['projects', '/projects/{id}', 'DELETE'] as const
}

export function getDeleteProjectsIdMutationOptions<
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
    mutationKey: getDeleteProjectsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteProjectsId<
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
  const mutationDefaults = getDeleteProjectsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostProjectsIdAssignCmMutationKey() {
  return ['projects', '/projects/{id}/assign-cm', 'POST'] as const
}

export function getPostProjectsIdAssignCmMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['assign-cm']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['assign-cm']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.projects>['assign-cm']['post']>[0]
      options?: Parameters<ReturnType<typeof client.projects>['assign-cm']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsIdAssignCmMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(params)['assign-cm'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectsIdAssignCm<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['assign-cm']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['assign-cm']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.projects>['assign-cm']['post']>[0]
          options?: Parameters<ReturnType<typeof client.projects>['assign-cm']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProjectsIdAssignCmMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getProjectsIdCallbackActionTypeQueryKey(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['callback']>[0],
) {
  return ['projects', '/projects/{id}/callback/{actionType}', params, params2] as const
}

export function getProjectsIdCallbackActionTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['callback']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['callback']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['callback']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.projects>['callback']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['callback']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsIdCallbackActionTypeQueryKey>
  >({
    queryKey: getProjectsIdCallbackActionTypeQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        .callback(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProjectsIdCallbackActionType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['callback']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['callback']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['callback']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['callback']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsIdCallbackActionTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.projects>['callback']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProjectsIdCallbackActionTypeQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProjectsIdCallbackActionType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['callback']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['callback']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['callback']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['callback']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsIdCallbackActionTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.projects>['callback']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProjectsIdCallbackActionTypeQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostProjectsIdCancelMutationKey() {
  return ['projects', '/projects/{id}/cancel', 'POST'] as const
}

export function getPostProjectsIdCancelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['cancel']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.projects>['cancel']['post']>[0]
      options?: Parameters<ReturnType<typeof client.projects>['cancel']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(params).cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectsIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['cancel']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.projects>['cancel']['post']>[0]
          options?: Parameters<ReturnType<typeof client.projects>['cancel']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProjectsIdCancelMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostProjectsIdDeliverMutationKey() {
  return ['projects', '/projects/{id}/deliver', 'POST'] as const
}

export function getPostProjectsIdDeliverMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['deliver']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['deliver']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.projects>['deliver']['post']>[0]
      options?: Parameters<ReturnType<typeof client.projects>['deliver']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsIdDeliverMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(params).deliver.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectsIdDeliver<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['deliver']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['deliver']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.projects>['deliver']['post']>[0]
          options?: Parameters<ReturnType<typeof client.projects>['deliver']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProjectsIdDeliverMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getProjectsIdDownloadQueryKey(params: Parameters<typeof client.projects>[0]) {
  return ['projects', '/projects/{id}/download', params] as const
}

export function getProjectsIdDownloadQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['download']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['download']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['download']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['download']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsIdDownloadQueryKey>
  >({
    queryKey: getProjectsIdDownloadQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        .download.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProjectsIdDownload<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['download']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['download']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['download']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsIdDownloadQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['download']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getProjectsIdDownloadQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseProjectsIdDownload<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['download']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['download']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['download']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsIdDownloadQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['download']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getProjectsIdDownloadQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getProjectsIdDownloadLanguageQueryKey(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['download']>[0],
) {
  return ['projects', '/projects/{id}/download/{language}', params, params2] as const
}

export function getProjectsIdDownloadLanguageQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['download']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['download']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['download']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.projects>['download']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['download']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsIdDownloadLanguageQueryKey>
  >({
    queryKey: getProjectsIdDownloadLanguageQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        .download(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProjectsIdDownloadLanguage<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['download']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['download']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['download']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['download']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsIdDownloadLanguageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.projects>['download']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProjectsIdDownloadLanguageQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProjectsIdDownloadLanguage<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['download']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['download']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['download']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['download']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsIdDownloadLanguageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.projects>['download']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProjectsIdDownloadLanguageQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostProjectsIdEmailQuoteMutationKey() {
  return ['projects', '/projects/{id}/email-quote', 'POST'] as const
}

export function getPostProjectsIdEmailQuoteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['email-quote']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['email-quote']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.projects>['email-quote']['post']>[0]
      options?: Parameters<ReturnType<typeof client.projects>['email-quote']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsIdEmailQuoteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(params)['email-quote'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectsIdEmailQuote<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['email-quote']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['email-quote']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.projects>['email-quote']['post']>[0]
          options?: Parameters<ReturnType<typeof client.projects>['email-quote']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProjectsIdEmailQuoteMutationOptions<TError, TOnMutateResult>(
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

export function getProjectsIdInvoiceQueryKey(params: Parameters<typeof client.projects>[0]) {
  return ['projects', '/projects/{id}/invoice', params] as const
}

export function getProjectsIdInvoiceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['invoice']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['invoice']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['invoice']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['invoice']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsIdInvoiceQueryKey>
  >({
    queryKey: getProjectsIdInvoiceQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        .invoice.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProjectsIdInvoice<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['invoice']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['invoice']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['invoice']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsIdInvoiceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['invoice']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getProjectsIdInvoiceQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseProjectsIdInvoice<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['invoice']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['invoice']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['invoice']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsIdInvoiceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['invoice']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getProjectsIdInvoiceQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getProjectsIdInvoiceHtmlQueryKey(params: Parameters<typeof client.projects>[0]) {
  return ['projects', '/projects/{id}/invoice.html', params] as const
}

export function getProjectsIdInvoiceHtmlQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['invoice.html']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['invoice.html']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['invoice.html']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['invoice.html']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsIdInvoiceHtmlQueryKey>
  >({
    queryKey: getProjectsIdInvoiceHtmlQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        ['invoice.html'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProjectsIdInvoiceHtml<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['invoice.html']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['invoice.html']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['invoice.html']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsIdInvoiceHtmlQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['invoice.html']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProjectsIdInvoiceHtmlQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProjectsIdInvoiceHtml<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['invoice.html']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['invoice.html']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['invoice.html']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsIdInvoiceHtmlQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['invoice.html']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProjectsIdInvoiceHtmlQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getProjectsIdInvoicePdfQueryKey(params: Parameters<typeof client.projects>[0]) {
  return ['projects', '/projects/{id}/invoice.pdf', params] as const
}

export function getProjectsIdInvoicePdfQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['invoice.pdf']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['invoice.pdf']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['invoice.pdf']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['invoice.pdf']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsIdInvoicePdfQueryKey>
  >({
    queryKey: getProjectsIdInvoicePdfQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        ['invoice.pdf'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProjectsIdInvoicePdf<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['invoice.pdf']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['invoice.pdf']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['invoice.pdf']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsIdInvoicePdfQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['invoice.pdf']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProjectsIdInvoicePdfQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProjectsIdInvoicePdf<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['invoice.pdf']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['invoice.pdf']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['invoice.pdf']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsIdInvoicePdfQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['invoice.pdf']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProjectsIdInvoicePdfQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostProjectsIdLaunchMutationKey() {
  return ['projects', '/projects/{id}/launch', 'POST'] as const
}

export function getPostProjectsIdLaunchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['launch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['launch']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.projects>['launch']['post']>[0]
      options?: Parameters<ReturnType<typeof client.projects>['launch']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsIdLaunchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(params).launch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectsIdLaunch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['launch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['launch']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.projects>['launch']['post']>[0]
          options?: Parameters<ReturnType<typeof client.projects>['launch']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProjectsIdLaunchMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostProjectsIdPackageMutationKey() {
  return ['projects', '/projects/{id}/package', 'POST'] as const
}

export function getPostProjectsIdPackageMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['package']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['package']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.projects>['package']['post']>[0]
      options?: Parameters<ReturnType<typeof client.projects>['package']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsIdPackageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(params).package.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectsIdPackage<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['package']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['package']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.projects>['package']['post']>[0]
          options?: Parameters<ReturnType<typeof client.projects>['package']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProjectsIdPackageMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getProjectsIdPackageCheckQueryKey(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['package']['check']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['projects', '/projects/{id}/package/check', params, keyArgs] as const
}

export function getProjectsIdPackageCheckQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['package']['check']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['package']['check']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['package']['check']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['package']['check']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsIdPackageCheckQueryKey>
  >({
    queryKey: getProjectsIdPackageCheckQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        .package.check.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProjectsIdPackageCheck<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['package']['check']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['package']['check']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['package']['check']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsIdPackageCheckQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['package']['check']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProjectsIdPackageCheckQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProjectsIdPackageCheck<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['package']['check']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['package']['check']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['package']['check']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsIdPackageCheckQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['package']['check']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProjectsIdPackageCheckQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostProjectsIdPackageLanguageMutationKey() {
  return ['projects', '/projects/{id}/package/{language}', 'POST'] as const
}

export function getPostProjectsIdPackageLanguageMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['package']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['package']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['package']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.projects>['package']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.projects>['package']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsIdPackageLanguageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(params).package(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectsIdPackageLanguage<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['package']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['package']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['package']>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.projects>['package']>['post']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.projects>['package']>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProjectsIdPackageLanguageMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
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

export function getProjectsIdProgressQueryKey(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['progress']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['projects', '/projects/{id}/progress', params, keyArgs] as const
}

export function getProjectsIdProgressQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['progress']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['progress']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['progress']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['progress']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsIdProgressQueryKey>
  >({
    queryKey: getProjectsIdProgressQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        .progress.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProjectsIdProgress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['progress']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['progress']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['progress']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsIdProgressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['progress']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getProjectsIdProgressQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseProjectsIdProgress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['progress']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['progress']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['progress']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsIdProgressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['progress']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getProjectsIdProgressQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostProjectsIdRecreateMutationKey() {
  return ['projects', '/projects/{id}/recreate', 'POST'] as const
}

export function getPostProjectsIdRecreateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['recreate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['recreate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.projects>['recreate']['post']>[0]
      options?: Parameters<ReturnType<typeof client.projects>['recreate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsIdRecreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(params).recreate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectsIdRecreate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['recreate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['recreate']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.projects>['recreate']['post']>[0]
          options?: Parameters<ReturnType<typeof client.projects>['recreate']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProjectsIdRecreateMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostProjectsIdReportsMutationKey() {
  return ['projects', '/projects/{id}/reports', 'POST'] as const
}

export function getPostProjectsIdReportsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['reports']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['reports']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.projects>['reports']['post']>[0]
      options?: Parameters<ReturnType<typeof client.projects>['reports']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsIdReportsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(params).reports.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectsIdReports<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['reports']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['reports']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.projects>['reports']['post']>[0]
          options?: Parameters<ReturnType<typeof client.projects>['reports']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProjectsIdReportsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getProjectsIdSalesActivitiesQueryKey(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['sales']['activities']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['projects', '/projects/{id}/sales/activities', params, keyArgs] as const
}

export function getProjectsIdSalesActivitiesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['sales']['activities']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['sales']['activities']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['sales']['activities']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['sales']['activities']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsIdSalesActivitiesQueryKey>
  >({
    queryKey: getProjectsIdSalesActivitiesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        .sales.activities.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProjectsIdSalesActivities<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['sales']['activities']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['sales']['activities']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['sales']['activities']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsIdSalesActivitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['sales']['activities']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProjectsIdSalesActivitiesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProjectsIdSalesActivities<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['sales']['activities']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['sales']['activities']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['sales']['activities']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsIdSalesActivitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['sales']['activities']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProjectsIdSalesActivitiesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostProjectsIdSalesActivitiesMutationKey() {
  return ['projects', '/projects/{id}/sales/activities', 'POST'] as const
}

export function getPostProjectsIdSalesActivitiesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['sales']['activities']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['sales']['activities']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.projects>['sales']['activities']['post']>[0]
      options?: Parameters<ReturnType<typeof client.projects>['sales']['activities']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsIdSalesActivitiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(params).sales.activities.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectsIdSalesActivities<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['sales']['activities']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['sales']['activities']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.projects>['sales']['activities']['post']>[0]
          options?: Parameters<ReturnType<typeof client.projects>['sales']['activities']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProjectsIdSalesActivitiesMutationOptions<TError, TOnMutateResult>(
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

export function getProjectsIdWebhooksQueryKey(params: Parameters<typeof client.projects>[0]) {
  return ['projects', '/projects/{id}/webhooks', params] as const
}

export function getProjectsIdWebhooksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['webhooks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['webhooks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['webhooks']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['webhooks']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsIdWebhooksQueryKey>
  >({
    queryKey: getProjectsIdWebhooksQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        .webhooks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProjectsIdWebhooks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['webhooks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['webhooks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['webhooks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsIdWebhooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['webhooks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getProjectsIdWebhooksQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseProjectsIdWebhooks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['webhooks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['webhooks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['webhooks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsIdWebhooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['webhooks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getProjectsIdWebhooksQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutProjectsIdWebhooksMutationKey() {
  return ['projects', '/projects/{id}/webhooks', 'PUT'] as const
}

export function getPutProjectsIdWebhooksMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['webhooks']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['webhooks']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.projects>['webhooks']['put']>[0]
      options?: Parameters<ReturnType<typeof client.projects>['webhooks']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutProjectsIdWebhooksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(params).webhooks.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutProjectsIdWebhooks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['webhooks']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['webhooks']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.projects>['webhooks']['put']>[0]
          options?: Parameters<ReturnType<typeof client.projects>['webhooks']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutProjectsIdWebhooksMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostProjectsIdWebhooksMutationKey() {
  return ['projects', '/projects/{id}/webhooks', 'POST'] as const
}

export function getPostProjectsIdWebhooksMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['webhooks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['webhooks']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.projects>['webhooks']['post']>[0]
      options?: Parameters<ReturnType<typeof client.projects>['webhooks']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsIdWebhooksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(params).webhooks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectsIdWebhooks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['webhooks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['webhooks']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.projects>['webhooks']['post']>[0]
          options?: Parameters<ReturnType<typeof client.projects>['webhooks']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProjectsIdWebhooksMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteProjectsIdWebhooksMutationKey() {
  return ['projects', '/projects/{id}/webhooks', 'DELETE'] as const
}

export function getDeleteProjectsIdWebhooksMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['webhooks']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['webhooks']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.projects>['webhooks']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.projects>['webhooks']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteProjectsIdWebhooksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(params).webhooks.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteProjectsIdWebhooks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['webhooks']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['webhooks']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.projects>['webhooks']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.projects>['webhooks']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteProjectsIdWebhooksMutationOptions<TError, TOnMutateResult>(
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

export function getProjectsProjectIdActivitiesQueryKey(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['activities']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['projects', '/projects/{projectId}/activities', params, keyArgs] as const
}

export function getProjectsProjectIdActivitiesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['activities']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['activities']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['activities']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['activities']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsProjectIdActivitiesQueryKey>
  >({
    queryKey: getProjectsProjectIdActivitiesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        .activities.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProjectsProjectIdActivities<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['activities']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['activities']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['activities']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdActivitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['activities']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProjectsProjectIdActivitiesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProjectsProjectIdActivities<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['activities']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['activities']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['activities']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdActivitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['activities']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProjectsProjectIdActivitiesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getProjectsProjectIdActivitiesActivityIdQueryKey(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['activities']>[0],
) {
  return ['projects', '/projects/{projectId}/activities/{activityId}', params, params2] as const
}

export function getProjectsProjectIdActivitiesActivityIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['activities']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['activities']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['activities']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.projects>['activities']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['activities']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsProjectIdActivitiesActivityIdQueryKey>
  >({
    queryKey: getProjectsProjectIdActivitiesActivityIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        .activities(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProjectsProjectIdActivitiesActivityId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['activities']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['activities']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['activities']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['activities']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdActivitiesActivityIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.projects>['activities']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProjectsProjectIdActivitiesActivityIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProjectsProjectIdActivitiesActivityId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['activities']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['activities']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['activities']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['activities']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdActivitiesActivityIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.projects>['activities']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProjectsProjectIdActivitiesActivityIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostProjectsProjectIdActivitiesActivityIdMutationKey() {
  return ['projects', '/projects/{projectId}/activities/{activityId}', 'POST'] as const
}

export function getPostProjectsProjectIdActivitiesActivityIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['activities']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['activities']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['activities']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.projects>['activities']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.projects>['activities']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsProjectIdActivitiesActivityIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(params).activities(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectsProjectIdActivitiesActivityId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['activities']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['activities']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['activities']>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.projects>['activities']>['post']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.projects>['activities']>['post']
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
  const mutationDefaults = getPostProjectsProjectIdActivitiesActivityIdMutationOptions<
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

export function getProjectsProjectIdActivitiesActivityIdCommentsQueryKey(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['activities']>[0],
) {
  return [
    'projects',
    '/projects/{projectId}/activities/{activityId}/comments',
    params,
    params2,
  ] as const
}

export function getProjectsProjectIdActivitiesActivityIdCommentsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['activities']>['comments']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['activities']>['comments']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['activities']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.projects>['activities']>['comments']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.projects>['activities']>['comments']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsProjectIdActivitiesActivityIdCommentsQueryKey>
  >({
    queryKey: getProjectsProjectIdActivitiesActivityIdCommentsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        .activities(params2)
        .comments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProjectsProjectIdActivitiesActivityIdComments<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['activities']>['comments']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['activities']>['comments']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['activities']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.projects>['activities']>['comments']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdActivitiesActivityIdCommentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.projects>['activities']>['comments']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProjectsProjectIdActivitiesActivityIdCommentsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProjectsProjectIdActivitiesActivityIdComments<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['activities']>['comments']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['activities']>['comments']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['activities']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.projects>['activities']>['comments']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdActivitiesActivityIdCommentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.projects>['activities']>['comments']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProjectsProjectIdActivitiesActivityIdCommentsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getProjectsProjectIdCommentsQueryKey(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['comments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['projects', '/projects/{projectId}/comments', params, keyArgs] as const
}

export function getProjectsProjectIdCommentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['comments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['comments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['comments']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['comments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsProjectIdCommentsQueryKey>
  >({
    queryKey: getProjectsProjectIdCommentsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        .comments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProjectsProjectIdComments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['comments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['comments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['comments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdCommentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['comments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProjectsProjectIdCommentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProjectsProjectIdComments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['comments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['comments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['comments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdCommentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['comments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProjectsProjectIdCommentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getProjectsProjectIdDocumentsQueryKey(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['documents']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['projects', '/projects/{projectId}/documents', params, keyArgs] as const
}

export function getProjectsProjectIdDocumentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['documents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['documents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['documents']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['documents']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsProjectIdDocumentsQueryKey>
  >({
    queryKey: getProjectsProjectIdDocumentsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        .documents.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProjectsProjectIdDocuments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['documents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['documents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['documents']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdDocumentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['documents']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProjectsProjectIdDocumentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProjectsProjectIdDocuments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['documents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['documents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['documents']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdDocumentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['documents']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProjectsProjectIdDocumentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostProjectsProjectIdDocumentsMutationKey() {
  return ['projects', '/projects/{projectId}/documents', 'POST'] as const
}

export function getPostProjectsProjectIdDocumentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['documents']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['documents']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.projects>['documents']['post']>[0]
      options?: Parameters<ReturnType<typeof client.projects>['documents']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsProjectIdDocumentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(params).documents.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectsProjectIdDocuments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['documents']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['documents']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.projects>['documents']['post']>[0]
          options?: Parameters<ReturnType<typeof client.projects>['documents']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProjectsProjectIdDocumentsMutationOptions<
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

export function getProjectsProjectIdDocumentsDocumentIdQueryKey(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['documents']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.projects>['documents']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'projects',
    '/projects/{projectId}/documents/{documentId}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getProjectsProjectIdDocumentsDocumentIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['documents']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['documents']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['documents']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.projects>['documents']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['documents']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsProjectIdDocumentsDocumentIdQueryKey>
  >({
    queryKey: getProjectsProjectIdDocumentsDocumentIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        .documents(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProjectsProjectIdDocumentsDocumentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['documents']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['documents']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['documents']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['documents']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdDocumentsDocumentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.projects>['documents']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProjectsProjectIdDocumentsDocumentIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProjectsProjectIdDocumentsDocumentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['documents']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['documents']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['documents']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['documents']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdDocumentsDocumentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.projects>['documents']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProjectsProjectIdDocumentsDocumentIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostProjectsProjectIdDocumentsDocumentIdMutationKey() {
  return ['projects', '/projects/{projectId}/documents/{documentId}', 'POST'] as const
}

export function getPostProjectsProjectIdDocumentsDocumentIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['documents']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['documents']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['documents']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.projects>['documents']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.projects>['documents']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsProjectIdDocumentsDocumentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(params).documents(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectsProjectIdDocumentsDocumentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['documents']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['documents']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['documents']>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.projects>['documents']>['post']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.projects>['documents']>['post']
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
  const mutationDefaults = getPostProjectsProjectIdDocumentsDocumentIdMutationOptions<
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

export function getDeleteProjectsProjectIdDocumentsDocumentIdMutationKey() {
  return ['projects', '/projects/{projectId}/documents/{documentId}', 'DELETE'] as const
}

export function getDeleteProjectsProjectIdDocumentsDocumentIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['documents']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['documents']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['documents']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.projects>['documents']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.projects>['documents']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteProjectsProjectIdDocumentsDocumentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(params).documents(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteProjectsProjectIdDocumentsDocumentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['documents']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['documents']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.projects>['documents']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.projects>['documents']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.projects>['documents']>['delete']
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
  const mutationDefaults = getDeleteProjectsProjectIdDocumentsDocumentIdMutationOptions<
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

export function getProjectsProjectIdDocumentsDocumentIdDownloadQueryKey(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['documents']>[0],
) {
  return [
    'projects',
    '/projects/{projectId}/documents/{documentId}/download',
    params,
    params2,
  ] as const
}

export function getProjectsProjectIdDocumentsDocumentIdDownloadQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['documents']>['download']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['documents']>['download']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['documents']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.projects>['documents']>['download']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.projects>['documents']>['download']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsProjectIdDocumentsDocumentIdDownloadQueryKey>
  >({
    queryKey: getProjectsProjectIdDocumentsDocumentIdDownloadQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        .documents(params2)
        .download.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProjectsProjectIdDocumentsDocumentIdDownload<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['documents']>['download']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['documents']>['download']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['documents']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.projects>['documents']>['download']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdDocumentsDocumentIdDownloadQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.projects>['documents']>['download']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProjectsProjectIdDocumentsDocumentIdDownloadQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProjectsProjectIdDocumentsDocumentIdDownload<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['documents']>['download']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['documents']>['download']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['documents']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.projects>['documents']>['download']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdDocumentsDocumentIdDownloadQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.projects>['documents']>['download']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProjectsProjectIdDocumentsDocumentIdDownloadQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getProjectsProjectIdDocumentsDocumentIdTranslationsQueryKey(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['documents']>[0],
) {
  return [
    'projects',
    '/projects/{projectId}/documents/{documentId}/translations',
    params,
    params2,
  ] as const
}

export function getProjectsProjectIdDocumentsDocumentIdTranslationsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['documents']>['translations']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['documents']>['translations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['documents']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.projects>['documents']>['translations']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.projects>['documents']>['translations']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsProjectIdDocumentsDocumentIdTranslationsQueryKey>
  >({
    queryKey: getProjectsProjectIdDocumentsDocumentIdTranslationsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        .documents(params2)
        .translations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProjectsProjectIdDocumentsDocumentIdTranslations<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['documents']>['translations']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['documents']>['translations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['documents']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.projects>['documents']>['translations']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdDocumentsDocumentIdTranslationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.projects>['documents']>['translations']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProjectsProjectIdDocumentsDocumentIdTranslationsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProjectsProjectIdDocumentsDocumentIdTranslations<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['documents']>['translations']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['documents']>['translations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['documents']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.projects>['documents']>['translations']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdDocumentsDocumentIdTranslationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.projects>['documents']>['translations']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProjectsProjectIdDocumentsDocumentIdTranslationsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getProjectsProjectIdDocumentsDocumentIdTranslationsDownloadLanguageQueryKey(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['documents']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.projects>['documents']>['translations']['download']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.projects>['documents']>['translations']['download']
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'projects',
    '/projects/{projectId}/documents/{documentId}/translations/download/{language}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getProjectsProjectIdDocumentsDocumentIdTranslationsDownloadLanguageQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.projects>['documents']>['translations']['download']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.projects>['documents']>['translations']['download']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['documents']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.projects>['documents']>['translations']['download']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.projects>['documents']>['translations']['download']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.projects>['documents']>['translations']['download']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsProjectIdDocumentsDocumentIdTranslationsDownloadLanguageQueryKey>
  >({
    queryKey: getProjectsProjectIdDocumentsDocumentIdTranslationsDownloadLanguageQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        .documents(params2)
        .translations.download(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProjectsProjectIdDocumentsDocumentIdTranslationsDownloadLanguage<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.projects>['documents']>['translations']['download']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.projects>['documents']>['translations']['download']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['documents']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.projects>['documents']>['translations']['download']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.projects>['documents']
                >['translations']['download']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getProjectsProjectIdDocumentsDocumentIdTranslationsDownloadLanguageQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.projects>['documents']>['translations']['download']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProjectsProjectIdDocumentsDocumentIdTranslationsDownloadLanguageQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProjectsProjectIdDocumentsDocumentIdTranslationsDownloadLanguage<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.projects>['documents']>['translations']['download']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.projects>['documents']>['translations']['download']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['documents']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.projects>['documents']>['translations']['download']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.projects>['documents']
                >['translations']['download']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getProjectsProjectIdDocumentsDocumentIdTranslationsDownloadLanguageQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.projects>['documents']>['translations']['download']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProjectsProjectIdDocumentsDocumentIdTranslationsDownloadLanguageQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getProjectsProjectIdDocumentsDocumentIdTranslationsLanguageQueryKey(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['documents']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.projects>['documents']>['translations']
  >[0],
) {
  return [
    'projects',
    '/projects/{projectId}/documents/{documentId}/translations/{language}',
    params,
    params2,
    params3,
  ] as const
}

export function getProjectsProjectIdDocumentsDocumentIdTranslationsLanguageQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.projects>['documents']>['translations']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.projects>['documents']>['translations']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['documents']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.projects>['documents']>['translations']
  >[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.projects>['documents']>['translations']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.projects>['documents']>['translations']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsProjectIdDocumentsDocumentIdTranslationsLanguageQueryKey>
  >({
    queryKey: getProjectsProjectIdDocumentsDocumentIdTranslationsLanguageQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        .documents(params2)
        .translations(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProjectsProjectIdDocumentsDocumentIdTranslationsLanguage<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.projects>['documents']>['translations']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.projects>['documents']>['translations']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['documents']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.projects>['documents']>['translations']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.projects>['documents']>['translations']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdDocumentsDocumentIdTranslationsLanguageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['documents']>['translations']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProjectsProjectIdDocumentsDocumentIdTranslationsLanguageQueryOptions<TData, TError>(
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

export function useSuspenseProjectsProjectIdDocumentsDocumentIdTranslationsLanguage<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.projects>['documents']>['translations']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.projects>['documents']>['translations']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['documents']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.projects>['documents']>['translations']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.projects>['documents']>['translations']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdDocumentsDocumentIdTranslationsLanguageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['documents']>['translations']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProjectsProjectIdDocumentsDocumentIdTranslationsLanguageQueryOptions<TData, TError>(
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

export function getProjectsProjectIdGlossariesQueryKey(
  params: Parameters<typeof client.projects>[0],
) {
  return ['projects', '/projects/{projectId}/glossaries', params] as const
}

export function getProjectsProjectIdGlossariesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['glossaries']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['glossaries']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['glossaries']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['glossaries']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsProjectIdGlossariesQueryKey>
  >({
    queryKey: getProjectsProjectIdGlossariesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        .glossaries.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProjectsProjectIdGlossaries<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['glossaries']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['glossaries']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['glossaries']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdGlossariesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['glossaries']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProjectsProjectIdGlossariesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProjectsProjectIdGlossaries<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['glossaries']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['glossaries']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['glossaries']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdGlossariesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['glossaries']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProjectsProjectIdGlossariesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostProjectsProjectIdGlossariesMutationKey() {
  return ['projects', '/projects/{projectId}/glossaries', 'POST'] as const
}

export function getPostProjectsProjectIdGlossariesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['glossaries']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['glossaries']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.projects>['glossaries']['post']>[0]
      options?: Parameters<ReturnType<typeof client.projects>['glossaries']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsProjectIdGlossariesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(params).glossaries.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectsProjectIdGlossaries<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['glossaries']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['glossaries']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.projects>['glossaries']['post']>[0]
          options?: Parameters<ReturnType<typeof client.projects>['glossaries']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProjectsProjectIdGlossariesMutationOptions<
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

export function getProjectsProjectIdGlossariesGlossaryIdQueryKey(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['glossaries']>[0],
) {
  return ['projects', '/projects/{projectId}/glossaries/{glossaryId}', params, params2] as const
}

export function getProjectsProjectIdGlossariesGlossaryIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['glossaries']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['glossaries']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['glossaries']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.projects>['glossaries']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['glossaries']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsProjectIdGlossariesGlossaryIdQueryKey>
  >({
    queryKey: getProjectsProjectIdGlossariesGlossaryIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        .glossaries(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProjectsProjectIdGlossariesGlossaryId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['glossaries']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['glossaries']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['glossaries']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['glossaries']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdGlossariesGlossaryIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.projects>['glossaries']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProjectsProjectIdGlossariesGlossaryIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProjectsProjectIdGlossariesGlossaryId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['glossaries']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['glossaries']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['glossaries']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['glossaries']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdGlossariesGlossaryIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.projects>['glossaries']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProjectsProjectIdGlossariesGlossaryIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutProjectsProjectIdGlossariesGlossaryIdMutationKey() {
  return ['projects', '/projects/{projectId}/glossaries/{glossaryId}', 'PUT'] as const
}

export function getPutProjectsProjectIdGlossariesGlossaryIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['glossaries']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['glossaries']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['glossaries']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.projects>['glossaries']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.projects>['glossaries']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutProjectsProjectIdGlossariesGlossaryIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(params).glossaries(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutProjectsProjectIdGlossariesGlossaryId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['glossaries']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['glossaries']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['glossaries']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.projects>['glossaries']>['put']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.projects>['glossaries']>['put']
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
  const mutationDefaults = getPutProjectsProjectIdGlossariesGlossaryIdMutationOptions<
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

export function getDeleteProjectsProjectIdGlossariesGlossaryIdMutationKey() {
  return ['projects', '/projects/{projectId}/glossaries/{glossaryId}', 'DELETE'] as const
}

export function getDeleteProjectsProjectIdGlossariesGlossaryIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['glossaries']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['glossaries']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['glossaries']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.projects>['glossaries']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.projects>['glossaries']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteProjectsProjectIdGlossariesGlossaryIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .projects(params)
        .glossaries(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteProjectsProjectIdGlossariesGlossaryId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['glossaries']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['glossaries']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.projects>['glossaries']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.projects>['glossaries']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.projects>['glossaries']>['delete']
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
  const mutationDefaults = getDeleteProjectsProjectIdGlossariesGlossaryIdMutationOptions<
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

export function getProjectsProjectIdGlossariesGlossaryIdDownloadQueryKey(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['glossaries']>[0],
) {
  return [
    'projects',
    '/projects/{projectId}/glossaries/{glossaryId}/download',
    params,
    params2,
  ] as const
}

export function getProjectsProjectIdGlossariesGlossaryIdDownloadQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['glossaries']>['download']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['glossaries']>['download']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['glossaries']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.projects>['glossaries']>['download']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.projects>['glossaries']>['download']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsProjectIdGlossariesGlossaryIdDownloadQueryKey>
  >({
    queryKey: getProjectsProjectIdGlossariesGlossaryIdDownloadQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        .glossaries(params2)
        .download.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProjectsProjectIdGlossariesGlossaryIdDownload<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['glossaries']>['download']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['glossaries']>['download']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['glossaries']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.projects>['glossaries']>['download']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdGlossariesGlossaryIdDownloadQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.projects>['glossaries']>['download']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProjectsProjectIdGlossariesGlossaryIdDownloadQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProjectsProjectIdGlossariesGlossaryIdDownload<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['glossaries']>['download']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['glossaries']>['download']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['glossaries']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.projects>['glossaries']>['download']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdGlossariesGlossaryIdDownloadQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.projects>['glossaries']>['download']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProjectsProjectIdGlossariesGlossaryIdDownloadQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getProjectsProjectIdStringsQueryKey(params: Parameters<typeof client.projects>[0]) {
  return ['projects', '/projects/{projectId}/strings', params] as const
}

export function getProjectsProjectIdStringsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['strings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['strings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['strings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['strings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsProjectIdStringsQueryKey>
  >({
    queryKey: getProjectsProjectIdStringsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        .strings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProjectsProjectIdStrings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['strings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['strings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['strings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdStringsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['strings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProjectsProjectIdStringsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProjectsProjectIdStrings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['strings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['strings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['strings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdStringsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['strings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProjectsProjectIdStringsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostProjectsProjectIdStringsPackageMutationKey() {
  return ['projects', '/projects/{projectId}/strings/package', 'POST'] as const
}

export function getPostProjectsProjectIdStringsPackageMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['strings']['package']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['strings']['package']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.projects>['strings']['package']['post']>[0]
      options?: Parameters<ReturnType<typeof client.projects>['strings']['package']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsProjectIdStringsPackageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(params).strings.package.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectsProjectIdStringsPackage<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['strings']['package']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['strings']['package']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.projects>['strings']['package']['post']>[0]
          options?: Parameters<ReturnType<typeof client.projects>['strings']['package']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProjectsProjectIdStringsPackageMutationOptions<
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

export function getProjectsProjectIdStringsPackageStatusQueryKey(
  params: Parameters<typeof client.projects>[0],
  options: Parameters<ReturnType<typeof client.projects>['strings']['package']['status']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['projects', '/projects/{projectId}/strings/package/status', params, keyArgs] as const
}

export function getProjectsProjectIdStringsPackageStatusQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['strings']['package']['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.projects>['strings']['package']['status']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options: Parameters<ReturnType<typeof client.projects>['strings']['package']['status']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.projects>['strings']['package']['status']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsProjectIdStringsPackageStatusQueryKey>
  >({
    queryKey: getProjectsProjectIdStringsPackageStatusQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        .strings.package.status.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProjectsProjectIdStringsPackageStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['strings']['package']['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.projects>['strings']['package']['status']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.projects>['strings']['package']['status']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdStringsPackageStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.projects>['strings']['package']['status']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getProjectsProjectIdStringsPackageStatusQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProjectsProjectIdStringsPackageStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['strings']['package']['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.projects>['strings']['package']['status']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.projects>['strings']['package']['status']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdStringsPackageStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.projects>['strings']['package']['status']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getProjectsProjectIdStringsPackageStatusQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostProjectsProjectIdStringsLanguageCodePackageMutationKey() {
  return ['projects', '/projects/{projectId}/strings/{languageCode}/package', 'POST'] as const
}

export function getPostProjectsProjectIdStringsLanguageCodePackageMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['strings']>['package']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['strings']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.projects>['strings']>['package']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.projects>['strings']>['package']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.projects>['strings']>['package']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsProjectIdStringsLanguageCodePackageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .projects(params)
        .strings(params2)
        .package.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectsProjectIdStringsLanguageCodePackage<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['strings']>['package']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['strings']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.projects>['strings']>['package']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.projects>['strings']>['package']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.projects>['strings']>['package']['post']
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
  const mutationDefaults = getPostProjectsProjectIdStringsLanguageCodePackageMutationOptions<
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

export function getProjectsProjectIdStringsLanguageCodePackageStatusQueryKey(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['strings']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.projects>['strings']>['package']['status']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'projects',
    '/projects/{projectId}/strings/{languageCode}/package/status',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getProjectsProjectIdStringsLanguageCodePackageStatusQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.projects>['strings']>['package']['status']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.projects>['strings']>['package']['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['strings']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.projects>['strings']>['package']['status']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.projects>['strings']>['package']['status']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsProjectIdStringsLanguageCodePackageStatusQueryKey>
  >({
    queryKey: getProjectsProjectIdStringsLanguageCodePackageStatusQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        .strings(params2)
        .package.status.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProjectsProjectIdStringsLanguageCodePackageStatus<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.projects>['strings']>['package']['status']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.projects>['strings']>['package']['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['strings']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.projects>['strings']>['package']['status']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdStringsLanguageCodePackageStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.projects>['strings']>['package']['status']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getProjectsProjectIdStringsLanguageCodePackageStatusQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProjectsProjectIdStringsLanguageCodePackageStatus<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.projects>['strings']>['package']['status']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.projects>['strings']>['package']['status']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['strings']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.projects>['strings']>['package']['status']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdStringsLanguageCodePackageStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.projects>['strings']>['package']['status']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getProjectsProjectIdStringsLanguageCodePackageStatusQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getProjectsProjectIdStringsLanguageQueryKey(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['strings']>[0],
) {
  return ['projects', '/projects/{projectId}/strings/{language}', params, params2] as const
}

export function getProjectsProjectIdStringsLanguageQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['strings']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['strings']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['strings']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.projects>['strings']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['strings']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsProjectIdStringsLanguageQueryKey>
  >({
    queryKey: getProjectsProjectIdStringsLanguageQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        .strings(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProjectsProjectIdStringsLanguage<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['strings']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['strings']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['strings']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['strings']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdStringsLanguageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.projects>['strings']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProjectsProjectIdStringsLanguageQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProjectsProjectIdStringsLanguage<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['strings']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['strings']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['strings']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['strings']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdStringsLanguageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.projects>['strings']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProjectsProjectIdStringsLanguageQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getProjectsProjectIdStyleguidesQueryKey(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['styleguides']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['projects', '/projects/{projectId}/styleguides', params, keyArgs] as const
}

export function getProjectsProjectIdStyleguidesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['styleguides']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['styleguides']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['styleguides']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['styleguides']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsProjectIdStyleguidesQueryKey>
  >({
    queryKey: getProjectsProjectIdStyleguidesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        .styleguides.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProjectsProjectIdStyleguides<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['styleguides']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['styleguides']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['styleguides']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdStyleguidesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['styleguides']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProjectsProjectIdStyleguidesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProjectsProjectIdStyleguides<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['styleguides']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['styleguides']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['styleguides']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdStyleguidesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['styleguides']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProjectsProjectIdStyleguidesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostProjectsProjectIdStyleguidesMutationKey() {
  return ['projects', '/projects/{projectId}/styleguides', 'POST'] as const
}

export function getPostProjectsProjectIdStyleguidesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['styleguides']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.projects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['styleguides']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.projects>['styleguides']['post']>[0]
      options?: Parameters<ReturnType<typeof client.projects>['styleguides']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectsProjectIdStyleguidesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(params).styleguides.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectsProjectIdStyleguides<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['styleguides']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['styleguides']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.projects>['styleguides']['post']>[0]
          options?: Parameters<ReturnType<typeof client.projects>['styleguides']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProjectsProjectIdStyleguidesMutationOptions<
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

export function getProjectsProjectIdStyleguidesStyleGuideIdQueryKey(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['styleguides']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.projects>['styleguides']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'projects',
    '/projects/{projectId}/styleguides/{styleGuideId}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getProjectsProjectIdStyleguidesStyleGuideIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['styleguides']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['styleguides']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['styleguides']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.projects>['styleguides']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['styleguides']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsProjectIdStyleguidesStyleGuideIdQueryKey>
  >({
    queryKey: getProjectsProjectIdStyleguidesStyleGuideIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        .styleguides(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProjectsProjectIdStyleguidesStyleGuideId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['styleguides']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['styleguides']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['styleguides']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['styleguides']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdStyleguidesStyleGuideIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.projects>['styleguides']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProjectsProjectIdStyleguidesStyleGuideIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProjectsProjectIdStyleguidesStyleGuideId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['styleguides']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['styleguides']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['styleguides']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['styleguides']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdStyleguidesStyleGuideIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.projects>['styleguides']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProjectsProjectIdStyleguidesStyleGuideIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutProjectsProjectIdStyleguidesStyleGuideIdMutationKey() {
  return ['projects', '/projects/{projectId}/styleguides/{styleGuideId}', 'PUT'] as const
}

export function getPutProjectsProjectIdStyleguidesStyleGuideIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['styleguides']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['styleguides']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['styleguides']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.projects>['styleguides']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.projects>['styleguides']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutProjectsProjectIdStyleguidesStyleGuideIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.projects(params).styleguides(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutProjectsProjectIdStyleguidesStyleGuideId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['styleguides']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['styleguides']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['styleguides']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.projects>['styleguides']>['put']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.projects>['styleguides']>['put']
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
  const mutationDefaults = getPutProjectsProjectIdStyleguidesStyleGuideIdMutationOptions<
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

export function getDeleteProjectsProjectIdStyleguidesStyleGuideIdMutationKey() {
  return ['projects', '/projects/{projectId}/styleguides/{styleGuideId}', 'DELETE'] as const
}

export function getDeleteProjectsProjectIdStyleguidesStyleGuideIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['styleguides']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['styleguides']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['styleguides']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.projects>['styleguides']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.projects>['styleguides']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteProjectsProjectIdStyleguidesStyleGuideIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .projects(params)
        .styleguides(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteProjectsProjectIdStyleguidesStyleGuideId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['styleguides']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['styleguides']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.projects>['styleguides']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.projects>['styleguides']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.projects>['styleguides']>['delete']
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
  const mutationDefaults = getDeleteProjectsProjectIdStyleguidesStyleGuideIdMutationOptions<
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

export function getProjectsProjectIdStyleguidesStyleGuideIdDownloadQueryKey(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['styleguides']>[0],
) {
  return [
    'projects',
    '/projects/{projectId}/styleguides/{styleGuideId}/download',
    params,
    params2,
  ] as const
}

export function getProjectsProjectIdStyleguidesStyleGuideIdDownloadQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['styleguides']>['download']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['styleguides']>['download']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['styleguides']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.projects>['styleguides']>['download']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.projects>['styleguides']>['download']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsProjectIdStyleguidesStyleGuideIdDownloadQueryKey>
  >({
    queryKey: getProjectsProjectIdStyleguidesStyleGuideIdDownloadQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        .styleguides(params2)
        .download.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProjectsProjectIdStyleguidesStyleGuideIdDownload<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['styleguides']>['download']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['styleguides']>['download']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['styleguides']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.projects>['styleguides']>['download']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdStyleguidesStyleGuideIdDownloadQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.projects>['styleguides']>['download']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProjectsProjectIdStyleguidesStyleGuideIdDownloadQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProjectsProjectIdStyleguidesStyleGuideIdDownload<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['styleguides']>['download']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['styleguides']>['download']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['styleguides']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.projects>['styleguides']>['download']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdStyleguidesStyleGuideIdDownloadQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.projects>['styleguides']>['download']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProjectsProjectIdStyleguidesStyleGuideIdDownloadQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getProjectsProjectIdTranslationsQueryKey(
  params: Parameters<typeof client.projects>[0],
) {
  return ['projects', '/projects/{projectId}/translations', params] as const
}

export function getProjectsProjectIdTranslationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['translations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['translations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['translations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['translations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsProjectIdTranslationsQueryKey>
  >({
    queryKey: getProjectsProjectIdTranslationsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        .translations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProjectsProjectIdTranslations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['translations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['translations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['translations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdTranslationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['translations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProjectsProjectIdTranslationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProjectsProjectIdTranslations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['translations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['translations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['translations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdTranslationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['translations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProjectsProjectIdTranslationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getProjectsProjectIdTranslationsLanguageQueryKey(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['translations']>[0],
) {
  return ['projects', '/projects/{projectId}/translations/{language}', params, params2] as const
}

export function getProjectsProjectIdTranslationsLanguageQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['translations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['translations']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['translations']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.projects>['translations']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['translations']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsProjectIdTranslationsLanguageQueryKey>
  >({
    queryKey: getProjectsProjectIdTranslationsLanguageQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        .translations(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProjectsProjectIdTranslationsLanguage<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['translations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['translations']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['translations']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.projects>['translations']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdTranslationsLanguageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.projects>['translations']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProjectsProjectIdTranslationsLanguageQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProjectsProjectIdTranslationsLanguage<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['translations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.projects>['translations']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  params2: Parameters<ReturnType<typeof client.projects>['translations']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.projects>['translations']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdTranslationsLanguageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.projects>['translations']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProjectsProjectIdTranslationsLanguageQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getProjectsProjectIdVendorsQueryKey(params: Parameters<typeof client.projects>[0]) {
  return ['projects', '/projects/{projectId}/vendors', params] as const
}

export function getProjectsProjectIdVendorsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['vendors']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['vendors']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: Parameters<ReturnType<typeof client.projects>['vendors']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.projects>['vendors']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProjectsProjectIdVendorsQueryKey>
  >({
    queryKey: getProjectsProjectIdVendorsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .projects(params)
        .vendors.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProjectsProjectIdVendors<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['vendors']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['vendors']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['vendors']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdVendorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['vendors']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProjectsProjectIdVendorsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProjectsProjectIdVendors<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['vendors']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['vendors']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.projects>['vendors']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProjectsProjectIdVendorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['vendors']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProjectsProjectIdVendorsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostReportsFilterMutationKey() {
  return ['reports', '/reports/filter', 'POST'] as const
}

export function getPostReportsFilterMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.reports.filter.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.reports.filter.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.reports.filter.post>[0]
      options?: Parameters<typeof client.reports.filter.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostReportsFilterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.reports.filter.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostReportsFilter<
  TError = Exclude<Awaited<ReturnType<typeof client.reports.filter.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.reports.filter.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.reports.filter.post>[0]
          options?: Parameters<typeof client.reports.filter.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostReportsFilterMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostReportsLanguagePairsMutationKey() {
  return ['reports', '/reports/language-pairs', 'POST'] as const
}

export function getPostReportsLanguagePairsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.reports)['language-pairs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.reports)['language-pairs']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.reports)['language-pairs']['post']>[0]
      options?: Parameters<(typeof client.reports)['language-pairs']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostReportsLanguagePairsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.reports['language-pairs'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostReportsLanguagePairs<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.reports)['language-pairs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.reports)['language-pairs']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.reports)['language-pairs']['post']>[0]
          options?: Parameters<(typeof client.reports)['language-pairs']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostReportsLanguagePairsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostReportsProjectsMutationKey() {
  return ['reports', '/reports/projects', 'POST'] as const
}

export function getPostReportsProjectsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.reports.projects.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.reports.projects.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.reports.projects.post>[0]
      options?: Parameters<typeof client.reports.projects.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostReportsProjectsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.reports.projects.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostReportsProjects<
  TError = Exclude<Awaited<ReturnType<typeof client.reports.projects.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.reports.projects.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.reports.projects.post>[0]
          options?: Parameters<typeof client.reports.projects.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostReportsProjectsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostReportsQaMutationKey() {
  return ['reports', '/reports/qa', 'POST'] as const
}

export function getPostReportsQaMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.reports.qa.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.reports.qa.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.reports.qa.post>[0]
      options?: Parameters<typeof client.reports.qa.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostReportsQaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.reports.qa.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostReportsQa<
  TError = Exclude<Awaited<ReturnType<typeof client.reports.qa.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.reports.qa.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.reports.qa.post>[0]
          options?: Parameters<typeof client.reports.qa.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostReportsQaMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostReportsUsersMutationKey() {
  return ['reports', '/reports/users', 'POST'] as const
}

export function getPostReportsUsersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.reports.users.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.reports.users.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.reports.users.post>[0]
      options?: Parameters<typeof client.reports.users.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostReportsUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.reports.users.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostReportsUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.reports.users.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.reports.users.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.reports.users.post>[0]
          options?: Parameters<typeof client.reports.users.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostReportsUsersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostResendEmailConfirmationMutationKey() {
  return ['resend-email-confirmation', '/resend-email-confirmation', 'POST'] as const
}

export function getPostResendEmailConfirmationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['resend-email-confirmation']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['resend-email-confirmation']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['resend-email-confirmation']['post']>[0]
      options?: Parameters<(typeof client)['resend-email-confirmation']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostResendEmailConfirmationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['resend-email-confirmation'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostResendEmailConfirmation<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['resend-email-confirmation']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['resend-email-confirmation']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client)['resend-email-confirmation']['post']>[0]
          options?: Parameters<(typeof client)['resend-email-confirmation']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostResendEmailConfirmationMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getResponsivityQueryKey(options?: Parameters<typeof client.responsivity.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['responsivity', '/responsivity', keyArgs] as const
}

export function getResponsivityQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.responsivity.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.responsivity.get>>['error'], null>,
>(options?: Parameters<typeof client.responsivity.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.responsivity.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getResponsivityQueryKey>
  >({
    queryKey: getResponsivityQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.responsivity.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useResponsivity<
  TData = Extract<Awaited<ReturnType<typeof client.responsivity.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.responsivity.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.responsivity.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getResponsivityQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.responsivity.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getResponsivityQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseResponsivity<
  TData = Extract<Awaited<ReturnType<typeof client.responsivity.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.responsivity.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.responsivity.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getResponsivityQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.responsivity.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getResponsivityQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSearchQueryKey(options: Parameters<typeof client.search.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search', keyArgs] as const
}

export function getSearchQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.get>>['error'], null>,
>(options: Parameters<typeof client.search.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.search.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSearchQueryKey>
  >({
    queryKey: getSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.search.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSearch<
  TData = Extract<Awaited<ReturnType<typeof client.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.search.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSearch<
  TData = Extract<Awaited<ReturnType<typeof client.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.search.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostSearchDocumentsReindexMutationKey() {
  return ['search', '/search/documents/reindex', 'POST'] as const
}

export function getPostSearchDocumentsReindexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.search.documents.reindex.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.search.documents.reindex.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.search.documents.reindex.post>[0]
      options?: Parameters<typeof client.search.documents.reindex.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSearchDocumentsReindexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.search.documents.reindex.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSearchDocumentsReindex<
  TError = Exclude<Awaited<ReturnType<typeof client.search.documents.reindex.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.search.documents.reindex.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.search.documents.reindex.post>[0]
          options?: Parameters<typeof client.search.documents.reindex.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSearchDocumentsReindexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSearchDocumentsReindexStatusQueryKey(
  options: Parameters<typeof client.search.documents.reindex.status.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search/documents/reindex/status', keyArgs] as const
}

export function getSearchDocumentsReindexStatusQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.search.documents.reindex.status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.search.documents.reindex.status.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.search.documents.reindex.status.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.search.documents.reindex.status.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSearchDocumentsReindexStatusQueryKey>
  >({
    queryKey: getSearchDocumentsReindexStatusQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.search.documents.reindex.status.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSearchDocumentsReindexStatus<
  TData = Extract<
    Awaited<ReturnType<typeof client.search.documents.reindex.status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.search.documents.reindex.status.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.search.documents.reindex.status.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSearchDocumentsReindexStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.search.documents.reindex.status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getSearchDocumentsReindexStatusQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSearchDocumentsReindexStatus<
  TData = Extract<
    Awaited<ReturnType<typeof client.search.documents.reindex.status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.search.documents.reindex.status.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.search.documents.reindex.status.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSearchDocumentsReindexStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.search.documents.reindex.status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getSearchDocumentsReindexStatusQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getStatsQueryKey() {
  return ['stats', '/stats'] as const
}

export function getStatsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.stats.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stats.get>>['error'], null>,
>(options?: Parameters<typeof client.stats.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.stats.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatsQueryKey>
  >({
    queryKey: getStatsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.stats.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStats<
  TData = Extract<Awaited<ReturnType<typeof client.stats.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stats.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.stats.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stats.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStats<
  TData = Extract<Awaited<ReturnType<typeof client.stats.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stats.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.stats.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stats.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatsCommissionsQueryKey() {
  return ['stats', '/stats/commissions'] as const
}

export function getStatsCommissionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.stats.commissions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stats.commissions.get>>['error'], null>,
>(options?: Parameters<typeof client.stats.commissions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.stats.commissions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatsCommissionsQueryKey>
  >({
    queryKey: getStatsCommissionsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.stats.commissions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatsCommissions<
  TData = Extract<
    Awaited<ReturnType<typeof client.stats.commissions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stats.commissions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.stats.commissions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatsCommissionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stats.commissions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatsCommissionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatsCommissions<
  TData = Extract<
    Awaited<ReturnType<typeof client.stats.commissions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stats.commissions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.stats.commissions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatsCommissionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stats.commissions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatsCommissionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostStatsCommissionsMutationKey() {
  return ['stats', '/stats/commissions', 'POST'] as const
}

export function getPostStatsCommissionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.stats.commissions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.stats.commissions.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.stats.commissions.post>[0]
      options?: Parameters<typeof client.stats.commissions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStatsCommissionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.stats.commissions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostStatsCommissions<
  TError = Exclude<Awaited<ReturnType<typeof client.stats.commissions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.stats.commissions.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.stats.commissions.post>[0]
          options?: Parameters<typeof client.stats.commissions.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostStatsCommissionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getStatsPopularPairsQueryKey() {
  return ['stats', '/stats/popular-pairs'] as const
}

export function getStatsPopularPairsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.stats)['popular-pairs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.stats)['popular-pairs']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.stats)['popular-pairs']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.stats)['popular-pairs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStatsPopularPairsQueryKey>
  >({
    queryKey: getStatsPopularPairsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.stats['popular-pairs'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatsPopularPairs<
  TData = Extract<
    Awaited<ReturnType<(typeof client.stats)['popular-pairs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.stats)['popular-pairs']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.stats)['popular-pairs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStatsPopularPairsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.stats)['popular-pairs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatsPopularPairsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatsPopularPairs<
  TData = Extract<
    Awaited<ReturnType<(typeof client.stats)['popular-pairs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.stats)['popular-pairs']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.stats)['popular-pairs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStatsPopularPairsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.stats)['popular-pairs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatsPopularPairsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatsProjectsQueryKey() {
  return ['stats', '/stats/projects'] as const
}

export function getStatsProjectsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.stats.projects.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stats.projects.get>>['error'], null>,
>(options?: Parameters<typeof client.stats.projects.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.stats.projects.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatsProjectsQueryKey>
  >({
    queryKey: getStatsProjectsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.stats.projects.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatsProjects<
  TData = Extract<Awaited<ReturnType<typeof client.stats.projects.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stats.projects.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.stats.projects.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatsProjectsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stats.projects.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatsProjectsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatsProjects<
  TData = Extract<Awaited<ReturnType<typeof client.stats.projects.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stats.projects.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.stats.projects.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatsProjectsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stats.projects.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatsProjectsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatsStringsQueryKey() {
  return ['stats', '/stats/strings'] as const
}

export function getStatsStringsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.stats.strings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stats.strings.get>>['error'], null>,
>(options?: Parameters<typeof client.stats.strings.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.stats.strings.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatsStringsQueryKey>
  >({
    queryKey: getStatsStringsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.stats.strings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatsStrings<
  TData = Extract<Awaited<ReturnType<typeof client.stats.strings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stats.strings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.stats.strings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatsStringsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stats.strings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatsStringsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatsStrings<
  TData = Extract<Awaited<ReturnType<typeof client.stats.strings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stats.strings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.stats.strings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatsStringsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stats.strings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatsStringsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStringsQueryKey(options?: Parameters<typeof client.strings.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['strings', '/strings', keyArgs] as const
}

export function getStringsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.strings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.strings.get>>['error'], null>,
>(options?: Parameters<typeof client.strings.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.strings.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStringsQueryKey>
  >({
    queryKey: getStringsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.strings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStrings<
  TData = Extract<Awaited<ReturnType<typeof client.strings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.strings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.strings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStringsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.strings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStringsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStrings<
  TData = Extract<Awaited<ReturnType<typeof client.strings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.strings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.strings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStringsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.strings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStringsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutStringsMutationKey() {
  return ['strings', '/strings', 'PUT'] as const
}

export function getPutStringsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.strings.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.strings.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.strings.put>[0]
      options?: Parameters<typeof client.strings.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutStringsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.strings.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutStrings<
  TError = Exclude<Awaited<ReturnType<typeof client.strings.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.strings.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.strings.put>[0]
          options?: Parameters<typeof client.strings.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutStringsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostStringsMutationKey() {
  return ['strings', '/strings', 'POST'] as const
}

export function getPostStringsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.strings.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.strings.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.strings.post>[0]
      options?: Parameters<typeof client.strings.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStringsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.strings.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostStrings<
  TError = Exclude<Awaited<ReturnType<typeof client.strings.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.strings.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.strings.post>[0]
          options?: Parameters<typeof client.strings.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostStringsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostStringsLanguageCodePackageMutationKey() {
  return ['strings', '/strings/{languageCode}/package', 'POST'] as const
}

export function getPostStringsLanguageCodePackageMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.strings>['package']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.strings>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.strings>['package']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.strings>['package']['post']>[0]
      options?: Parameters<ReturnType<typeof client.strings>['package']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStringsLanguageCodePackageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.strings(params).package.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostStringsLanguageCodePackage<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.strings>['package']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.strings>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.strings>['package']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.strings>['package']['post']>[0]
          options?: Parameters<ReturnType<typeof client.strings>['package']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostStringsLanguageCodePackageMutationOptions<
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

export function getStringsLanguageCodePackageStatusQueryKey(
  params: Parameters<typeof client.strings>[0],
  options: Parameters<ReturnType<typeof client.strings>['package']['status']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['strings', '/strings/{languageCode}/package/status', params, keyArgs] as const
}

export function getStringsLanguageCodePackageStatusQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.strings>['package']['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.strings>['package']['status']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.strings>[0],
  options: Parameters<ReturnType<typeof client.strings>['package']['status']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.strings>['package']['status']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStringsLanguageCodePackageStatusQueryKey>
  >({
    queryKey: getStringsLanguageCodePackageStatusQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .strings(params)
        .package.status.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useStringsLanguageCodePackageStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.strings>['package']['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.strings>['package']['status']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.strings>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.strings>['package']['status']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStringsLanguageCodePackageStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.strings>['package']['status']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getStringsLanguageCodePackageStatusQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseStringsLanguageCodePackageStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.strings>['package']['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.strings>['package']['status']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.strings>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.strings>['package']['status']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStringsLanguageCodePackageStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.strings>['package']['status']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getStringsLanguageCodePackageStatusQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getStyleguideQueryKey() {
  return ['styleguide', '/styleguide'] as const
}

export function getStyleguideQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.styleguide.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.styleguide.get>>['error'], null>,
>(options?: Parameters<typeof client.styleguide.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.styleguide.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStyleguideQueryKey>
  >({
    queryKey: getStyleguideQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.styleguide.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStyleguide<
  TData = Extract<Awaited<ReturnType<typeof client.styleguide.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.styleguide.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.styleguide.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStyleguideQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.styleguide.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStyleguideQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStyleguide<
  TData = Extract<Awaited<ReturnType<typeof client.styleguide.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.styleguide.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.styleguide.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStyleguideQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.styleguide.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStyleguideQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostStyleguideMutationKey() {
  return ['styleguide', '/styleguide', 'POST'] as const
}

export function getPostStyleguideMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.styleguide.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.styleguide.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.styleguide.post>[0]
      options?: Parameters<typeof client.styleguide.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStyleguideMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.styleguide.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostStyleguide<
  TError = Exclude<Awaited<ReturnType<typeof client.styleguide.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.styleguide.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.styleguide.post>[0]
          options?: Parameters<typeof client.styleguide.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostStyleguideMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSurveysScopeTypeQueryKey(
  params: Parameters<typeof client.surveys>[0],
  params2: Parameters<ReturnType<typeof client.surveys>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.surveys>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['surveys', '/surveys/{scope}/{type}', params, params2, keyArgs] as const
}

export function getSurveysScopeTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.surveys>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.surveys>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.surveys>[0],
  params2: Parameters<ReturnType<typeof client.surveys>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.surveys>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.surveys>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSurveysScopeTypeQueryKey>
  >({
    queryKey: getSurveysScopeTypeQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .surveys(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSurveysScopeType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.surveys>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.surveys>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.surveys>[0],
  params2: Parameters<ReturnType<typeof client.surveys>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.surveys>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSurveysScopeTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.surveys>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSurveysScopeTypeQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSurveysScopeType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.surveys>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.surveys>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.surveys>[0],
  params2: Parameters<ReturnType<typeof client.surveys>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.surveys>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSurveysScopeTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.surveys>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSurveysScopeTypeQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostSurveysScopeTypeMutationKey() {
  return ['surveys', '/surveys/{scope}/{type}', 'POST'] as const
}

export function getPostSurveysScopeTypeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.surveys>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.surveys>[0],
  params2: Parameters<ReturnType<typeof client.surveys>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.surveys>>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.surveys>>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.surveys>>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSurveysScopeTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.surveys(params)(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSurveysScopeType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.surveys>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.surveys>[0],
  params2: Parameters<ReturnType<typeof client.surveys>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.surveys>>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.surveys>>['post']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.surveys>>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSurveysScopeTypeMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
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

export function getSwaggerQueryKey() {
  return ['swagger', '/swagger'] as const
}

export function getSwaggerQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.swagger.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.swagger.get>>['error'], null>,
>(options?: Parameters<typeof client.swagger.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.swagger.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSwaggerQueryKey>
  >({
    queryKey: getSwaggerQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.swagger.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSwagger<
  TData = Extract<Awaited<ReturnType<typeof client.swagger.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.swagger.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.swagger.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSwaggerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.swagger.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSwaggerQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSwagger<
  TData = Extract<Awaited<ReturnType<typeof client.swagger.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.swagger.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.swagger.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSwaggerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.swagger.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSwaggerQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostTokenMutationKey() {
  return ['token', '/token', 'POST'] as const
}

export function getPostTokenMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.token.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.token.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.token.post>[0]
      options?: Parameters<typeof client.token.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.token.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostToken<
  TError = Exclude<Awaited<ReturnType<typeof client.token.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.token.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.token.post>[0]
          options?: Parameters<typeof client.token.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTokenMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUnfreezeAccountMutationKey() {
  return ['unfreeze-account', '/unfreeze-account', 'POST'] as const
}

export function getPostUnfreezeAccountMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['unfreeze-account']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['unfreeze-account']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['unfreeze-account']['post']>[0]
      options?: Parameters<(typeof client)['unfreeze-account']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUnfreezeAccountMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['unfreeze-account'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUnfreezeAccount<
  TError = Exclude<Awaited<ReturnType<(typeof client)['unfreeze-account']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['unfreeze-account']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client)['unfreeze-account']['post']>[0]
          options?: Parameters<(typeof client)['unfreeze-account']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUnfreezeAccountMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUserGroupsQueryKey() {
  return ['user-groups', '/user-groups'] as const
}

export function getUserGroupsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['user-groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['user-groups']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['user-groups']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['user-groups']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUserGroupsQueryKey>
  >({
    queryKey: getUserGroupsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['user-groups'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUserGroups<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['user-groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['user-groups']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['user-groups']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['user-groups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUserGroupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUserGroups<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['user-groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['user-groups']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['user-groups']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['user-groups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUserGroupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getUsersQueryKey(options?: Parameters<typeof client.users.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users', keyArgs] as const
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
    queryKey: getUsersQueryKey(options),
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

export function getPostUsersMutationKey() {
  return ['users', '/users', 'POST'] as const
}

export function getPostUsersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.users.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.users.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.users.post>[0]
      options?: Parameters<typeof client.users.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.users.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.users.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.users.post>[0]
          options?: Parameters<typeof client.users.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUsersAvailableVendorsMutationKey() {
  return ['users', '/users/available-vendors', 'POST'] as const
}

export function getPostUsersAvailableVendorsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.users)['available-vendors']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.users)['available-vendors']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.users)['available-vendors']['post']>[0]
      options?: Parameters<(typeof client.users)['available-vendors']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersAvailableVendorsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users['available-vendors'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersAvailableVendors<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.users)['available-vendors']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.users)['available-vendors']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.users)['available-vendors']['post']>[0]
          options?: Parameters<(typeof client.users)['available-vendors']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersAvailableVendorsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUsersFilterMutationKey() {
  return ['users', '/users/filter', 'POST'] as const
}

export function getPostUsersFilterMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.users.filter.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.users.filter.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.users.filter.post>[0]
      options?: Parameters<typeof client.users.filter.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersFilterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.filter.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersFilter<
  TError = Exclude<Awaited<ReturnType<typeof client.users.filter.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.users.filter.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.users.filter.post>[0]
          options?: Parameters<typeof client.users.filter.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersFilterMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUsersSendPasswordReminderMutationKey() {
  return ['users', '/users/send-password-reminder', 'POST'] as const
}

export function getPostUsersSendPasswordReminderMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.users)['send-password-reminder']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.users)['send-password-reminder']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.users)['send-password-reminder']['post']>[0]
      options?: Parameters<(typeof client.users)['send-password-reminder']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersSendPasswordReminderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users['send-password-reminder'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersSendPasswordReminder<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.users)['send-password-reminder']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.users)['send-password-reminder']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.users)['send-password-reminder']['post']>[0]
          options?: Parameters<(typeof client.users)['send-password-reminder']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersSendPasswordReminderMutationOptions<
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

export function getUsersTagsQueryKey() {
  return ['users', '/users/tags'] as const
}

export function getUsersTagsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.users.tags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.tags.get>>['error'], null>,
>(options?: Parameters<typeof client.users.tags.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.users.tags.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUsersTagsQueryKey>
  >({
    queryKey: getUsersTagsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.users.tags.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUsersTags<
  TData = Extract<Awaited<ReturnType<typeof client.users.tags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.tags.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.users.tags.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUsersTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.tags.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUsersTagsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUsersTags<
  TData = Extract<Awaited<ReturnType<typeof client.users.tags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.tags.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.users.tags.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUsersTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.tags.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUsersTagsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getUserIdQueryKey(params: Parameters<typeof client>[0]) {
  return ['{userId}', '/{userId}', params] as const
}

export function getUserIdQueryOptions<
  TData = Extract<Awaited<ReturnType<ReturnType<typeof client>['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['get']>>['error'], null>,
>(params: Parameters<typeof client>[0], options?: Parameters<ReturnType<typeof client>['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUserIdQueryKey>
  >({
    queryKey: getUserIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUserId<
  TData = Extract<Awaited<ReturnType<ReturnType<typeof client>['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['get']>>['error'], null>,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<ReturnType<typeof client>['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUserIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUserIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUserId<
  TData = Extract<Awaited<ReturnType<ReturnType<typeof client>['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['get']>>['error'], null>,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<ReturnType<typeof client>['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getUserIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUserIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostUserIdMutationKey() {
  return ['{userId}', '/{userId}', 'POST'] as const
}

export function getPostUserIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client>['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client>['post']>[0]
      options?: Parameters<ReturnType<typeof client>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<ReturnType<typeof client>['post']>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client>['post']>[0]
          options?: Parameters<ReturnType<typeof client>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUserIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUserIdApproveMutationKey() {
  return ['{userId}', '/{userId}/approve', 'POST'] as const
}

export function getPostUserIdApproveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['approve']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['approve']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client>['approve']['post']>[0]
      options?: Parameters<ReturnType<typeof client>['approve']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserIdApproveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).approve.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserIdApprove<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['approve']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['approve']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client>['approve']['post']>[0]
          options?: Parameters<ReturnType<typeof client>['approve']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUserIdApproveMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteUserIdDeleteAccountMutationKey() {
  return ['{userId}', '/{userId}/delete-account', 'DELETE'] as const
}

export function getDeleteUserIdDeleteAccountMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['delete-account']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['delete-account']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client>['delete-account']['delete']>[0]
      options?: Parameters<ReturnType<typeof client>['delete-account']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteUserIdDeleteAccountMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)['delete-account'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteUserIdDeleteAccount<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['delete-account']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['delete-account']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client>['delete-account']['delete']>[0]
          options?: Parameters<ReturnType<typeof client>['delete-account']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteUserIdDeleteAccountMutationOptions<TError, TOnMutateResult>(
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

export function getUserIdDocumentsQueryKey(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['documents']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{userId}', '/{userId}/documents', params, keyArgs] as const
}

export function getUserIdDocumentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['documents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['documents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['documents']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['documents']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserIdDocumentsQueryKey>
  >({
    queryKey: getUserIdDocumentsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).documents.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUserIdDocuments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['documents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['documents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['documents']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserIdDocumentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['documents']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUserIdDocumentsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUserIdDocuments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['documents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['documents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['documents']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserIdDocumentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['documents']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUserIdDocumentsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostUserIdDowngradeProofreaderMutationKey() {
  return ['{userId}', '/{userId}/downgrade-proofreader', 'POST'] as const
}

export function getPostUserIdDowngradeProofreaderMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['downgrade-proofreader']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['downgrade-proofreader']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client>['downgrade-proofreader']['post']>[0]
      options?: Parameters<ReturnType<typeof client>['downgrade-proofreader']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserIdDowngradeProofreaderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)['downgrade-proofreader'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserIdDowngradeProofreader<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['downgrade-proofreader']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['downgrade-proofreader']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client>['downgrade-proofreader']['post']>[0]
          options?: Parameters<ReturnType<typeof client>['downgrade-proofreader']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUserIdDowngradeProofreaderMutationOptions<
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

export function getUserIdEarningsQueryKey(params: Parameters<typeof client>[0]) {
  return ['{userId}', '/{userId}/earnings', params] as const
}

export function getUserIdEarningsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['earnings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['earnings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['earnings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['earnings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserIdEarningsQueryKey>
  >({
    queryKey: getUserIdEarningsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).earnings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUserIdEarnings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['earnings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['earnings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['earnings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserIdEarningsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['earnings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUserIdEarningsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUserIdEarnings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['earnings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['earnings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['earnings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserIdEarningsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['earnings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUserIdEarningsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostUserIdFreezeAccountMutationKey() {
  return ['{userId}', '/{userId}/freeze-account', 'POST'] as const
}

export function getPostUserIdFreezeAccountMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['freeze-account']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['freeze-account']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client>['freeze-account']['post']>[0]
      options?: Parameters<ReturnType<typeof client>['freeze-account']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserIdFreezeAccountMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)['freeze-account'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserIdFreezeAccount<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['freeze-account']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['freeze-account']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client>['freeze-account']['post']>[0]
          options?: Parameters<ReturnType<typeof client>['freeze-account']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUserIdFreezeAccountMutationOptions<TError, TOnMutateResult>(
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

export function getPostUserIdMakeProofreaderMutationKey() {
  return ['{userId}', '/{userId}/make-proofreader', 'POST'] as const
}

export function getPostUserIdMakeProofreaderMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['make-proofreader']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['make-proofreader']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client>['make-proofreader']['post']>[0]
      options?: Parameters<ReturnType<typeof client>['make-proofreader']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserIdMakeProofreaderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)['make-proofreader'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserIdMakeProofreader<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['make-proofreader']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['make-proofreader']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client>['make-proofreader']['post']>[0]
          options?: Parameters<ReturnType<typeof client>['make-proofreader']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUserIdMakeProofreaderMutationOptions<TError, TOnMutateResult>(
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

export function getPostUserIdNotificationsSubscribeMutationKey() {
  return ['{userId}', '/{userId}/notifications/subscribe', 'POST'] as const
}

export function getPostUserIdNotificationsSubscribeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['notifications']['subscribe']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['notifications']['subscribe']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client>['notifications']['subscribe']['post']>[0]
      options?: Parameters<ReturnType<typeof client>['notifications']['subscribe']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserIdNotificationsSubscribeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).notifications.subscribe.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserIdNotificationsSubscribe<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['notifications']['subscribe']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['notifications']['subscribe']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client>['notifications']['subscribe']['post']>[0]
          options?: Parameters<ReturnType<typeof client>['notifications']['subscribe']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUserIdNotificationsSubscribeMutationOptions<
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

export function getPostUserIdNotificationsUnsubscribeMutationKey() {
  return ['{userId}', '/{userId}/notifications/unsubscribe', 'POST'] as const
}

export function getPostUserIdNotificationsUnsubscribeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['notifications']['unsubscribe']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['notifications']['unsubscribe']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client>['notifications']['unsubscribe']['post']>[0]
      options?: Parameters<ReturnType<typeof client>['notifications']['unsubscribe']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserIdNotificationsUnsubscribeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).notifications.unsubscribe.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserIdNotificationsUnsubscribe<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['notifications']['unsubscribe']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['notifications']['unsubscribe']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client>['notifications']['unsubscribe']['post']>[0]
          options?: Parameters<ReturnType<typeof client>['notifications']['unsubscribe']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUserIdNotificationsUnsubscribeMutationOptions<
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

export function getUserIdPaymentQueryKey(params: Parameters<typeof client>[0]) {
  return ['{userId}', '/{userId}/payment', params] as const
}

export function getUserIdPaymentQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['payment']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['payment']['get']>>['error'], null>,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['payment']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['payment']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserIdPaymentQueryKey>
  >({
    queryKey: getUserIdPaymentQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).payment.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUserIdPayment<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['payment']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['payment']['get']>>['error'], null>,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['payment']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserIdPaymentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['payment']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUserIdPaymentQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUserIdPayment<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['payment']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['payment']['get']>>['error'], null>,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['payment']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserIdPaymentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['payment']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUserIdPaymentQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostUserIdPaymentMutationKey() {
  return ['{userId}', '/{userId}/payment', 'POST'] as const
}

export function getPostUserIdPaymentMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['payment']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['payment']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client>['payment']['post']>[0]
      options?: Parameters<ReturnType<typeof client>['payment']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserIdPaymentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).payment.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserIdPayment<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['payment']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['payment']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client>['payment']['post']>[0]
          options?: Parameters<ReturnType<typeof client>['payment']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUserIdPaymentMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getUserIdPermissionsQueryKey(params: Parameters<typeof client>[0]) {
  return ['{userId}', '/{userId}/permissions', params] as const
}

export function getUserIdPermissionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['permissions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['permissions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['permissions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['permissions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserIdPermissionsQueryKey>
  >({
    queryKey: getUserIdPermissionsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).permissions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUserIdPermissions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['permissions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['permissions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['permissions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserIdPermissionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['permissions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUserIdPermissionsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUserIdPermissions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['permissions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['permissions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['permissions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserIdPermissionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['permissions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUserIdPermissionsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostUserIdProfilePictureMutationKey() {
  return ['{userId}', '/{userId}/profile-picture', 'POST'] as const
}

export function getPostUserIdProfilePictureMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['profile-picture']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['profile-picture']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client>['profile-picture']['post']>[0]
      options?: Parameters<ReturnType<typeof client>['profile-picture']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserIdProfilePictureMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)['profile-picture'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserIdProfilePicture<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['profile-picture']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['profile-picture']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client>['profile-picture']['post']>[0]
          options?: Parameters<ReturnType<typeof client>['profile-picture']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUserIdProfilePictureMutationOptions<TError, TOnMutateResult>(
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

export function getUserIdProjectsVendorQueryKey(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['projects']['vendor']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{userId}', '/{userId}/projects/vendor', params, keyArgs] as const
}

export function getUserIdProjectsVendorQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['projects']['vendor']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['projects']['vendor']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['projects']['vendor']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['projects']['vendor']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserIdProjectsVendorQueryKey>
  >({
    queryKey: getUserIdProjectsVendorQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).projects.vendor.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUserIdProjectsVendor<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['projects']['vendor']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['projects']['vendor']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['projects']['vendor']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserIdProjectsVendorQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['projects']['vendor']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserIdProjectsVendorQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserIdProjectsVendor<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['projects']['vendor']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['projects']['vendor']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['projects']['vendor']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserIdProjectsVendorQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['projects']['vendor']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserIdProjectsVendorQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostUserIdRejectMutationKey() {
  return ['{userId}', '/{userId}/reject', 'POST'] as const
}

export function getPostUserIdRejectMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['reject']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['reject']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client>['reject']['post']>[0]
      options?: Parameters<ReturnType<typeof client>['reject']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserIdRejectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).reject.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserIdReject<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['reject']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['reject']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client>['reject']['post']>[0]
          options?: Parameters<ReturnType<typeof client>['reject']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUserIdRejectMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUserIdResendEmailConfirmationMutationKey() {
  return ['{userId}', '/{userId}/resend-email-confirmation', 'POST'] as const
}

export function getPostUserIdResendEmailConfirmationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['resend-email-confirmation']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['resend-email-confirmation']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client>['resend-email-confirmation']['post']>[0]
      options?: Parameters<ReturnType<typeof client>['resend-email-confirmation']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserIdResendEmailConfirmationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)['resend-email-confirmation'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserIdResendEmailConfirmation<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['resend-email-confirmation']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['resend-email-confirmation']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client>['resend-email-confirmation']['post']>[0]
          options?: Parameters<ReturnType<typeof client>['resend-email-confirmation']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUserIdResendEmailConfirmationMutationOptions<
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

export function getUserIdResponsivityQueryKey(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['responsivity']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{userId}', '/{userId}/responsivity', params, keyArgs] as const
}

export function getUserIdResponsivityQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['responsivity']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['responsivity']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['responsivity']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['responsivity']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserIdResponsivityQueryKey>
  >({
    queryKey: getUserIdResponsivityQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).responsivity.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUserIdResponsivity<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['responsivity']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['responsivity']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['responsivity']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserIdResponsivityQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['responsivity']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUserIdResponsivityQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUserIdResponsivity<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['responsivity']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['responsivity']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['responsivity']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserIdResponsivityQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['responsivity']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUserIdResponsivityQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getUserIdStatsQueryKey(params: Parameters<typeof client>[0]) {
  return ['{userId}', '/{userId}/stats', params] as const
}

export function getUserIdStatsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['stats']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['stats']['get']>>['error'], null>,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['stats']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['stats']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserIdStatsQueryKey>
  >({
    queryKey: getUserIdStatsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).stats.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUserIdStats<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['stats']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['stats']['get']>>['error'], null>,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['stats']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserIdStatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['stats']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUserIdStatsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUserIdStats<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['stats']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['stats']['get']>>['error'], null>,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['stats']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserIdStatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['stats']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUserIdStatsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getUserIdStatsPopularPairsQueryKey(params: Parameters<typeof client>[0]) {
  return ['{userId}', '/{userId}/stats/popular-pairs', params] as const
}

export function getUserIdStatsPopularPairsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['stats']['popular-pairs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['stats']['popular-pairs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['stats']['popular-pairs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['stats']['popular-pairs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserIdStatsPopularPairsQueryKey>
  >({
    queryKey: getUserIdStatsPopularPairsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).stats['popular-pairs'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUserIdStatsPopularPairs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['stats']['popular-pairs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['stats']['popular-pairs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['stats']['popular-pairs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserIdStatsPopularPairsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['stats']['popular-pairs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserIdStatsPopularPairsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserIdStatsPopularPairs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['stats']['popular-pairs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['stats']['popular-pairs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['stats']['popular-pairs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserIdStatsPopularPairsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['stats']['popular-pairs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserIdStatsPopularPairsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUserIdStatsProjectsQueryKey(params: Parameters<typeof client>[0]) {
  return ['{userId}', '/{userId}/stats/projects', params] as const
}

export function getUserIdStatsProjectsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['stats']['projects']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['stats']['projects']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['stats']['projects']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['stats']['projects']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserIdStatsProjectsQueryKey>
  >({
    queryKey: getUserIdStatsProjectsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).stats.projects.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUserIdStatsProjects<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['stats']['projects']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['stats']['projects']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['stats']['projects']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserIdStatsProjectsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['stats']['projects']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUserIdStatsProjectsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserIdStatsProjects<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['stats']['projects']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['stats']['projects']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['stats']['projects']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserIdStatsProjectsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['stats']['projects']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUserIdStatsProjectsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostUserIdSuspendMutationKey() {
  return ['{userId}', '/{userId}/suspend', 'POST'] as const
}

export function getPostUserIdSuspendMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['suspend']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['suspend']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client>['suspend']['post']>[0]
      options?: Parameters<ReturnType<typeof client>['suspend']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserIdSuspendMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).suspend.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserIdSuspend<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['suspend']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['suspend']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client>['suspend']['post']>[0]
          options?: Parameters<ReturnType<typeof client>['suspend']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUserIdSuspendMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUserIdUnfreezeAccountMutationKey() {
  return ['{userId}', '/{userId}/unfreeze-account', 'POST'] as const
}

export function getPostUserIdUnfreezeAccountMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['unfreeze-account']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['unfreeze-account']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client>['unfreeze-account']['post']>[0]
      options?: Parameters<ReturnType<typeof client>['unfreeze-account']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserIdUnfreezeAccountMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)['unfreeze-account'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserIdUnfreezeAccount<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['unfreeze-account']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['unfreeze-account']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client>['unfreeze-account']['post']>[0]
          options?: Parameters<ReturnType<typeof client>['unfreeze-account']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUserIdUnfreezeAccountMutationOptions<TError, TOnMutateResult>(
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

export function getUserIdUserGroupsQueryKey(params: Parameters<typeof client>[0]) {
  return ['{userId}', '/{userId}/user-groups', params] as const
}

export function getUserIdUserGroupsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['user-groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['user-groups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['user-groups']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['user-groups']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserIdUserGroupsQueryKey>
  >({
    queryKey: getUserIdUserGroupsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)['user-groups'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUserIdUserGroups<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['user-groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['user-groups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['user-groups']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserIdUserGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['user-groups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUserIdUserGroupsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUserIdUserGroups<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['user-groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['user-groups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['user-groups']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserIdUserGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['user-groups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUserIdUserGroupsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostUserIdUserGroupsMutationKey() {
  return ['{userId}', '/{userId}/user-groups', 'POST'] as const
}

export function getPostUserIdUserGroupsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['user-groups']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['user-groups']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client>['user-groups']['post']>[0]
      options?: Parameters<ReturnType<typeof client>['user-groups']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserIdUserGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)['user-groups'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserIdUserGroups<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['user-groups']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['user-groups']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client>['user-groups']['post']>[0]
          options?: Parameters<ReturnType<typeof client>['user-groups']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUserIdUserGroupsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
