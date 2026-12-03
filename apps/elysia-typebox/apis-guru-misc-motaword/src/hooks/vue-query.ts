import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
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

export function getIndexQueryOptions(options?: Parameters<typeof client.get>[0]) {
  return {
    queryKey: getIndexQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useIndex<
  TData = Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
          ReturnType<typeof getIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getIndexQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAsyncDownloadQueryKey(options: Parameters<typeof client.async.download.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['async', '/async/download', keyArgs] as const
}

export function getAsyncDownloadQueryOptions(
  options: Parameters<typeof client.async.download.get>[0],
) {
  return {
    queryKey: getAsyncDownloadQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.async.download.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAsyncDownload<
  TData = Extract<Awaited<ReturnType<typeof client.async.download.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.async.download.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.async.download.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.async.download.get>>, { error: null }>['data'],
          ReturnType<typeof getAsyncDownloadQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.async.download.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAsyncDownloadQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.async.download.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBlogsQueryKey(options?: Parameters<typeof client.blogs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['blogs', '/blogs', keyArgs] as const
}

export function getBlogsQueryOptions(options?: Parameters<typeof client.blogs.get>[0]) {
  return {
    queryKey: getBlogsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.blogs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBlogs<
  TData = Extract<Awaited<ReturnType<typeof client.blogs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.blogs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.blogs.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.blogs.get>>, { error: null }>['data'],
          ReturnType<typeof getBlogsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.blogs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBlogsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.blogs.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteCacheKeyMutationKey() {
  return ['cache', '/cache/{key}', 'DELETE'] as const
}

export function getDeleteCacheKeyMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.cache>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.cache>[0]>) {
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
      const { data, error } = await client.cache(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCacheKey<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.cache>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.cache>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getCommissionsQueryOptions(options?: Parameters<typeof client.commissions.get>[0]) {
  return {
    queryKey: getCommissionsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.commissions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCommissions<
  TData = Extract<Awaited<ReturnType<typeof client.commissions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.commissions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.commissions.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.commissions.get>>, { error: null }>['data'],
          ReturnType<typeof getCommissionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.commissions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCommissionsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.commissions.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.commissions.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.commissions.post>[0]
            options?: Parameters<typeof client.commissions.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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

export function getContinuousProjectsQueryOptions(
  options?: Parameters<typeof client.continuous_projects.get>[0],
) {
  return {
    queryKey: getContinuousProjectsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.continuous_projects.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.continuous_projects.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.continuous_projects.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getContinuousProjectsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.continuous_projects.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getContinuousProjectsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.continuous_projects.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.continuous_projects>[0]>,
) {
  return ['continuous_projects', '/continuous_projects/{id}', toValue(params)] as const
}

export function getContinuousProjectsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.continuous_projects>[0]>,
  options?: Parameters<ReturnType<typeof client.continuous_projects>['get']>[0],
) {
  return {
    queryKey: computed(() => getContinuousProjectsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .continuous_projects(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.continuous_projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.continuous_projects>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.continuous_projects>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getContinuousProjectsIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getContinuousProjectsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .continuous_projects(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.continuous_projects>[0]>) {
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
      const { data, error } = await client.continuous_projects(toValue(params)).post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.continuous_projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.continuous_projects>[0]>) {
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
      const { data, error } = await client
        .continuous_projects(toValue(params))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.continuous_projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.continuous_projects>[0]>,
) {
  return [
    'continuous_projects',
    '/continuous_projects/{id}/analytics-token',
    toValue(params),
  ] as const
}

export function getContinuousProjectsIdAnalyticsTokenQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.continuous_projects>[0]>,
  options?: Parameters<ReturnType<typeof client.continuous_projects>['analytics-token']['get']>[0],
) {
  return {
    queryKey: computed(() => getContinuousProjectsIdAnalyticsTokenQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .continuous_projects(toValue(params))
        ['analytics-token'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.continuous_projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.continuous_projects>['analytics-token']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.continuous_projects>['analytics-token']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getContinuousProjectsIdAnalyticsTokenQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getContinuousProjectsIdAnalyticsTokenQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .continuous_projects(toValue(params))
          ['analytics-token'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.continuous_projects>[0]>) {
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
        .continuous_projects(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.continuous_projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.continuous_projects>[0]>) {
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
      const { data, error } = await client
        .continuous_projects(toValue(params))
        .complete.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.continuous_projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.continuous_projects>['complete']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.continuous_projects>['complete']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.continuous_projects>['complete']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.continuous_projects>[0]>) {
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
        .continuous_projects(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.continuous_projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.continuous_projects>['documents']['quote']['post']
              >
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.continuous_projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.continuous_projects>['documents']>[0]
  >,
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
        .continuous_projects(toValue(params))
        .documents(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.continuous_projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.continuous_projects>['documents']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.continuous_projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.continuous_projects>['documents']>[0]
  >,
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
        .continuous_projects(toValue(params))
        .documents(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.continuous_projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.continuous_projects>['documents']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
              ReturnType<
                ReturnType<typeof client.continuous_projects>['documents']
              >['quote']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.continuous_projects>['documents']
              >['quote']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.continuous_projects>[0]>) {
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
        .continuous_projects(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.continuous_projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.continuous_projects>['languages']['quote']['post']
              >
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.continuous_projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.continuous_projects>['languages']>[0]
  >,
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
        .continuous_projects(toValue(params))
        .languages(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.continuous_projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.continuous_projects>['languages']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.continuous_projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.continuous_projects>['languages']>[0]
  >,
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
        .continuous_projects(toValue(params))
        .languages(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.continuous_projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.continuous_projects>['languages']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
              ReturnType<
                ReturnType<typeof client.continuous_projects>['languages']
              >['quote']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.continuous_projects>['languages']
              >['quote']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.continuous_projects>[0]>,
) {
  return ['continuous_projects', '/continuous_projects/{id}/subscription', toValue(params)] as const
}

export function getContinuousProjectsIdSubscriptionQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.continuous_projects>[0]>,
  options?: Parameters<ReturnType<typeof client.continuous_projects>['subscription']['get']>[0],
) {
  return {
    queryKey: computed(() => getContinuousProjectsIdSubscriptionQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .continuous_projects(toValue(params))
        .subscription.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.continuous_projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.continuous_projects>['subscription']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.continuous_projects>['subscription']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getContinuousProjectsIdSubscriptionQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getContinuousProjectsIdSubscriptionQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .continuous_projects(toValue(params))
          .subscription.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.continuous_projects>[0]>) {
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
        .continuous_projects(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.continuous_projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.continuous_projects>['subscription']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.continuous_projects>['subscription']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.continuous_projects>['subscription']['put']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.continuous_projects>[0]>) {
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
        .continuous_projects(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.continuous_projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.continuous_projects>['subscription']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.continuous_projects>['subscription']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.continuous_projects>['subscription']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.continuous_projects>[0]>) {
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
        .continuous_projects(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.continuous_projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.continuous_projects>[0]>) {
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
        .continuous_projects(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.continuous_projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.continuous_projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.continuous_projects>['translate']>[0]
  >,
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
        .continuous_projects(toValue(params))
        .translate(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.continuous_projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.continuous_projects>['translate']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.continuous_projects>[0]>,
  options?: Parameters<ReturnType<typeof client.continuous_projects>['documents']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'continuous_projects',
    '/continuous_projects/{projectId}/documents',
    toValue(params),
    keyArgs,
  ] as const
}

export function getContinuousProjectsProjectIdDocumentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.continuous_projects>[0]>,
  options?: Parameters<ReturnType<typeof client.continuous_projects>['documents']['get']>[0],
) {
  return {
    queryKey: computed(() => getContinuousProjectsProjectIdDocumentsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .continuous_projects(toValue(params))
        .documents.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.continuous_projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.continuous_projects>['documents']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.continuous_projects>['documents']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getContinuousProjectsProjectIdDocumentsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getContinuousProjectsProjectIdDocumentsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .continuous_projects(toValue(params))
          .documents.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.continuous_projects>[0]>) {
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
      const { data, error } = await client
        .continuous_projects(toValue(params))
        .documents.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.continuous_projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.continuous_projects>[0]>) {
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
        .continuous_projects(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.continuous_projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.continuous_projects>[0]>) {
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
        .continuous_projects(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.continuous_projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.continuous_projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.continuous_projects>['documents']>[0]
  >,
) {
  return [
    'continuous_projects',
    '/continuous_projects/{projectId}/documents/{documentId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getContinuousProjectsProjectIdDocumentsDocumentIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.continuous_projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.continuous_projects>['documents']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.continuous_projects>['documents']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getContinuousProjectsProjectIdDocumentsDocumentIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .continuous_projects(toValue(params))
        .documents(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.continuous_projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.continuous_projects>['documents']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.continuous_projects>['documents']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getContinuousProjectsProjectIdDocumentsDocumentIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getContinuousProjectsProjectIdDocumentsDocumentIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .continuous_projects(toValue(params))
          .documents(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.continuous_projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.continuous_projects>['documents']>[0]
  >,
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
        .continuous_projects(toValue(params))
        .documents(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.continuous_projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.continuous_projects>['documents']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.continuous_projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.continuous_projects>['documents']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.continuous_projects>['documents']>['progress']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'continuous_projects',
    '/continuous_projects/{projectId}/documents/{documentId}/progress',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getContinuousProjectsProjectIdDocumentsDocumentIdProgressQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.continuous_projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.continuous_projects>['documents']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.continuous_projects>['documents']>['progress']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getContinuousProjectsProjectIdDocumentsDocumentIdProgressQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .continuous_projects(toValue(params))
        .documents(toValue(params2))
        .progress.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.continuous_projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.continuous_projects>['documents']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getContinuousProjectsProjectIdDocumentsDocumentIdProgressQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getContinuousProjectsProjectIdDocumentsDocumentIdProgressQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .continuous_projects(toValue(params))
          .documents(toValue(params2))
          .progress.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getContinuousProjectsProjectIdDocumentsDocumentIdStringsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.continuous_projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.continuous_projects>['documents']>[0]
  >,
) {
  return [
    'continuous_projects',
    '/continuous_projects/{projectId}/documents/{documentId}/strings',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getContinuousProjectsProjectIdDocumentsDocumentIdStringsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.continuous_projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.continuous_projects>['documents']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.continuous_projects>['documents']>['strings']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getContinuousProjectsProjectIdDocumentsDocumentIdStringsQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .continuous_projects(toValue(params))
        .documents(toValue(params2))
        .strings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.continuous_projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.continuous_projects>['documents']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getContinuousProjectsProjectIdDocumentsDocumentIdStringsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getContinuousProjectsProjectIdDocumentsDocumentIdStringsQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .continuous_projects(toValue(params))
          .documents(toValue(params2))
          .strings.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getContinuousProjectsProjectIdInvoicesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.continuous_projects>[0]>,
) {
  return [
    'continuous_projects',
    '/continuous_projects/{projectId}/invoices',
    toValue(params),
  ] as const
}

export function getContinuousProjectsProjectIdInvoicesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.continuous_projects>[0]>,
  options?: Parameters<ReturnType<typeof client.continuous_projects>['invoices']['get']>[0],
) {
  return {
    queryKey: computed(() => getContinuousProjectsProjectIdInvoicesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .continuous_projects(toValue(params))
        .invoices.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.continuous_projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.continuous_projects>['invoices']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.continuous_projects>['invoices']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getContinuousProjectsProjectIdInvoicesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getContinuousProjectsProjectIdInvoicesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .continuous_projects(toValue(params))
          .invoices.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getContinuousProjectsProjectIdProgressQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.continuous_projects>[0]>,
  options?: Parameters<ReturnType<typeof client.continuous_projects>['progress']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'continuous_projects',
    '/continuous_projects/{projectId}/progress',
    toValue(params),
    keyArgs,
  ] as const
}

export function getContinuousProjectsProjectIdProgressQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.continuous_projects>[0]>,
  options?: Parameters<ReturnType<typeof client.continuous_projects>['progress']['get']>[0],
) {
  return {
    queryKey: computed(() => getContinuousProjectsProjectIdProgressQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .continuous_projects(toValue(params))
        .progress.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.continuous_projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.continuous_projects>['progress']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.continuous_projects>['progress']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getContinuousProjectsProjectIdProgressQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getContinuousProjectsProjectIdProgressQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .continuous_projects(toValue(params))
          .progress.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getContinuousProjectsProjectIdStringsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.continuous_projects>[0]>,
) {
  return [
    'continuous_projects',
    '/continuous_projects/{projectId}/strings',
    toValue(params),
  ] as const
}

export function getContinuousProjectsProjectIdStringsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.continuous_projects>[0]>,
  options?: Parameters<ReturnType<typeof client.continuous_projects>['strings']['get']>[0],
) {
  return {
    queryKey: computed(() => getContinuousProjectsProjectIdStringsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .continuous_projects(toValue(params))
        .strings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.continuous_projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.continuous_projects>['strings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.continuous_projects>['strings']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getContinuousProjectsProjectIdStringsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getContinuousProjectsProjectIdStringsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .continuous_projects(toValue(params))
          .strings.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getContinuousProjectsProjectIdStringsCachedQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.continuous_projects>[0]>,
  options?: Parameters<
    ReturnType<typeof client.continuous_projects>['strings']['cached']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'continuous_projects',
    '/continuous_projects/{projectId}/strings/cached',
    toValue(params),
    keyArgs,
  ] as const
}

export function getContinuousProjectsProjectIdStringsCachedQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.continuous_projects>[0]>,
  options?: Parameters<
    ReturnType<typeof client.continuous_projects>['strings']['cached']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getContinuousProjectsProjectIdStringsCachedQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .continuous_projects(toValue(params))
        .strings.cached.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.continuous_projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.continuous_projects>['strings']['cached']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.continuous_projects>['strings']['cached']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getContinuousProjectsProjectIdStringsCachedQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getContinuousProjectsProjectIdStringsCachedQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .continuous_projects(toValue(params))
          .strings.cached.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.continuous_projects>[0]>) {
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
        .continuous_projects(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.continuous_projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.continuous_projects>['strings']['cached']['delete']
              >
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.continuous_projects>[0]>) {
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
        .continuous_projects(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.continuous_projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.continuous_projects>[0]>,
) {
  return [
    'continuous_projects',
    '/continuous_projects/{projectId}/widgets',
    toValue(params),
  ] as const
}

export function getContinuousProjectsProjectIdWidgetsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.continuous_projects>[0]>,
  options?: Parameters<ReturnType<typeof client.continuous_projects>['widgets']['get']>[0],
) {
  return {
    queryKey: computed(() => getContinuousProjectsProjectIdWidgetsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .continuous_projects(toValue(params))
        .widgets.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.continuous_projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.continuous_projects>['widgets']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.continuous_projects>['widgets']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getContinuousProjectsProjectIdWidgetsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getContinuousProjectsProjectIdWidgetsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .continuous_projects(toValue(params))
          .widgets.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.continuous_projects>[0]>) {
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
      const { data, error } = await client
        .continuous_projects(toValue(params))
        .widgets.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.continuous_projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.continuous_projects>['widgets']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.continuous_projects>['widgets']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.continuous_projects>['widgets']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.continuous_projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.continuous_projects>['widgets']>[0]
  >,
) {
  return [
    'continuous_projects',
    '/continuous_projects/{projectId}/widgets/{widgetId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getContinuousProjectsProjectIdWidgetsWidgetIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.continuous_projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.continuous_projects>['widgets']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.continuous_projects>['widgets']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getContinuousProjectsProjectIdWidgetsWidgetIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .continuous_projects(toValue(params))
        .widgets(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.continuous_projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.continuous_projects>['widgets']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.continuous_projects>['widgets']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.continuous_projects>['widgets']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getContinuousProjectsProjectIdWidgetsWidgetIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getContinuousProjectsProjectIdWidgetsWidgetIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .continuous_projects(toValue(params))
          .widgets(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.continuous_projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.continuous_projects>['widgets']>[0]
  >,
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
        .continuous_projects(toValue(params))
        .widgets(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.continuous_projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.continuous_projects>['widgets']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.continuous_projects>['widgets']>['post']
              >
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.continuous_projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.continuous_projects>['widgets']>[0]
  >,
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
        .continuous_projects(toValue(params))
        .widgets(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.continuous_projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.continuous_projects>['widgets']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.continuous_projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.continuous_projects>['widgets']>[0]
  >,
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
        .continuous_projects(toValue(params))
        .widgets(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.continuous_projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.continuous_projects>['widgets']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getCorporateQueryOptions(options?: Parameters<typeof client.corporate.get>[0]) {
  return {
    queryKey: getCorporateQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.corporate.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCorporate<
  TData = Extract<Awaited<ReturnType<typeof client.corporate.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.corporate.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.corporate.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.corporate.get>>, { error: null }>['data'],
          ReturnType<typeof getCorporateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.corporate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCorporateQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.corporate.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCorporatePermissionsQueryKey() {
  return ['corporate', '/corporate/permissions'] as const
}

export function getCorporatePermissionsQueryOptions(
  options?: Parameters<typeof client.corporate.permissions.get>[0],
) {
  return {
    queryKey: getCorporatePermissionsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.corporate.permissions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.corporate.permissions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.corporate.permissions.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCorporatePermissionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.corporate.permissions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCorporatePermissionsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.corporate.permissions.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCorporateUserGroupsQueryKey() {
  return ['corporate', '/corporate/user-groups'] as const
}

export function getCorporateUserGroupsQueryOptions(
  options?: Parameters<(typeof client.corporate)['user-groups']['get']>[0],
) {
  return {
    queryKey: getCorporateUserGroupsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.corporate['user-groups'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.corporate)['user-groups']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.corporate)['user-groups']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCorporateUserGroupsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.corporate)['user-groups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCorporateUserGroupsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.corporate['user-groups'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getCorporateUsersQueryOptions(
  options?: Parameters<typeof client.corporate.users.get>[0],
) {
  return {
    queryKey: getCorporateUsersQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.corporate.users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCorporateUsers<
  TData = Extract<Awaited<ReturnType<typeof client.corporate.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.corporate.users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.corporate.users.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.corporate.users.get>>, { error: null }>['data'],
          ReturnType<typeof getCorporateUsersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.corporate.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCorporateUsersQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.corporate.users.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.corporate.users.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.corporate.users.post>[0]
            options?: Parameters<typeof client.corporate.users.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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

export function getCorporatesAllQueryOptions(
  options?: Parameters<typeof client.corporates.all.get>[0],
) {
  return {
    queryKey: getCorporatesAllQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.corporates.all.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCorporatesAll<
  TData = Extract<Awaited<ReturnType<typeof client.corporates.all.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.corporates.all.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.corporates.all.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.corporates.all.get>>, { error: null }>['data'],
          ReturnType<typeof getCorporatesAllQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.corporates.all.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCorporatesAllQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.corporates.all.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCorporatesCorporateIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.corporates>[0]>,
) {
  return ['corporates', '/corporates/{corporateId}', toValue(params)] as const
}

export function getCorporatesCorporateIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.corporates>[0]>,
  options?: Parameters<ReturnType<typeof client.corporates>['get']>[0],
) {
  return {
    queryKey: computed(() => getCorporatesCorporateIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .corporates(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCorporatesCorporateId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.corporates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.corporates>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.corporates>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.corporates>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.corporates>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCorporatesCorporateIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getCorporatesCorporateIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .corporates(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCorporatesCorporateIdPermissionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.corporates>[0]>,
) {
  return ['corporates', '/corporates/{corporateId}/permissions', toValue(params)] as const
}

export function getCorporatesCorporateIdPermissionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.corporates>[0]>,
  options?: Parameters<ReturnType<typeof client.corporates>['permissions']['get']>[0],
) {
  return {
    queryKey: computed(() => getCorporatesCorporateIdPermissionsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .corporates(toValue(params))
        .permissions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.corporates>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.corporates>['permissions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.corporates>['permissions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCorporatesCorporateIdPermissionsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getCorporatesCorporateIdPermissionsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .corporates(toValue(params))
          .permissions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCorporatesCorporateIdUserGroupsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.corporates>[0]>,
) {
  return ['corporates', '/corporates/{corporateId}/user-groups', toValue(params)] as const
}

export function getCorporatesCorporateIdUserGroupsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.corporates>[0]>,
  options?: Parameters<ReturnType<typeof client.corporates>['user-groups']['get']>[0],
) {
  return {
    queryKey: computed(() => getCorporatesCorporateIdUserGroupsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .corporates(toValue(params))
        ['user-groups'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.corporates>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.corporates>['user-groups']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.corporates>['user-groups']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCorporatesCorporateIdUserGroupsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getCorporatesCorporateIdUserGroupsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .corporates(toValue(params))
          ['user-groups'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.corporates>[0]>) {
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
      const { data, error } = await client
        .corporates(toValue(params))
        ['user-groups'].post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.corporates>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.corporates>[0]>,
) {
  return ['corporates', '/corporates/{corporateId}/users', toValue(params)] as const
}

export function getCorporatesCorporateIdUsersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.corporates>[0]>,
  options?: Parameters<ReturnType<typeof client.corporates>['users']['get']>[0],
) {
  return {
    queryKey: computed(() => getCorporatesCorporateIdUsersQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .corporates(toValue(params))
        .users.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.corporates>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.corporates>['users']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.corporates>['users']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCorporatesCorporateIdUsersQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getCorporatesCorporateIdUsersQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .corporates(toValue(params))
          .users.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getDocumentsQueryOptions(options?: Parameters<typeof client.documents.get>[0]) {
  return {
    queryKey: getDocumentsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.documents.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDocuments<
  TData = Extract<Awaited<ReturnType<typeof client.documents.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.documents.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.documents.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.documents.get>>, { error: null }>['data'],
          ReturnType<typeof getDocumentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.documents.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDocumentsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.documents.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDocumentsSubjectsQueryKey() {
  return ['documents', '/documents/subjects'] as const
}

export function getDocumentsSubjectsQueryOptions(
  options?: Parameters<typeof client.documents.subjects.get>[0],
) {
  return {
    queryKey: getDocumentsSubjectsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.documents.subjects.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.documents.subjects.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.documents.subjects.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDocumentsSubjectsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.documents.subjects.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDocumentsSubjectsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.documents.subjects.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDocumentsDocumentIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.documents>[0]>,
) {
  return ['documents', '/documents/{documentId}', toValue(params)] as const
}

export function getDocumentsDocumentIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.documents>[0]>,
  options?: Parameters<ReturnType<typeof client.documents>['get']>[0],
) {
  return {
    queryKey: computed(() => getDocumentsDocumentIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .documents(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDocumentsDocumentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.documents>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.documents>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.documents>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.documents>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.documents>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDocumentsDocumentIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getDocumentsDocumentIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .documents(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDocumentsDocumentIdProgressQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.documents>[0]>,
) {
  return ['documents', '/documents/{documentId}/progress', toValue(params)] as const
}

export function getDocumentsDocumentIdProgressQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.documents>[0]>,
  options?: Parameters<ReturnType<typeof client.documents>['progress']['get']>[0],
) {
  return {
    queryKey: computed(() => getDocumentsDocumentIdProgressQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .documents(toValue(params))
        .progress.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.documents>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.documents>['progress']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.documents>['progress']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDocumentsDocumentIdProgressQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getDocumentsDocumentIdProgressQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .documents(toValue(params))
          .progress.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.documents>[0]>) {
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
      const { data, error } = await client
        .documents(toValue(params))
        .regenerate_preview.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.documents>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.documents>['regenerate_preview']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.documents>['regenerate_preview']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.documents>['regenerate_preview']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.documents>[0]>,
  options?: Parameters<ReturnType<typeof client.documents>['similars']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['documents', '/documents/{documentId}/similars', toValue(params), keyArgs] as const
}

export function getDocumentsDocumentIdSimilarsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.documents>[0]>,
  options?: Parameters<ReturnType<typeof client.documents>['similars']['get']>[0],
) {
  return {
    queryKey: computed(() => getDocumentsDocumentIdSimilarsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .documents(toValue(params))
        .similars.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.documents>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.documents>['similars']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.documents>['similars']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDocumentsDocumentIdSimilarsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getDocumentsDocumentIdSimilarsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .documents(toValue(params))
          .similars.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.documents>[0]>) {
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
      const { data, error } = await client
        .documents(toValue(params))
        .use_as_draft.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.documents>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.documents>[0]>) {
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
      const { data, error } = await client
        .documents(toValue(params))
        .use_as_regular.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.documents>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getEarningsQueryOptions(options?: Parameters<typeof client.earnings.get>[0]) {
  return {
    queryKey: getEarningsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.earnings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEarnings<
  TData = Extract<Awaited<ReturnType<typeof client.earnings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.earnings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.earnings.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.earnings.get>>, { error: null }>['data'],
          ReturnType<typeof getEarningsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.earnings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEarningsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.earnings.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getFormatsQueryKey() {
  return ['formats', '/formats'] as const
}

export function getFormatsQueryOptions(options?: Parameters<typeof client.formats.get>[0]) {
  return {
    queryKey: getFormatsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.formats.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useFormats<
  TData = Extract<Awaited<ReturnType<typeof client.formats.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.formats.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.formats.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.formats.get>>, { error: null }>['data'],
          ReturnType<typeof getFormatsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.formats.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getFormatsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.formats.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getGlossaryQueryOptions(options?: Parameters<typeof client.glossary.get>[0]) {
  return {
    queryKey: getGlossaryQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.glossary.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGlossary<
  TData = Extract<Awaited<ReturnType<typeof client.glossary.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.glossary.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.glossary.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.glossary.get>>, { error: null }>['data'],
          ReturnType<typeof getGlossaryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.glossary.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGlossaryQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.glossary.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.glossary.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.glossary.post>[0]
            options?: Parameters<typeof client.glossary.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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

export function getIntegrationsTokenQueryOptions(
  options?: Parameters<typeof client.integrations.token.get>[0],
) {
  return {
    queryKey: getIntegrationsTokenQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.integrations.token.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.integrations.token.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.integrations.token.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getIntegrationsTokenQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.integrations.token.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getIntegrationsTokenQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.integrations.token.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getLanguagesQueryOptions(options?: Parameters<typeof client.languages.get>[0]) {
  return {
    queryKey: getLanguagesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.languages.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLanguages<
  TData = Extract<Awaited<ReturnType<typeof client.languages.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.languages.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.languages.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.languages.get>>, { error: null }>['data'],
          ReturnType<typeof getLanguagesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.languages.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLanguagesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.languages.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.location.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.location.post>[0]
            options?: Parameters<typeof client.location.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getMeQueryOptions(options?: Parameters<typeof client.me.get>[0]) {
  return {
    queryKey: getMeQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.me.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMe<
  TData = Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
          ReturnType<typeof getMeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMeQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.me.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.me.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.me.post>[0]
            options?: Parameters<typeof client.me.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.pam.chat.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.pam.chat.post>[0]
            options?: Parameters<typeof client.pam.chat.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.pam.profiles.client>[0]>,
) {
  return ['pam', '/pam/profiles/client/{clientId}', toValue(params)] as const
}

export function getPamProfilesClientClientIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.pam.profiles.client>[0]>,
  options?: Parameters<ReturnType<typeof client.pam.profiles.client>['get']>[0],
) {
  return {
    queryKey: computed(() => getPamProfilesClientClientIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.pam.profiles
        .client(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.pam.profiles.client>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.pam.profiles.client>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.pam.profiles.client>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPamProfilesClientClientIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getPamProfilesClientClientIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.pam.profiles
          .client(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPamProjectsProjectIdCompletionReportQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.pam.projects>[0]>,
) {
  return ['pam', '/pam/projects/{projectId}/completion-report', toValue(params)] as const
}

export function getPamProjectsProjectIdCompletionReportQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.pam.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.pam.projects>['completion-report']['get']>[0],
) {
  return {
    queryKey: computed(() => getPamProjectsProjectIdCompletionReportQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.pam
        .projects(toValue(params))
        ['completion-report'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.pam.projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.pam.projects>['completion-report']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.pam.projects>['completion-report']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPamProjectsProjectIdCompletionReportQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getPamProjectsProjectIdCompletionReportQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.pam
          .projects(toValue(params))
          ['completion-report'].get({
            ...clientOptions,
            fetch: { ...clientOptions?.fetch, signal },
          })
        if (error) throw error
        return data
      },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.password.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.password.post>[0]
            options?: Parameters<typeof client.password.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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

export function getPaymentQueryOptions(options?: Parameters<typeof client.payment.get>[0]) {
  return {
    queryKey: getPaymentQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.payment.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePayment<
  TData = Extract<Awaited<ReturnType<typeof client.payment.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.payment.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.payment.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.payment.get>>, { error: null }>['data'],
          ReturnType<typeof getPaymentQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.payment.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPaymentQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.payment.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.payment.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.payment.post>[0]
            options?: Parameters<typeof client.payment.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getPaymentCardIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.payment>[0]>,
) {
  return ['payment', '/payment/{cardId}', toValue(params)] as const
}

export function getPaymentCardIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.payment>[0]>,
  options?: Parameters<ReturnType<typeof client.payment>['get']>[0],
) {
  return {
    queryKey: computed(() => getPaymentCardIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .payment(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePaymentCardId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.payment>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.payment>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.payment>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.payment>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.payment>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPaymentCardIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.payment>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPaymentCardIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .payment(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.payment>[0]>) {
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
      const { data, error } = await client.payment(toValue(params)).delete.delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.payment>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.payment>[0]>) {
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
      const { data, error } = await client
        .payment(toValue(params))
        ['reset-payment-code'].post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.payment>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getPermissionsQueryOptions(options?: Parameters<typeof client.permissions.get>[0]) {
  return {
    queryKey: getPermissionsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.permissions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePermissions<
  TData = Extract<Awaited<ReturnType<typeof client.permissions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.permissions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.permissions.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.permissions.get>>, { error: null }>['data'],
          ReturnType<typeof getPermissionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.permissions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getPermissionsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.permissions.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getProjectsQueryOptions(options?: Parameters<typeof client.projects.get>[0]) {
  return {
    queryKey: getProjectsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.projects.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useProjects<
  TData = Extract<Awaited<ReturnType<typeof client.projects.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.projects.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.projects.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.projects.get>>, { error: null }>['data'],
          ReturnType<typeof getProjectsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.projects.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getProjectsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.projects.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.projects.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.projects.post>[0]
            options?: Parameters<typeof client.projects.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.projects)['from-internal-id']>[0]>,
) {
  return ['projects', '/projects/from-internal-id/{projectId}', toValue(params)] as const
}

export function getProjectsFromInternalIdProjectIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.projects)['from-internal-id']>[0]>,
  options?: Parameters<ReturnType<(typeof client.projects)['from-internal-id']>['get']>[0],
) {
  return {
    queryKey: computed(() => getProjectsFromInternalIdProjectIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.projects['from-internal-id'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.projects)['from-internal-id']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.projects)['from-internal-id']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.projects)['from-internal-id']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectsFromInternalIdProjectIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getProjectsFromInternalIdProjectIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.projects['from-internal-id'](toValue(params)).get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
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

export function getProjectsVendorQueryOptions(
  options?: Parameters<typeof client.projects.vendor.get>[0],
) {
  return {
    queryKey: getProjectsVendorQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.projects.vendor.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useProjectsVendor<
  TData = Extract<Awaited<ReturnType<typeof client.projects.vendor.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.projects.vendor.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.projects.vendor.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.projects.vendor.get>>, { error: null }>['data'],
          ReturnType<typeof getProjectsVendorQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.projects.vendor.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getProjectsVendorQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.projects.vendor.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getProjectsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.projects>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['projects', '/projects/{id}', toValue(params), keyArgs] as const
}

export function getProjectsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.projects>['get']>[0],
) {
  return {
    queryKey: computed(() => getProjectsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .projects(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useProjectsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getProjectsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .projects(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutProjectsIdMutationKey() {
  return ['projects', '/projects/{id}', 'PUT'] as const
}

export function getPutProjectsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.projects>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>) {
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
      const { data, error } = await client.projects(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutProjectsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.projects>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>) {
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
      const { data, error } = await client.projects(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>) {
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
      const { data, error } = await client
        .projects(toValue(params))
        ['assign-cm'].post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['callback']>[0]>,
) {
  return [
    'projects',
    '/projects/{id}/callback/{actionType}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getProjectsIdCallbackActionTypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['callback']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.projects>['callback']>['get']>[0],
) {
  return {
    queryKey: computed(() => getProjectsIdCallbackActionTypeQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .projects(toValue(params))
        .callback(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['callback']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['callback']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['callback']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectsIdCallbackActionTypeQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getProjectsIdCallbackActionTypeQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .projects(toValue(params))
          .callback(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>) {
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
      const { data, error } = await client.projects(toValue(params)).cancel.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>) {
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
      const { data, error } = await client.projects(toValue(params)).deliver.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getProjectsIdDownloadQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
) {
  return ['projects', '/projects/{id}/download', toValue(params)] as const
}

export function getProjectsIdDownloadQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.projects>['download']['get']>[0],
) {
  return {
    queryKey: computed(() => getProjectsIdDownloadQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .projects(toValue(params))
        .download.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['download']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['download']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectsIdDownloadQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['download']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getProjectsIdDownloadQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .projects(toValue(params))
          .download.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getProjectsIdDownloadLanguageQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['download']>[0]>,
) {
  return [
    'projects',
    '/projects/{id}/download/{language}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getProjectsIdDownloadLanguageQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['download']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.projects>['download']>['get']>[0],
) {
  return {
    queryKey: computed(() => getProjectsIdDownloadLanguageQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .projects(toValue(params))
        .download(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['download']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['download']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['download']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectsIdDownloadLanguageQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getProjectsIdDownloadLanguageQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .projects(toValue(params))
          .download(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>) {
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
      const { data, error } = await client
        .projects(toValue(params))
        ['email-quote'].post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getProjectsIdInvoiceQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
) {
  return ['projects', '/projects/{id}/invoice', toValue(params)] as const
}

export function getProjectsIdInvoiceQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.projects>['invoice']['get']>[0],
) {
  return {
    queryKey: computed(() => getProjectsIdInvoiceQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .projects(toValue(params))
        .invoice.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['invoice']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['invoice']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectsIdInvoiceQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['invoice']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getProjectsIdInvoiceQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .projects(toValue(params))
          .invoice.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getProjectsIdInvoiceHtmlQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
) {
  return ['projects', '/projects/{id}/invoice.html', toValue(params)] as const
}

export function getProjectsIdInvoiceHtmlQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.projects>['invoice.html']['get']>[0],
) {
  return {
    queryKey: computed(() => getProjectsIdInvoiceHtmlQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .projects(toValue(params))
        ['invoice.html'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['invoice.html']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['invoice.html']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectsIdInvoiceHtmlQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getProjectsIdInvoiceHtmlQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .projects(toValue(params))
          ['invoice.html'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getProjectsIdInvoicePdfQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
) {
  return ['projects', '/projects/{id}/invoice.pdf', toValue(params)] as const
}

export function getProjectsIdInvoicePdfQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.projects>['invoice.pdf']['get']>[0],
) {
  return {
    queryKey: computed(() => getProjectsIdInvoicePdfQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .projects(toValue(params))
        ['invoice.pdf'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['invoice.pdf']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['invoice.pdf']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectsIdInvoicePdfQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getProjectsIdInvoicePdfQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .projects(toValue(params))
          ['invoice.pdf'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>) {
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
      const { data, error } = await client.projects(toValue(params)).launch.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>) {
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
      const { data, error } = await client.projects(toValue(params)).package.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.projects>['package']['check']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['projects', '/projects/{id}/package/check', toValue(params), keyArgs] as const
}

export function getProjectsIdPackageCheckQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.projects>['package']['check']['get']>[0],
) {
  return {
    queryKey: computed(() => getProjectsIdPackageCheckQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .projects(toValue(params))
        .package.check.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['package']['check']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['package']['check']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectsIdPackageCheckQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getProjectsIdPackageCheckQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .projects(toValue(params))
          .package.check.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['package']>[0]>,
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
      const { data, error } = await client
        .projects(toValue(params))
        .package(toValue(params2))
        .post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['package']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['package']>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.projects>['package']>['post']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.projects>['package']>['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.projects>['progress']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['projects', '/projects/{id}/progress', toValue(params), keyArgs] as const
}

export function getProjectsIdProgressQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.projects>['progress']['get']>[0],
) {
  return {
    queryKey: computed(() => getProjectsIdProgressQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .projects(toValue(params))
        .progress.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['progress']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['progress']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectsIdProgressQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['progress']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getProjectsIdProgressQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .projects(toValue(params))
          .progress.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>) {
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
      const { data, error } = await client.projects(toValue(params)).recreate.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>) {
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
      const { data, error } = await client.projects(toValue(params)).reports.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.projects>['sales']['activities']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['projects', '/projects/{id}/sales/activities', toValue(params), keyArgs] as const
}

export function getProjectsIdSalesActivitiesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.projects>['sales']['activities']['get']>[0],
) {
  return {
    queryKey: computed(() => getProjectsIdSalesActivitiesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .projects(toValue(params))
        .sales.activities.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['sales']['activities']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['sales']['activities']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectsIdSalesActivitiesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getProjectsIdSalesActivitiesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .projects(toValue(params))
          .sales.activities.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>) {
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
      const { data, error } = await client
        .projects(toValue(params))
        .sales.activities.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['sales']['activities']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.projects>['sales']['activities']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.projects>['sales']['activities']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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

export function getProjectsIdWebhooksQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
) {
  return ['projects', '/projects/{id}/webhooks', toValue(params)] as const
}

export function getProjectsIdWebhooksQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.projects>['webhooks']['get']>[0],
) {
  return {
    queryKey: computed(() => getProjectsIdWebhooksQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .projects(toValue(params))
        .webhooks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['webhooks']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['webhooks']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectsIdWebhooksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.projects>['webhooks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getProjectsIdWebhooksQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .projects(toValue(params))
          .webhooks.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>) {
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
      const { data, error } = await client.projects(toValue(params)).webhooks.put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>) {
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
      const { data, error } = await client.projects(toValue(params)).webhooks.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>) {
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
      const { data, error } = await client.projects(toValue(params)).webhooks.delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.projects>['activities']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['projects', '/projects/{projectId}/activities', toValue(params), keyArgs] as const
}

export function getProjectsProjectIdActivitiesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.projects>['activities']['get']>[0],
) {
  return {
    queryKey: computed(() => getProjectsProjectIdActivitiesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .projects(toValue(params))
        .activities.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['activities']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['activities']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectsProjectIdActivitiesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getProjectsProjectIdActivitiesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .projects(toValue(params))
          .activities.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getProjectsProjectIdActivitiesActivityIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['activities']>[0]>,
) {
  return [
    'projects',
    '/projects/{projectId}/activities/{activityId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getProjectsProjectIdActivitiesActivityIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['activities']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.projects>['activities']>['get']>[0],
) {
  return {
    queryKey: computed(() => getProjectsProjectIdActivitiesActivityIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .projects(toValue(params))
        .activities(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['activities']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.projects>['activities']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.projects>['activities']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectsProjectIdActivitiesActivityIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getProjectsProjectIdActivitiesActivityIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .projects(toValue(params))
          .activities(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['activities']>[0]>,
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
      const { data, error } = await client
        .projects(toValue(params))
        .activities(toValue(params2))
        .post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['activities']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.projects>['activities']>['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.projects>['activities']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.projects>['activities']>['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['activities']>[0]>,
) {
  return [
    'projects',
    '/projects/{projectId}/activities/{activityId}/comments',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getProjectsProjectIdActivitiesActivityIdCommentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['activities']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.projects>['activities']>['comments']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getProjectsProjectIdActivitiesActivityIdCommentsQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .projects(toValue(params))
        .activities(toValue(params2))
        .comments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['activities']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.projects>['activities']>['comments']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectsProjectIdActivitiesActivityIdCommentsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getProjectsProjectIdActivitiesActivityIdCommentsQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .projects(toValue(params))
          .activities(toValue(params2))
          .comments.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getProjectsProjectIdCommentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.projects>['comments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['projects', '/projects/{projectId}/comments', toValue(params), keyArgs] as const
}

export function getProjectsProjectIdCommentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.projects>['comments']['get']>[0],
) {
  return {
    queryKey: computed(() => getProjectsProjectIdCommentsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .projects(toValue(params))
        .comments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['comments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['comments']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectsProjectIdCommentsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getProjectsProjectIdCommentsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .projects(toValue(params))
          .comments.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getProjectsProjectIdDocumentsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.projects>['documents']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['projects', '/projects/{projectId}/documents', toValue(params), keyArgs] as const
}

export function getProjectsProjectIdDocumentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.projects>['documents']['get']>[0],
) {
  return {
    queryKey: computed(() => getProjectsProjectIdDocumentsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .projects(toValue(params))
        .documents.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['documents']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['documents']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectsProjectIdDocumentsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getProjectsProjectIdDocumentsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .projects(toValue(params))
          .documents.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>) {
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
      const { data, error } = await client.projects(toValue(params)).documents.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['documents']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.projects>['documents']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'projects',
    '/projects/{projectId}/documents/{documentId}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getProjectsProjectIdDocumentsDocumentIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['documents']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.projects>['documents']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getProjectsProjectIdDocumentsDocumentIdQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .projects(toValue(params))
        .documents(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['documents']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['documents']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['documents']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectsProjectIdDocumentsDocumentIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getProjectsProjectIdDocumentsDocumentIdQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .projects(toValue(params))
          .documents(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['documents']>[0]>,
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
      const { data, error } = await client
        .projects(toValue(params))
        .documents(toValue(params2))
        .post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['documents']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.projects>['documents']>['post']>
            >,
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['documents']>[0]>,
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
      const { data, error } = await client
        .projects(toValue(params))
        .documents(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['documents']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['documents']>[0]>,
) {
  return [
    'projects',
    '/projects/{projectId}/documents/{documentId}/download',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getProjectsProjectIdDocumentsDocumentIdDownloadQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['documents']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.projects>['documents']>['download']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getProjectsProjectIdDocumentsDocumentIdDownloadQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .projects(toValue(params))
        .documents(toValue(params2))
        .download.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['documents']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.projects>['documents']>['download']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectsProjectIdDocumentsDocumentIdDownloadQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getProjectsProjectIdDocumentsDocumentIdDownloadQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .projects(toValue(params))
          .documents(toValue(params2))
          .download.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getProjectsProjectIdDocumentsDocumentIdTranslationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['documents']>[0]>,
) {
  return [
    'projects',
    '/projects/{projectId}/documents/{documentId}/translations',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getProjectsProjectIdDocumentsDocumentIdTranslationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['documents']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.projects>['documents']>['translations']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getProjectsProjectIdDocumentsDocumentIdTranslationsQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .projects(toValue(params))
        .documents(toValue(params2))
        .translations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['documents']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.projects>['documents']>['translations']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectsProjectIdDocumentsDocumentIdTranslationsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getProjectsProjectIdDocumentsDocumentIdTranslationsQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .projects(toValue(params))
          .documents(toValue(params2))
          .translations.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getProjectsProjectIdDocumentsDocumentIdTranslationsDownloadLanguageQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['documents']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.projects>['documents']>['translations']['download']
    >[0]
  >,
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
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getProjectsProjectIdDocumentsDocumentIdTranslationsDownloadLanguageQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['documents']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.projects>['documents']>['translations']['download']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.projects>['documents']>['translations']['download']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getProjectsProjectIdDocumentsDocumentIdTranslationsDownloadLanguageQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .projects(toValue(params))
        .documents(toValue(params2))
        .translations.download(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['documents']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.projects>['documents']>['translations']['download']
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getProjectsProjectIdDocumentsDocumentIdTranslationsDownloadLanguageQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getProjectsProjectIdDocumentsDocumentIdTranslationsDownloadLanguageQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .projects(toValue(params))
          .documents(toValue(params2))
          .translations.download(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getProjectsProjectIdDocumentsDocumentIdTranslationsLanguageQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['documents']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.projects>['documents']>['translations']>[0]
  >,
) {
  return [
    'projects',
    '/projects/{projectId}/documents/{documentId}/translations/{language}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getProjectsProjectIdDocumentsDocumentIdTranslationsLanguageQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['documents']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.projects>['documents']>['translations']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.projects>['documents']>['translations']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getProjectsProjectIdDocumentsDocumentIdTranslationsLanguageQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .projects(toValue(params))
        .documents(toValue(params2))
        .translations(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['documents']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.projects>['documents']>['translations']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getProjectsProjectIdDocumentsDocumentIdTranslationsLanguageQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getProjectsProjectIdDocumentsDocumentIdTranslationsLanguageQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .projects(toValue(params))
          .documents(toValue(params2))
          .translations(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getProjectsProjectIdGlossariesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
) {
  return ['projects', '/projects/{projectId}/glossaries', toValue(params)] as const
}

export function getProjectsProjectIdGlossariesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.projects>['glossaries']['get']>[0],
) {
  return {
    queryKey: computed(() => getProjectsProjectIdGlossariesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .projects(toValue(params))
        .glossaries.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['glossaries']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['glossaries']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectsProjectIdGlossariesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getProjectsProjectIdGlossariesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .projects(toValue(params))
          .glossaries.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>) {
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
      const { data, error } = await client.projects(toValue(params)).glossaries.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['glossaries']>[0]>,
) {
  return [
    'projects',
    '/projects/{projectId}/glossaries/{glossaryId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getProjectsProjectIdGlossariesGlossaryIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['glossaries']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.projects>['glossaries']>['get']>[0],
) {
  return {
    queryKey: computed(() => getProjectsProjectIdGlossariesGlossaryIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .projects(toValue(params))
        .glossaries(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['glossaries']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.projects>['glossaries']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.projects>['glossaries']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectsProjectIdGlossariesGlossaryIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getProjectsProjectIdGlossariesGlossaryIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .projects(toValue(params))
          .glossaries(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['glossaries']>[0]>,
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
      const { data, error } = await client
        .projects(toValue(params))
        .glossaries(toValue(params2))
        .put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['glossaries']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.projects>['glossaries']>['put']>
            >,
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['glossaries']>[0]>,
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
        .projects(toValue(params))
        .glossaries(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['glossaries']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['glossaries']>[0]>,
) {
  return [
    'projects',
    '/projects/{projectId}/glossaries/{glossaryId}/download',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getProjectsProjectIdGlossariesGlossaryIdDownloadQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['glossaries']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.projects>['glossaries']>['download']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getProjectsProjectIdGlossariesGlossaryIdDownloadQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .projects(toValue(params))
        .glossaries(toValue(params2))
        .download.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['glossaries']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.projects>['glossaries']>['download']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectsProjectIdGlossariesGlossaryIdDownloadQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getProjectsProjectIdGlossariesGlossaryIdDownloadQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .projects(toValue(params))
          .glossaries(toValue(params2))
          .download.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getProjectsProjectIdStringsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
) {
  return ['projects', '/projects/{projectId}/strings', toValue(params)] as const
}

export function getProjectsProjectIdStringsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.projects>['strings']['get']>[0],
) {
  return {
    queryKey: computed(() => getProjectsProjectIdStringsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .projects(toValue(params))
        .strings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['strings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['strings']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectsProjectIdStringsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getProjectsProjectIdStringsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .projects(toValue(params))
          .strings.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>) {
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
      const { data, error } = await client
        .projects(toValue(params))
        .strings.package.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['strings']['package']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.projects>['strings']['package']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.projects>['strings']['package']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options: Parameters<ReturnType<typeof client.projects>['strings']['package']['status']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'projects',
    '/projects/{projectId}/strings/package/status',
    toValue(params),
    keyArgs,
  ] as const
}

export function getProjectsProjectIdStringsPackageStatusQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options: Parameters<ReturnType<typeof client.projects>['strings']['package']['status']['get']>[0],
) {
  return {
    queryKey: computed(() => getProjectsProjectIdStringsPackageStatusQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .projects(toValue(params))
        .strings.package.status.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.projects>['strings']['package']['status']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.projects>['strings']['package']['status']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectsProjectIdStringsPackageStatusQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getProjectsProjectIdStringsPackageStatusQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .projects(toValue(params))
          .strings.package.status.get({
            ...clientOptions,
            fetch: { ...clientOptions.fetch, signal },
          })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['strings']>[0]>,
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
        .projects(toValue(params))
        .strings(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['strings']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.projects>['strings']>['package']['post']
              >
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['strings']>[0]>,
  options: Parameters<
    ReturnType<ReturnType<typeof client.projects>['strings']>['package']['status']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'projects',
    '/projects/{projectId}/strings/{languageCode}/package/status',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getProjectsProjectIdStringsLanguageCodePackageStatusQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['strings']>[0]>,
  options: Parameters<
    ReturnType<ReturnType<typeof client.projects>['strings']>['package']['status']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getProjectsProjectIdStringsLanguageCodePackageStatusQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .projects(toValue(params))
        .strings(toValue(params2))
        .package.status.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['strings']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.projects>['strings']
                >['package']['status']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.projects>['strings']
                >['package']['status']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectsProjectIdStringsLanguageCodePackageStatusQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getProjectsProjectIdStringsLanguageCodePackageStatusQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .projects(toValue(params))
          .strings(toValue(params2))
          .package.status.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getProjectsProjectIdStringsLanguageQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['strings']>[0]>,
) {
  return [
    'projects',
    '/projects/{projectId}/strings/{language}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getProjectsProjectIdStringsLanguageQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['strings']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.projects>['strings']>['get']>[0],
) {
  return {
    queryKey: computed(() => getProjectsProjectIdStringsLanguageQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .projects(toValue(params))
        .strings(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['strings']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['strings']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.projects>['strings']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectsProjectIdStringsLanguageQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getProjectsProjectIdStringsLanguageQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .projects(toValue(params))
          .strings(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getProjectsProjectIdStyleguidesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.projects>['styleguides']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['projects', '/projects/{projectId}/styleguides', toValue(params), keyArgs] as const
}

export function getProjectsProjectIdStyleguidesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.projects>['styleguides']['get']>[0],
) {
  return {
    queryKey: computed(() => getProjectsProjectIdStyleguidesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .projects(toValue(params))
        .styleguides.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['styleguides']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['styleguides']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectsProjectIdStyleguidesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getProjectsProjectIdStyleguidesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .projects(toValue(params))
          .styleguides.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>) {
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
      const { data, error } = await client.projects(toValue(params)).styleguides.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['styleguides']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.projects>['styleguides']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'projects',
    '/projects/{projectId}/styleguides/{styleGuideId}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getProjectsProjectIdStyleguidesStyleGuideIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['styleguides']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.projects>['styleguides']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getProjectsProjectIdStyleguidesStyleGuideIdQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .projects(toValue(params))
        .styleguides(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['styleguides']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.projects>['styleguides']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.projects>['styleguides']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectsProjectIdStyleguidesStyleGuideIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getProjectsProjectIdStyleguidesStyleGuideIdQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .projects(toValue(params))
          .styleguides(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['styleguides']>[0]>,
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
      const { data, error } = await client
        .projects(toValue(params))
        .styleguides(toValue(params2))
        .put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['styleguides']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.projects>['styleguides']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.projects>['styleguides']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.projects>['styleguides']>['put']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['styleguides']>[0]>,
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
        .projects(toValue(params))
        .styleguides(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['styleguides']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['styleguides']>[0]>,
) {
  return [
    'projects',
    '/projects/{projectId}/styleguides/{styleGuideId}/download',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getProjectsProjectIdStyleguidesStyleGuideIdDownloadQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['styleguides']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.projects>['styleguides']>['download']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getProjectsProjectIdStyleguidesStyleGuideIdDownloadQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .projects(toValue(params))
        .styleguides(toValue(params2))
        .download.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['styleguides']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.projects>['styleguides']>['download']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectsProjectIdStyleguidesStyleGuideIdDownloadQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getProjectsProjectIdStyleguidesStyleGuideIdDownloadQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .projects(toValue(params))
          .styleguides(toValue(params2))
          .download.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getProjectsProjectIdTranslationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
) {
  return ['projects', '/projects/{projectId}/translations', toValue(params)] as const
}

export function getProjectsProjectIdTranslationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.projects>['translations']['get']>[0],
) {
  return {
    queryKey: computed(() => getProjectsProjectIdTranslationsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .projects(toValue(params))
        .translations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['translations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['translations']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectsProjectIdTranslationsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getProjectsProjectIdTranslationsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .projects(toValue(params))
          .translations.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getProjectsProjectIdTranslationsLanguageQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['translations']>[0]>,
) {
  return [
    'projects',
    '/projects/{projectId}/translations/{language}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getProjectsProjectIdTranslationsLanguageQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['translations']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.projects>['translations']>['get']>[0],
) {
  return {
    queryKey: computed(() => getProjectsProjectIdTranslationsLanguageQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .projects(toValue(params))
        .translations(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.projects>['translations']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.projects>['translations']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.projects>['translations']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectsProjectIdTranslationsLanguageQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getProjectsProjectIdTranslationsLanguageQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .projects(toValue(params))
          .translations(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getProjectsProjectIdVendorsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
) {
  return ['projects', '/projects/{projectId}/vendors', toValue(params)] as const
}

export function getProjectsProjectIdVendorsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.projects>['vendors']['get']>[0],
) {
  return {
    queryKey: computed(() => getProjectsProjectIdVendorsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .projects(toValue(params))
        .vendors.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['vendors']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.projects>['vendors']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProjectsProjectIdVendorsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getProjectsProjectIdVendorsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .projects(toValue(params))
          .vendors.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.reports.filter.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.reports.filter.post>[0]
            options?: Parameters<typeof client.reports.filter.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.reports.projects.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.reports.projects.post>[0]
            options?: Parameters<typeof client.reports.projects.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.reports.qa.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.reports.qa.post>[0]
            options?: Parameters<typeof client.reports.qa.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.reports.users.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.reports.users.post>[0]
            options?: Parameters<typeof client.reports.users.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getResponsivityQueryOptions(
  options?: Parameters<typeof client.responsivity.get>[0],
) {
  return {
    queryKey: getResponsivityQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.responsivity.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useResponsivity<
  TData = Extract<Awaited<ReturnType<typeof client.responsivity.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.responsivity.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.responsivity.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.responsivity.get>>, { error: null }>['data'],
          ReturnType<typeof getResponsivityQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.responsivity.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getResponsivityQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.responsivity.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSearchQueryKey(options: Parameters<typeof client.search.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search', keyArgs] as const
}

export function getSearchQueryOptions(options: Parameters<typeof client.search.get>[0]) {
  return {
    queryKey: getSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.search.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSearch<
  TData = Extract<Awaited<ReturnType<typeof client.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.search.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.search.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.search.get>>, { error: null }>['data'],
          ReturnType<typeof getSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.search.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getSearchDocumentsReindexStatusQueryOptions(
  options: Parameters<typeof client.search.documents.reindex.status.get>[0],
) {
  return {
    queryKey: getSearchDocumentsReindexStatusQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.search.documents.reindex.status.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.search.documents.reindex.status.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.search.documents.reindex.status.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSearchDocumentsReindexStatusQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getSearchDocumentsReindexStatusQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.search.documents.reindex.status.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getStatsQueryKey() {
  return ['stats', '/stats'] as const
}

export function getStatsQueryOptions(options?: Parameters<typeof client.stats.get>[0]) {
  return {
    queryKey: getStatsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.stats.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useStats<
  TData = Extract<Awaited<ReturnType<typeof client.stats.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stats.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.stats.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.stats.get>>, { error: null }>['data'],
          ReturnType<typeof getStatsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stats.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStatsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.stats.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getStatsCommissionsQueryKey() {
  return ['stats', '/stats/commissions'] as const
}

export function getStatsCommissionsQueryOptions(
  options?: Parameters<typeof client.stats.commissions.get>[0],
) {
  return {
    queryKey: getStatsCommissionsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.stats.commissions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.stats.commissions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.stats.commissions.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStatsCommissionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stats.commissions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStatsCommissionsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.stats.commissions.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.stats.commissions.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.stats.commissions.post>[0]
            options?: Parameters<typeof client.stats.commissions.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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

export function getStatsPopularPairsQueryOptions(
  options?: Parameters<(typeof client.stats)['popular-pairs']['get']>[0],
) {
  return {
    queryKey: getStatsPopularPairsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.stats['popular-pairs'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.stats)['popular-pairs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.stats)['popular-pairs']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStatsPopularPairsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.stats)['popular-pairs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStatsPopularPairsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.stats['popular-pairs'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getStatsProjectsQueryKey() {
  return ['stats', '/stats/projects'] as const
}

export function getStatsProjectsQueryOptions(
  options?: Parameters<typeof client.stats.projects.get>[0],
) {
  return {
    queryKey: getStatsProjectsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.stats.projects.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useStatsProjects<
  TData = Extract<Awaited<ReturnType<typeof client.stats.projects.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stats.projects.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.stats.projects.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.stats.projects.get>>, { error: null }>['data'],
          ReturnType<typeof getStatsProjectsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stats.projects.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStatsProjectsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.stats.projects.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getStatsStringsQueryKey() {
  return ['stats', '/stats/strings'] as const
}

export function getStatsStringsQueryOptions(
  options?: Parameters<typeof client.stats.strings.get>[0],
) {
  return {
    queryKey: getStatsStringsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.stats.strings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useStatsStrings<
  TData = Extract<Awaited<ReturnType<typeof client.stats.strings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stats.strings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.stats.strings.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.stats.strings.get>>, { error: null }>['data'],
          ReturnType<typeof getStatsStringsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stats.strings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStatsStringsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.stats.strings.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getStringsQueryKey(options?: Parameters<typeof client.strings.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['strings', '/strings', keyArgs] as const
}

export function getStringsQueryOptions(options?: Parameters<typeof client.strings.get>[0]) {
  return {
    queryKey: getStringsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.strings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useStrings<
  TData = Extract<Awaited<ReturnType<typeof client.strings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.strings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.strings.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.strings.get>>, { error: null }>['data'],
          ReturnType<typeof getStringsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.strings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStringsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.strings.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.strings.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.strings.put>[0]
            options?: Parameters<typeof client.strings.put>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.strings.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.strings.post>[0]
            options?: Parameters<typeof client.strings.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.strings>[0]>) {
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
      const { data, error } = await client.strings(toValue(params)).package.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.strings>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.strings>[0]>,
  options: Parameters<ReturnType<typeof client.strings>['package']['status']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['strings', '/strings/{languageCode}/package/status', toValue(params), keyArgs] as const
}

export function getStringsLanguageCodePackageStatusQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.strings>[0]>,
  options: Parameters<ReturnType<typeof client.strings>['package']['status']['get']>[0],
) {
  return {
    queryKey: computed(() => getStringsLanguageCodePackageStatusQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .strings(toValue(params))
        .package.status.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.strings>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.strings>['package']['status']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.strings>['package']['status']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStringsLanguageCodePackageStatusQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getStringsLanguageCodePackageStatusQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .strings(toValue(params))
          .package.status.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getStyleguideQueryKey() {
  return ['styleguide', '/styleguide'] as const
}

export function getStyleguideQueryOptions(options?: Parameters<typeof client.styleguide.get>[0]) {
  return {
    queryKey: getStyleguideQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.styleguide.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useStyleguide<
  TData = Extract<Awaited<ReturnType<typeof client.styleguide.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.styleguide.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.styleguide.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.styleguide.get>>, { error: null }>['data'],
          ReturnType<typeof getStyleguideQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.styleguide.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStyleguideQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.styleguide.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.styleguide.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.styleguide.post>[0]
            options?: Parameters<typeof client.styleguide.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.surveys>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.surveys>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.surveys>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['surveys', '/surveys/{scope}/{type}', toValue(params), toValue(params2), keyArgs] as const
}

export function getSurveysScopeTypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.surveys>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.surveys>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.surveys>>['get']>[0],
) {
  return {
    queryKey: computed(() => getSurveysScopeTypeQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .surveys(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.surveys>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.surveys>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.surveys>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.surveys>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSurveysScopeTypeQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getSurveysScopeTypeQueryKey(params, params2, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .surveys(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.surveys>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.surveys>>[0]>,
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
      const { data, error } = await client
        .surveys(toValue(params))(toValue(params2))
        .post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.surveys>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.surveys>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getSwaggerQueryOptions(options?: Parameters<typeof client.swagger.get>[0]) {
  return {
    queryKey: getSwaggerQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.swagger.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSwagger<
  TData = Extract<Awaited<ReturnType<typeof client.swagger.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.swagger.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.swagger.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.swagger.get>>, { error: null }>['data'],
          ReturnType<typeof getSwaggerQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.swagger.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSwaggerQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.swagger.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.token.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.token.post>[0]
            options?: Parameters<typeof client.token.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getUserGroupsQueryOptions(
  options?: Parameters<(typeof client)['user-groups']['get']>[0],
) {
  return {
    queryKey: getUserGroupsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['user-groups'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['user-groups']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['user-groups']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUserGroupsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['user-groups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUserGroupsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['user-groups'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUsersQueryKey(options?: Parameters<typeof client.users.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users', keyArgs] as const
}

export function getUsersQueryOptions(options?: Parameters<typeof client.users.get>[0]) {
  return {
    queryKey: getUsersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useUsers<
  TData = Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
          ReturnType<typeof getUsersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUsersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.users.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.users.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.users.post>[0]
            options?: Parameters<typeof client.users.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.users.filter.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.users.filter.post>[0]
            options?: Parameters<typeof client.users.filter.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getUsersTagsQueryOptions(options?: Parameters<typeof client.users.tags.get>[0]) {
  return {
    queryKey: getUsersTagsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.users.tags.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useUsersTags<
  TData = Extract<Awaited<ReturnType<typeof client.users.tags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.users.tags.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.users.tags.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.users.tags.get>>, { error: null }>['data'],
          ReturnType<typeof getUsersTagsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.users.tags.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getUsersTagsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.users.tags.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUserIdQueryKey(params: MaybeRefOrGetter<Parameters<typeof client>[0]>) {
  return ['{userId}', '/{userId}', toValue(params)] as const
}

export function getUserIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['get']>[0],
) {
  return {
    queryKey: computed(() => getUserIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useUserId<
  TData = Extract<Awaited<ReturnType<ReturnType<typeof client>['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<ReturnType<typeof client>['get']>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<ReturnType<typeof client>['get']>>, { error: null }>['data'],
          ReturnType<typeof getUserIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUserIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params)).get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostUserIdMutationKey() {
  return ['{userId}', '/{userId}', 'POST'] as const
}

export function getPostUserIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client>[0]>) {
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
      const { data, error } = await client(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<ReturnType<typeof client>['post']>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client>['post']>[0]
            options?: Parameters<ReturnType<typeof client>['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client>[0]>) {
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
      const { data, error } = await client(toValue(params)).approve.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client>[0]>) {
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
      const { data, error } = await client(toValue(params))['delete-account'].delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['documents']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{userId}', '/{userId}/documents', toValue(params), keyArgs] as const
}

export function getUserIdDocumentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['documents']['get']>[0],
) {
  return {
    queryKey: computed(() => getUserIdDocumentsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params)).documents.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['documents']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['documents']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUserIdDocumentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['documents']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUserIdDocumentsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params)).documents.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client>[0]>) {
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
      const { data, error } = await client(toValue(params))['downgrade-proofreader'].post(
        body,
        options,
      )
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getUserIdEarningsQueryKey(params: MaybeRefOrGetter<Parameters<typeof client>[0]>) {
  return ['{userId}', '/{userId}/earnings', toValue(params)] as const
}

export function getUserIdEarningsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['earnings']['get']>[0],
) {
  return {
    queryKey: computed(() => getUserIdEarningsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params)).earnings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['earnings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['earnings']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUserIdEarningsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['earnings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUserIdEarningsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params)).earnings.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client>[0]>) {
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
      const { data, error } = await client(toValue(params))['freeze-account'].post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client>[0]>) {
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
      const { data, error } = await client(toValue(params))['make-proofreader'].post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client>[0]>) {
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
      const { data, error } = await client(toValue(params)).notifications.subscribe.post(
        body,
        options,
      )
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client>[0]>) {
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
      const { data, error } = await client(toValue(params)).notifications.unsubscribe.post(
        body,
        options,
      )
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['notifications']['unsubscribe']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client>['notifications']['unsubscribe']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client>['notifications']['unsubscribe']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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

export function getUserIdPaymentQueryKey(params: MaybeRefOrGetter<Parameters<typeof client>[0]>) {
  return ['{userId}', '/{userId}/payment', toValue(params)] as const
}

export function getUserIdPaymentQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['payment']['get']>[0],
) {
  return {
    queryKey: computed(() => getUserIdPaymentQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params)).payment.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useUserIdPayment<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['payment']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['payment']['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['payment']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['payment']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUserIdPaymentQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['payment']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUserIdPaymentQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params)).payment.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client>[0]>) {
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
      const { data, error } = await client(toValue(params)).payment.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getUserIdPermissionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
) {
  return ['{userId}', '/{userId}/permissions', toValue(params)] as const
}

export function getUserIdPermissionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['permissions']['get']>[0],
) {
  return {
    queryKey: computed(() => getUserIdPermissionsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params)).permissions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['permissions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['permissions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUserIdPermissionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['permissions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUserIdPermissionsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params)).permissions.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client>[0]>) {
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
      const { data, error } = await client(toValue(params))['profile-picture'].post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['projects']['vendor']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{userId}', '/{userId}/projects/vendor', toValue(params), keyArgs] as const
}

export function getUserIdProjectsVendorQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['projects']['vendor']['get']>[0],
) {
  return {
    queryKey: computed(() => getUserIdProjectsVendorQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params)).projects.vendor.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['projects']['vendor']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['projects']['vendor']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUserIdProjectsVendorQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getUserIdProjectsVendorQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params)).projects.vendor.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client>[0]>) {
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
      const { data, error } = await client(toValue(params)).reject.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserIdReject<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['reject']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client>[0]>) {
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
      const { data, error } = await client(toValue(params))['resend-email-confirmation'].post(
        body,
        options,
      )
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['responsivity']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{userId}', '/{userId}/responsivity', toValue(params), keyArgs] as const
}

export function getUserIdResponsivityQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['responsivity']['get']>[0],
) {
  return {
    queryKey: computed(() => getUserIdResponsivityQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params)).responsivity.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['responsivity']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['responsivity']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUserIdResponsivityQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['responsivity']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUserIdResponsivityQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params)).responsivity.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUserIdStatsQueryKey(params: MaybeRefOrGetter<Parameters<typeof client>[0]>) {
  return ['{userId}', '/{userId}/stats', toValue(params)] as const
}

export function getUserIdStatsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['stats']['get']>[0],
) {
  return {
    queryKey: computed(() => getUserIdStatsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params)).stats.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useUserIdStats<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['stats']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['stats']['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['stats']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['stats']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUserIdStatsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['stats']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUserIdStatsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params)).stats.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUserIdStatsPopularPairsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
) {
  return ['{userId}', '/{userId}/stats/popular-pairs', toValue(params)] as const
}

export function getUserIdStatsPopularPairsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['stats']['popular-pairs']['get']>[0],
) {
  return {
    queryKey: computed(() => getUserIdStatsPopularPairsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params)).stats['popular-pairs'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['stats']['popular-pairs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['stats']['popular-pairs']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUserIdStatsPopularPairsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getUserIdStatsPopularPairsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params)).stats['popular-pairs'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getUserIdStatsProjectsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
) {
  return ['{userId}', '/{userId}/stats/projects', toValue(params)] as const
}

export function getUserIdStatsProjectsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['stats']['projects']['get']>[0],
) {
  return {
    queryKey: computed(() => getUserIdStatsProjectsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params)).stats.projects.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['stats']['projects']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['stats']['projects']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUserIdStatsProjectsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getUserIdStatsProjectsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params)).stats.projects.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client>[0]>) {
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
      const { data, error } = await client(toValue(params)).suspend.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client>[0]>) {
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
      const { data, error } = await client(toValue(params))['unfreeze-account'].post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getUserIdUserGroupsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
) {
  return ['{userId}', '/{userId}/user-groups', toValue(params)] as const
}

export function getUserIdUserGroupsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['user-groups']['get']>[0],
) {
  return {
    queryKey: computed(() => getUserIdUserGroupsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))['user-groups'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['user-groups']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['user-groups']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getUserIdUserGroupsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['user-groups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getUserIdUserGroupsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))['user-groups'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client>[0]>) {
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
      const { data, error } = await client(toValue(params))['user-groups'].post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
