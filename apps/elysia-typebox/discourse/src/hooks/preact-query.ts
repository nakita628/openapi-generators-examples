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

export function getAdminKey() {
  return ['admin'] as const
}

export function getCKey() {
  return ['c'] as const
}

export function getCategoriesJsonKey() {
  return ['categories.json'] as const
}

export function getDirectoryItemsJsonKey() {
  return ['directory_items.json'] as const
}

export function getDiscoursePostEventKey() {
  return ['discourse-post-event'] as const
}

export function getGroupsKey() {
  return ['groups'] as const
}

export function getGroupsJsonKey() {
  return ['groups.json'] as const
}

export function getInvitesKey() {
  return ['invites'] as const
}

export function getInvitesJsonKey() {
  return ['invites.json'] as const
}

export function getLatestJsonKey() {
  return ['latest.json'] as const
}

export function getNotificationsKey() {
  return ['notifications'] as const
}

export function getNotificationsJsonKey() {
  return ['notifications.json'] as const
}

export function getPostActionsJsonKey() {
  return ['post_actions.json'] as const
}

export function getPostsKey() {
  return ['posts'] as const
}

export function getPostsJsonKey() {
  return ['posts.json'] as const
}

export function getSearchJsonKey() {
  return ['search.json'] as const
}

export function getSessionKey() {
  return ['session'] as const
}

export function getSiteKey() {
  return ['site'] as const
}

export function getSiteJsonKey() {
  return ['site.json'] as const
}

export function getTKey() {
  return ['t'] as const
}

export function getTagGroupsJsonKey() {
  return ['tag_groups.json'] as const
}

export function getTagsJsonKey() {
  return ['tags.json'] as const
}

export function getTopJsonKey() {
  return ['top.json'] as const
}

export function getUKey() {
  return ['u'] as const
}

export function getUploadsKey() {
  return ['uploads'] as const
}

export function getUploadsJsonKey() {
  return ['uploads.json'] as const
}

export function getUserActionsJsonKey() {
  return ['user_actions.json'] as const
}

export function getUserAvatarKey() {
  return ['user_avatar'] as const
}

export function getUserBadgesJsonKey() {
  return ['user_badges.json'] as const
}

export function getUsersJsonKey() {
  return ['users.json'] as const
}

export function getDiscoursePostEventEventsJsonQueryKey(
  options?: Parameters<(typeof client)['discourse-post-event']['events.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['discourse-post-event', '/discourse-post-event/events.json', keyArgs] as const
}

export function getDiscoursePostEventEventsJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['discourse-post-event']['events.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['discourse-post-event']['events.json']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['discourse-post-event']['events.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['discourse-post-event']['events.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDiscoursePostEventEventsJsonQueryKey>
  >({
    queryKey: getDiscoursePostEventEventsJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['discourse-post-event']['events.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDiscoursePostEventEventsJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['discourse-post-event']['events.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['discourse-post-event']['events.json']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['discourse-post-event']['events.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDiscoursePostEventEventsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['discourse-post-event']['events.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDiscoursePostEventEventsJsonQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDiscoursePostEventEventsJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['discourse-post-event']['events.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['discourse-post-event']['events.json']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['discourse-post-event']['events.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDiscoursePostEventEventsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['discourse-post-event']['events.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDiscoursePostEventEventsJsonQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDiscoursePostEventEventsIcsQueryKey(
  options?: Parameters<(typeof client)['discourse-post-event']['events.ics']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['discourse-post-event', '/discourse-post-event/events.ics', keyArgs] as const
}

export function getDiscoursePostEventEventsIcsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['discourse-post-event']['events.ics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['discourse-post-event']['events.ics']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['discourse-post-event']['events.ics']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['discourse-post-event']['events.ics']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDiscoursePostEventEventsIcsQueryKey>
  >({
    queryKey: getDiscoursePostEventEventsIcsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['discourse-post-event']['events.ics'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDiscoursePostEventEventsIcs<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['discourse-post-event']['events.ics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['discourse-post-event']['events.ics']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['discourse-post-event']['events.ics']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDiscoursePostEventEventsIcsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['discourse-post-event']['events.ics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDiscoursePostEventEventsIcsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDiscoursePostEventEventsIcs<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['discourse-post-event']['events.ics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['discourse-post-event']['events.ics']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['discourse-post-event']['events.ics']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDiscoursePostEventEventsIcsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['discourse-post-event']['events.ics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDiscoursePostEventEventsIcsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAdminBackupsJsonQueryKey() {
  return ['admin', '/admin/backups.json'] as const
}

export function getAdminBackupsJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.admin)['backups.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['backups.json']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.admin)['backups.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.admin)['backups.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminBackupsJsonQueryKey>
  >({
    queryKey: getAdminBackupsJsonQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin['backups.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAdminBackupsJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.admin)['backups.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['backups.json']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.admin)['backups.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminBackupsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.admin)['backups.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAdminBackupsJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAdminBackupsJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.admin)['backups.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['backups.json']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.admin)['backups.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminBackupsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.admin)['backups.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAdminBackupsJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAdminBackupsJsonMutationKey() {
  return ['admin', '/admin/backups.json', 'POST'] as const
}

export function getPostAdminBackupsJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['backups.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.admin)['backups.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.admin)['backups.json']['post']>[0]
      options?: Parameters<(typeof client.admin)['backups.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminBackupsJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['backups.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdminBackupsJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['backups.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.admin)['backups.json']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.admin)['backups.json']['post']>[0]
          options?: Parameters<(typeof client.admin)['backups.json']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdminBackupsJsonMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAdminBackupsFilenameQueryKey(
  params: Parameters<typeof client.admin.backups>[0],
  options: Parameters<ReturnType<typeof client.admin.backups>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/backups/{filename}', params, keyArgs] as const
}

export function getAdminBackupsFilenameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.backups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.backups>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.backups>[0],
  options: Parameters<ReturnType<typeof client.admin.backups>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.backups>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminBackupsFilenameQueryKey>
  >({
    queryKey: getAdminBackupsFilenameQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin
        .backups(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAdminBackupsFilename<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.backups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.backups>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.backups>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.backups>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminBackupsFilenameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.admin.backups>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getAdminBackupsFilenameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAdminBackupsFilename<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.admin.backups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.backups>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.backups>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.backups>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminBackupsFilenameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.admin.backups>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getAdminBackupsFilenameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAdminBackupsFilenameMutationKey() {
  return ['admin', '/admin/backups/{filename}', 'PUT'] as const
}

export function getPutAdminBackupsFilenameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.backups>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.backups>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.backups>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.admin.backups>['put']>[0]
      options?: Parameters<ReturnType<typeof client.admin.backups>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAdminBackupsFilenameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.backups(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAdminBackupsFilename<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.backups>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.backups>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.backups>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.admin.backups>['put']>[0]
          options?: Parameters<ReturnType<typeof client.admin.backups>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAdminBackupsFilenameMutationOptions<TError, TOnMutateResult>(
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

export function getAdminBadgesJsonQueryKey() {
  return ['admin', '/admin/badges.json'] as const
}

export function getAdminBadgesJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.admin)['badges.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.admin)['badges.json']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.admin)['badges.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.admin)['badges.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminBadgesJsonQueryKey>
  >({
    queryKey: getAdminBadgesJsonQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin['badges.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAdminBadgesJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.admin)['badges.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.admin)['badges.json']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.admin)['badges.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminBadgesJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.admin)['badges.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAdminBadgesJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAdminBadgesJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.admin)['badges.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.admin)['badges.json']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.admin)['badges.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminBadgesJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.admin)['badges.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAdminBadgesJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAdminBadgesJsonMutationKey() {
  return ['admin', '/admin/badges.json', 'POST'] as const
}

export function getPostAdminBadgesJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['badges.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.admin)['badges.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.admin)['badges.json']['post']>[0]
      options?: Parameters<(typeof client.admin)['badges.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminBadgesJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['badges.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdminBadgesJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['badges.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.admin)['badges.json']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.admin)['badges.json']['post']>[0]
          options?: Parameters<(typeof client.admin)['badges.json']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdminBadgesJsonMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCategoriesJsonQueryKey(
  options?: Parameters<(typeof client)['categories.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['categories.json', '/categories.json', keyArgs] as const
}

export function getCategoriesJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['categories.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['categories.json']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['categories.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['categories.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCategoriesJsonQueryKey>
  >({
    queryKey: getCategoriesJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['categories.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCategoriesJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['categories.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['categories.json']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['categories.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCategoriesJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['categories.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCategoriesJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCategoriesJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['categories.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['categories.json']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['categories.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCategoriesJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['categories.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCategoriesJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostCategoriesJsonMutationKey() {
  return ['categories.json', '/categories.json', 'POST'] as const
}

export function getPostCategoriesJsonMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['categories.json']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['categories.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['categories.json']['post']>[0]
      options?: Parameters<(typeof client)['categories.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCategoriesJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['categories.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCategoriesJson<
  TError = Exclude<Awaited<ReturnType<(typeof client)['categories.json']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['categories.json']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['categories.json']['post']>[0]
          options?: Parameters<(typeof client)['categories.json']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCategoriesJsonMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCIdShowJsonQueryKey(params: Parameters<typeof client.c>[0]) {
  return ['c', '/c/{id}/show.json', params] as const
}

export function getCIdShowJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.c>['show.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.c>['show.json']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.c>[0],
  options?: Parameters<ReturnType<typeof client.c>['show.json']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.c>['show.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCIdShowJsonQueryKey>
  >({
    queryKey: getCIdShowJsonQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .c(params)
        ['show.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCIdShowJson<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.c>['show.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.c>['show.json']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.c>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.c>['show.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCIdShowJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.c>['show.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCIdShowJsonQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCIdShowJson<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.c>['show.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.c>['show.json']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.c>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.c>['show.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCIdShowJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.c>['show.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCIdShowJsonQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAdminGroupsJsonMutationKey() {
  return ['admin', '/admin/groups.json', 'POST'] as const
}

export function getPostAdminGroupsJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['groups.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.admin)['groups.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.admin)['groups.json']['post']>[0]
      options?: Parameters<(typeof client.admin)['groups.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminGroupsJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin['groups.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdminGroupsJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['groups.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.admin)['groups.json']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.admin)['groups.json']['post']>[0]
          options?: Parameters<(typeof client.admin)['groups.json']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdminGroupsJsonMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getGroupsNameMembersJsonQueryKey(params: Parameters<typeof client.groups>[0]) {
  return ['groups', '/groups/{name}/members.json', params] as const
}

export function getGroupsNameMembersJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['members.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['members.json']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups>[0],
  options?: Parameters<ReturnType<typeof client.groups>['members.json']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.groups>['members.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGroupsNameMembersJsonQueryKey>
  >({
    queryKey: getGroupsNameMembersJsonQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .groups(params)
        ['members.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useGroupsNameMembersJson<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['members.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['members.json']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.groups>['members.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupsNameMembersJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.groups>['members.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getGroupsNameMembersJsonQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGroupsNameMembersJson<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.groups>['members.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['members.json']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.groups>['members.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupsNameMembersJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.groups>['members.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getGroupsNameMembersJsonQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutGroupsIdMembersJsonMutationKey() {
  return ['groups', '/groups/{id}/members.json', 'PUT'] as const
}

export function getPutGroupsIdMembersJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['members.json']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.groups>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.groups>['members.json']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.groups>['members.json']['put']>[0]
      options?: Parameters<ReturnType<typeof client.groups>['members.json']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutGroupsIdMembersJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.groups(params)['members.json'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutGroupsIdMembersJson<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['members.json']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.groups>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.groups>['members.json']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.groups>['members.json']['put']>[0]
          options?: Parameters<ReturnType<typeof client.groups>['members.json']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutGroupsIdMembersJsonMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteGroupsIdMembersJsonMutationKey() {
  return ['groups', '/groups/{id}/members.json', 'DELETE'] as const
}

export function getDeleteGroupsIdMembersJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['members.json']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.groups>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.groups>['members.json']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.groups>['members.json']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.groups>['members.json']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteGroupsIdMembersJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.groups(params)['members.json'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteGroupsIdMembersJson<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['members.json']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.groups>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.groups>['members.json']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.groups>['members.json']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.groups>['members.json']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteGroupsIdMembersJsonMutationOptions<TError, TOnMutateResult>(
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

export function getGroupsJsonQueryKey() {
  return ['groups.json', '/groups.json'] as const
}

export function getGroupsJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['groups.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['groups.json']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['groups.json']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['groups.json']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGroupsJsonQueryKey>
  >({
    queryKey: getGroupsJsonQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['groups.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useGroupsJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['groups.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['groups.json']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['groups.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['groups.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getGroupsJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGroupsJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['groups.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['groups.json']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['groups.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGroupsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['groups.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getGroupsJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostInvitesJsonMutationKey() {
  return ['invites.json', '/invites.json', 'POST'] as const
}

export function getPostInvitesJsonMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['invites.json']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['invites.json']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['invites.json']['post']>[0]
      options: Parameters<(typeof client)['invites.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInvitesJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['invites.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostInvitesJson<
  TError = Exclude<Awaited<ReturnType<(typeof client)['invites.json']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['invites.json']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['invites.json']['post']>[0]
          options: Parameters<(typeof client)['invites.json']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostInvitesJsonMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostInvitesCreateMultipleJsonMutationKey() {
  return ['invites', '/invites/create-multiple.json', 'POST'] as const
}

export function getPostInvitesCreateMultipleJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.invites)['create-multiple.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.invites)['create-multiple.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.invites)['create-multiple.json']['post']>[0]
      options: Parameters<(typeof client.invites)['create-multiple.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInvitesCreateMultipleJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.invites['create-multiple.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostInvitesCreateMultipleJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.invites)['create-multiple.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.invites)['create-multiple.json']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.invites)['create-multiple.json']['post']>[0]
          options: Parameters<(typeof client.invites)['create-multiple.json']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostInvitesCreateMultipleJsonMutationOptions<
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

export function getNotificationsJsonQueryKey() {
  return ['notifications.json', '/notifications.json'] as const
}

export function getNotificationsJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['notifications.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['notifications.json']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['notifications.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['notifications.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNotificationsJsonQueryKey>
  >({
    queryKey: getNotificationsJsonQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['notifications.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNotificationsJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['notifications.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['notifications.json']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['notifications.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNotificationsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['notifications.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getNotificationsJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNotificationsJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['notifications.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['notifications.json']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['notifications.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNotificationsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['notifications.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getNotificationsJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutNotificationsMarkReadJsonMutationKey() {
  return ['notifications', '/notifications/mark-read.json', 'PUT'] as const
}

export function getPutNotificationsMarkReadJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.notifications)['mark-read.json']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.notifications)['mark-read.json']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.notifications)['mark-read.json']['put']>[0]
      options?: Parameters<(typeof client.notifications)['mark-read.json']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutNotificationsMarkReadJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.notifications['mark-read.json'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutNotificationsMarkReadJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.notifications)['mark-read.json']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.notifications)['mark-read.json']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.notifications)['mark-read.json']['put']>[0]
          options?: Parameters<(typeof client.notifications)['mark-read.json']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutNotificationsMarkReadJsonMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostsJsonQueryKey(
  options?: Parameters<(typeof client)['posts.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['posts.json', '/posts.json', keyArgs] as const
}

export function getPostsJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['posts.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['posts.json']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['posts.json']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['posts.json']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPostsJsonQueryKey>
  >({
    queryKey: getPostsJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['posts.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePostsJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['posts.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['posts.json']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client)['posts.json']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPostsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['posts.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPostsJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePostsJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['posts.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['posts.json']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client)['posts.json']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPostsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['posts.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPostsJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostPostsJsonMutationKey() {
  return ['posts.json', '/posts.json', 'POST'] as const
}

export function getPostPostsJsonMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['posts.json']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['posts.json']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['posts.json']['post']>[0]
      options?: Parameters<(typeof client)['posts.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPostsJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['posts.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPostsJson<
  TError = Exclude<Awaited<ReturnType<(typeof client)['posts.json']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['posts.json']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['posts.json']['post']>[0]
          options?: Parameters<(typeof client)['posts.json']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPostsJsonMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostsIdRepliesJsonQueryKey(params: Parameters<typeof client.posts>[0]) {
  return ['posts', '/posts/{id}/replies.json', params] as const
}

export function getPostsIdRepliesJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.posts>['replies.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.posts>['replies.json']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.posts>[0],
  options?: Parameters<ReturnType<typeof client.posts>['replies.json']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.posts>['replies.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPostsIdRepliesJsonQueryKey>
  >({
    queryKey: getPostsIdRepliesJsonQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .posts(params)
        ['replies.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePostsIdRepliesJson<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.posts>['replies.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.posts>['replies.json']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.posts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.posts>['replies.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPostsIdRepliesJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.posts>['replies.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPostsIdRepliesJsonQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePostsIdRepliesJson<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.posts>['replies.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.posts>['replies.json']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.posts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.posts>['replies.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPostsIdRepliesJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.posts>['replies.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPostsIdRepliesJsonQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutPostsIdLockedJsonMutationKey() {
  return ['posts', '/posts/{id}/locked.json', 'PUT'] as const
}

export function getPutPostsIdLockedJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.posts>['locked.json']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.posts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.posts>['locked.json']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.posts>['locked.json']['put']>[0]
      options: Parameters<ReturnType<typeof client.posts>['locked.json']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutPostsIdLockedJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.posts(params)['locked.json'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutPostsIdLockedJson<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.posts>['locked.json']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.posts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.posts>['locked.json']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.posts>['locked.json']['put']>[0]
          options: Parameters<ReturnType<typeof client.posts>['locked.json']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutPostsIdLockedJsonMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostPostActionsJsonMutationKey() {
  return ['post_actions.json', '/post_actions.json', 'POST'] as const
}

export function getPostPostActionsJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['post_actions.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['post_actions.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['post_actions.json']['post']>[0]
      options: Parameters<(typeof client)['post_actions.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPostActionsJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['post_actions.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPostActionsJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['post_actions.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['post_actions.json']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['post_actions.json']['post']>[0]
          options: Parameters<(typeof client)['post_actions.json']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPostActionsJsonMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSearchJsonQueryKey(
  options?: Parameters<(typeof client)['search.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search.json', '/search.json', keyArgs] as const
}

export function getSearchJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['search.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['search.json']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['search.json']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['search.json']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSearchJsonQueryKey>
  >({
    queryKey: getSearchJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['search.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSearchJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['search.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['search.json']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['search.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSearchJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['search.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSearchJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSearchJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['search.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['search.json']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['search.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSearchJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['search.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSearchJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSiteJsonQueryKey() {
  return ['site.json', '/site.json'] as const
}

export function getSiteJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['site.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['site.json']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['site.json']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['site.json']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSiteJsonQueryKey>
  >({
    queryKey: getSiteJsonQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['site.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSiteJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['site.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['site.json']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client)['site.json']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSiteJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['site.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSiteJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSiteJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['site.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['site.json']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client)['site.json']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSiteJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['site.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSiteJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSiteBasicInfoJsonQueryKey() {
  return ['site', '/site/basic-info.json'] as const
}

export function getSiteBasicInfoJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.site)['basic-info.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.site)['basic-info.json']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.site)['basic-info.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.site)['basic-info.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSiteBasicInfoJsonQueryKey>
  >({
    queryKey: getSiteBasicInfoJsonQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.site['basic-info.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSiteBasicInfoJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.site)['basic-info.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.site)['basic-info.json']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.site)['basic-info.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSiteBasicInfoJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.site)['basic-info.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSiteBasicInfoJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSiteBasicInfoJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.site)['basic-info.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.site)['basic-info.json']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.site)['basic-info.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSiteBasicInfoJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.site)['basic-info.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSiteBasicInfoJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTagGroupsJsonQueryKey() {
  return ['tag_groups.json', '/tag_groups.json'] as const
}

export function getTagGroupsJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['tag_groups.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['tag_groups.json']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['tag_groups.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['tag_groups.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTagGroupsJsonQueryKey>
  >({
    queryKey: getTagGroupsJsonQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['tag_groups.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTagGroupsJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['tag_groups.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['tag_groups.json']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['tag_groups.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagGroupsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['tag_groups.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTagGroupsJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTagGroupsJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['tag_groups.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['tag_groups.json']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['tag_groups.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagGroupsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['tag_groups.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTagGroupsJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostTagGroupsJsonMutationKey() {
  return ['tag_groups.json', '/tag_groups.json', 'POST'] as const
}

export function getPostTagGroupsJsonMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['tag_groups.json']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['tag_groups.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['tag_groups.json']['post']>[0]
      options?: Parameters<(typeof client)['tag_groups.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTagGroupsJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['tag_groups.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTagGroupsJson<
  TError = Exclude<Awaited<ReturnType<(typeof client)['tag_groups.json']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['tag_groups.json']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['tag_groups.json']['post']>[0]
          options?: Parameters<(typeof client)['tag_groups.json']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTagGroupsJsonMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTagsJsonQueryKey() {
  return ['tags.json', '/tags.json'] as const
}

export function getTagsJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['tags.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['tags.json']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['tags.json']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['tags.json']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTagsJsonQueryKey>
  >({
    queryKey: getTagsJsonQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['tags.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTagsJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['tags.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['tags.json']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client)['tags.json']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTagsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['tags.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTagsJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTagsJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['tags.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['tags.json']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client)['tags.json']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTagsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['tags.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTagsJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTIdPostsJsonQueryKey(params: Parameters<typeof client.t>[0]) {
  return ['t', '/t/{id}/posts.json', params] as const
}

export function getTIdPostsJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.t>['posts.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.t>['posts.json']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.t>[0],
  options: Parameters<ReturnType<typeof client.t>['posts.json']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.t>['posts.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTIdPostsJsonQueryKey>
  >({
    queryKey: getTIdPostsJsonQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .t(params)
        ['posts.json'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTIdPostsJson<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.t>['posts.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.t>['posts.json']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.t>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.t>['posts.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTIdPostsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.t>['posts.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getTIdPostsJsonQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTIdPostsJson<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.t>['posts.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.t>['posts.json']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.t>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.t>['posts.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTIdPostsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.t>['posts.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getTIdPostsJsonQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostTIdInviteJsonMutationKey() {
  return ['t', '/t/{id}/invite.json', 'POST'] as const
}

export function getPostTIdInviteJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.t>['invite.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.t>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.t>['invite.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.t>['invite.json']['post']>[0]
      options: Parameters<ReturnType<typeof client.t>['invite.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTIdInviteJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.t(params)['invite.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTIdInviteJson<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.t>['invite.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.t>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.t>['invite.json']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.t>['invite.json']['post']>[0]
          options: Parameters<ReturnType<typeof client.t>['invite.json']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTIdInviteJsonMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostTIdInviteGroupJsonMutationKey() {
  return ['t', '/t/{id}/invite-group.json', 'POST'] as const
}

export function getPostTIdInviteGroupJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.t>['invite-group.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.t>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.t>['invite-group.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.t>['invite-group.json']['post']>[0]
      options: Parameters<ReturnType<typeof client.t>['invite-group.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTIdInviteGroupJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.t(params)['invite-group.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTIdInviteGroupJson<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.t>['invite-group.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.t>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.t>['invite-group.json']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.t>['invite-group.json']['post']>[0]
          options: Parameters<ReturnType<typeof client.t>['invite-group.json']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTIdInviteGroupJsonMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutTIdBookmarkJsonMutationKey() {
  return ['t', '/t/{id}/bookmark.json', 'PUT'] as const
}

export function getPutTIdBookmarkJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.t>['bookmark.json']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.t>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.t>['bookmark.json']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.t>['bookmark.json']['put']>[0]
      options: Parameters<ReturnType<typeof client.t>['bookmark.json']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTIdBookmarkJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.t(params)['bookmark.json'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutTIdBookmarkJson<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.t>['bookmark.json']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.t>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.t>['bookmark.json']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.t>['bookmark.json']['put']>[0]
          options: Parameters<ReturnType<typeof client.t>['bookmark.json']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutTIdBookmarkJsonMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutTIdStatusJsonMutationKey() {
  return ['t', '/t/{id}/status.json', 'PUT'] as const
}

export function getPutTIdStatusJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.t>['status.json']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.t>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.t>['status.json']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.t>['status.json']['put']>[0]
      options: Parameters<ReturnType<typeof client.t>['status.json']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTIdStatusJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.t(params)['status.json'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutTIdStatusJson<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.t>['status.json']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.t>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.t>['status.json']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.t>['status.json']['put']>[0]
          options: Parameters<ReturnType<typeof client.t>['status.json']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutTIdStatusJsonMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getLatestJsonQueryKey(
  options: Parameters<(typeof client)['latest.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['latest.json', '/latest.json', keyArgs] as const
}

export function getLatestJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['latest.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['latest.json']['get']>>['error'], null>,
>(options: Parameters<(typeof client)['latest.json']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['latest.json']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLatestJsonQueryKey>
  >({
    queryKey: getLatestJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['latest.json'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useLatestJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['latest.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['latest.json']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['latest.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLatestJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['latest.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getLatestJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseLatestJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['latest.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['latest.json']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['latest.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLatestJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['latest.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getLatestJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTopJsonQueryKey(options: Parameters<(typeof client)['top.json']['get']>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['top.json', '/top.json', keyArgs] as const
}

export function getTopJsonQueryOptions<
  TData = Extract<Awaited<ReturnType<(typeof client)['top.json']['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['top.json']['get']>>['error'], null>,
>(options: Parameters<(typeof client)['top.json']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['top.json']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTopJsonQueryKey>
  >({
    queryKey: getTopJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['top.json'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTopJson<
  TData = Extract<Awaited<ReturnType<(typeof client)['top.json']['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['top.json']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client)['top.json']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTopJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['top.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getTopJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTopJson<
  TData = Extract<Awaited<ReturnType<(typeof client)['top.json']['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['top.json']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client)['top.json']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTopJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['top.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getTopJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostTIdNotificationsJsonMutationKey() {
  return ['t', '/t/{id}/notifications.json', 'POST'] as const
}

export function getPostTIdNotificationsJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.t>['notifications.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.t>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.t>['notifications.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.t>['notifications.json']['post']>[0]
      options: Parameters<ReturnType<typeof client.t>['notifications.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTIdNotificationsJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.t(params)['notifications.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTIdNotificationsJson<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.t>['notifications.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.t>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.t>['notifications.json']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.t>['notifications.json']['post']>[0]
          options: Parameters<ReturnType<typeof client.t>['notifications.json']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTIdNotificationsJsonMutationOptions<TError, TOnMutateResult>(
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

export function getPutTIdChangeTimestampJsonMutationKey() {
  return ['t', '/t/{id}/change-timestamp.json', 'PUT'] as const
}

export function getPutTIdChangeTimestampJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.t>['change-timestamp.json']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.t>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.t>['change-timestamp.json']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.t>['change-timestamp.json']['put']>[0]
      options: Parameters<ReturnType<typeof client.t>['change-timestamp.json']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTIdChangeTimestampJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.t(params)['change-timestamp.json'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutTIdChangeTimestampJson<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.t>['change-timestamp.json']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.t>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.t>['change-timestamp.json']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.t>['change-timestamp.json']['put']>[0]
          options: Parameters<ReturnType<typeof client.t>['change-timestamp.json']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutTIdChangeTimestampJsonMutationOptions<TError, TOnMutateResult>(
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

export function getPostTIdTimerJsonMutationKey() {
  return ['t', '/t/{id}/timer.json', 'POST'] as const
}

export function getPostTIdTimerJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.t>['timer.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.t>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.t>['timer.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.t>['timer.json']['post']>[0]
      options: Parameters<ReturnType<typeof client.t>['timer.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTIdTimerJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.t(params)['timer.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTIdTimerJson<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.t>['timer.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.t>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.t>['timer.json']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.t>['timer.json']['post']>[0]
          options: Parameters<ReturnType<typeof client.t>['timer.json']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTIdTimerJsonMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUploadsJsonMutationKey() {
  return ['uploads.json', '/uploads.json', 'POST'] as const
}

export function getPostUploadsJsonMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['uploads.json']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['uploads.json']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['uploads.json']['post']>[0]
      options?: Parameters<(typeof client)['uploads.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUploadsJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['uploads.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUploadsJson<
  TError = Exclude<Awaited<ReturnType<(typeof client)['uploads.json']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['uploads.json']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['uploads.json']['post']>[0]
          options?: Parameters<(typeof client)['uploads.json']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUploadsJsonMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUploadsGeneratePresignedPutJsonMutationKey() {
  return ['uploads', '/uploads/generate-presigned-put.json', 'POST'] as const
}

export function getPostUploadsGeneratePresignedPutJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.uploads)['generate-presigned-put.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.uploads)['generate-presigned-put.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.uploads)['generate-presigned-put.json']['post']>[0]
      options?: Parameters<(typeof client.uploads)['generate-presigned-put.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUploadsGeneratePresignedPutJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.uploads['generate-presigned-put.json'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostUploadsGeneratePresignedPutJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.uploads)['generate-presigned-put.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.uploads)['generate-presigned-put.json']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.uploads)['generate-presigned-put.json']['post']>[0]
          options?: Parameters<(typeof client.uploads)['generate-presigned-put.json']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUploadsGeneratePresignedPutJsonMutationOptions<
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

export function getPostUploadsCompleteExternalUploadJsonMutationKey() {
  return ['uploads', '/uploads/complete-external-upload.json', 'POST'] as const
}

export function getPostUploadsCompleteExternalUploadJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.uploads)['complete-external-upload.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.uploads)['complete-external-upload.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.uploads)['complete-external-upload.json']['post']>[0]
      options?: Parameters<(typeof client.uploads)['complete-external-upload.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUploadsCompleteExternalUploadJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.uploads['complete-external-upload.json'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostUploadsCompleteExternalUploadJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.uploads)['complete-external-upload.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.uploads)['complete-external-upload.json']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.uploads)['complete-external-upload.json']['post']>[0]
          options?: Parameters<(typeof client.uploads)['complete-external-upload.json']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUploadsCompleteExternalUploadJsonMutationOptions<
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

export function getPostUploadsCreateMultipartJsonMutationKey() {
  return ['uploads', '/uploads/create-multipart.json', 'POST'] as const
}

export function getPostUploadsCreateMultipartJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.uploads)['create-multipart.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.uploads)['create-multipart.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.uploads)['create-multipart.json']['post']>[0]
      options?: Parameters<(typeof client.uploads)['create-multipart.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUploadsCreateMultipartJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.uploads['create-multipart.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUploadsCreateMultipartJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.uploads)['create-multipart.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.uploads)['create-multipart.json']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.uploads)['create-multipart.json']['post']>[0]
          options?: Parameters<(typeof client.uploads)['create-multipart.json']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUploadsCreateMultipartJsonMutationOptions<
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

export function getPostUploadsBatchPresignMultipartPartsJsonMutationKey() {
  return ['uploads', '/uploads/batch-presign-multipart-parts.json', 'POST'] as const
}

export function getPostUploadsBatchPresignMultipartPartsJsonMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.uploads)['batch-presign-multipart-parts.json']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.uploads)['batch-presign-multipart-parts.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.uploads)['batch-presign-multipart-parts.json']['post']>[0]
      options?: Parameters<(typeof client.uploads)['batch-presign-multipart-parts.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUploadsBatchPresignMultipartPartsJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.uploads['batch-presign-multipart-parts.json'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostUploadsBatchPresignMultipartPartsJson<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.uploads)['batch-presign-multipart-parts.json']['post']>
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
            ReturnType<(typeof client.uploads)['batch-presign-multipart-parts.json']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.uploads)['batch-presign-multipart-parts.json']['post']>[0]
          options?: Parameters<
            (typeof client.uploads)['batch-presign-multipart-parts.json']['post']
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
  const mutationDefaults = getPostUploadsBatchPresignMultipartPartsJsonMutationOptions<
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

export function getPostUploadsAbortMultipartJsonMutationKey() {
  return ['uploads', '/uploads/abort-multipart.json', 'POST'] as const
}

export function getPostUploadsAbortMultipartJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.uploads)['abort-multipart.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.uploads)['abort-multipart.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.uploads)['abort-multipart.json']['post']>[0]
      options?: Parameters<(typeof client.uploads)['abort-multipart.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUploadsAbortMultipartJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.uploads['abort-multipart.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUploadsAbortMultipartJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.uploads)['abort-multipart.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.uploads)['abort-multipart.json']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.uploads)['abort-multipart.json']['post']>[0]
          options?: Parameters<(typeof client.uploads)['abort-multipart.json']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUploadsAbortMultipartJsonMutationOptions<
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

export function getPostUploadsCompleteMultipartJsonMutationKey() {
  return ['uploads', '/uploads/complete-multipart.json', 'POST'] as const
}

export function getPostUploadsCompleteMultipartJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.uploads)['complete-multipart.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.uploads)['complete-multipart.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.uploads)['complete-multipart.json']['post']>[0]
      options?: Parameters<(typeof client.uploads)['complete-multipart.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUploadsCompleteMultipartJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.uploads['complete-multipart.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUploadsCompleteMultipartJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.uploads)['complete-multipart.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.uploads)['complete-multipart.json']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.uploads)['complete-multipart.json']['post']>[0]
          options?: Parameters<(typeof client.uploads)['complete-multipart.json']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUploadsCompleteMultipartJsonMutationOptions<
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

export function getPostUserBadgesJsonMutationKey() {
  return ['user_badges.json', '/user_badges.json', 'POST'] as const
}

export function getPostUserBadgesJsonMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['user_badges.json']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['user_badges.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['user_badges.json']['post']>[0]
      options?: Parameters<(typeof client)['user_badges.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserBadgesJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['user_badges.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserBadgesJson<
  TError = Exclude<Awaited<ReturnType<(typeof client)['user_badges.json']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['user_badges.json']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['user_badges.json']['post']>[0]
          options?: Parameters<(typeof client)['user_badges.json']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUserBadgesJsonMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUsersJsonMutationKey() {
  return ['users.json', '/users.json', 'POST'] as const
}

export function getPostUsersJsonMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['users.json']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['users.json']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['users.json']['post']>[0]
      options: Parameters<(typeof client)['users.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['users.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsersJson<
  TError = Exclude<Awaited<ReturnType<(typeof client)['users.json']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['users.json']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['users.json']['post']>[0]
          options: Parameters<(typeof client)['users.json']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsersJsonMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutUUsernamePreferencesAvatarPickJsonMutationKey() {
  return ['u', '/u/{username}/preferences/avatar/pick.json', 'PUT'] as const
}

export function getPutUUsernamePreferencesAvatarPickJsonMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.u>['preferences']['avatar']['pick.json']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.u>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.u>['preferences']['avatar']['pick.json']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.u>['preferences']['avatar']['pick.json']['put']>[0]
      options?: Parameters<
        ReturnType<typeof client.u>['preferences']['avatar']['pick.json']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUUsernamePreferencesAvatarPickJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .u(params)
        .preferences.avatar['pick.json'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUUsernamePreferencesAvatarPickJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.u>['preferences']['avatar']['pick.json']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.u>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.u>['preferences']['avatar']['pick.json']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.u>['preferences']['avatar']['pick.json']['put']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.u>['preferences']['avatar']['pick.json']['put']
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
  const mutationDefaults = getPutUUsernamePreferencesAvatarPickJsonMutationOptions<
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

export function getPutUUsernamePreferencesEmailJsonMutationKey() {
  return ['u', '/u/{username}/preferences/email.json', 'PUT'] as const
}

export function getPutUUsernamePreferencesEmailJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.u>['preferences']['email.json']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.u>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.u>['preferences']['email.json']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.u>['preferences']['email.json']['put']>[0]
      options?: Parameters<ReturnType<typeof client.u>['preferences']['email.json']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUUsernamePreferencesEmailJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.u(params).preferences['email.json'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUUsernamePreferencesEmailJson<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.u>['preferences']['email.json']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.u>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.u>['preferences']['email.json']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.u>['preferences']['email.json']['put']>[0]
          options?: Parameters<ReturnType<typeof client.u>['preferences']['email.json']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutUUsernamePreferencesEmailJsonMutationOptions<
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

export function getPutUUsernamePreferencesUsernameJsonMutationKey() {
  return ['u', '/u/{username}/preferences/username.json', 'PUT'] as const
}

export function getPutUUsernamePreferencesUsernameJsonMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.u>['preferences']['username.json']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.u>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.u>['preferences']['username.json']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.u>['preferences']['username.json']['put']>[0]
      options?: Parameters<ReturnType<typeof client.u>['preferences']['username.json']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUUsernamePreferencesUsernameJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.u(params).preferences['username.json'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUUsernamePreferencesUsernameJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.u>['preferences']['username.json']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.u>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.u>['preferences']['username.json']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.u>['preferences']['username.json']['put']>[0]
          options?: Parameters<
            ReturnType<typeof client.u>['preferences']['username.json']['put']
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
  const mutationDefaults = getPutUUsernamePreferencesUsernameJsonMutationOptions<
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

export function getDirectoryItemsJsonQueryKey(
  options: Parameters<(typeof client)['directory_items.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['directory_items.json', '/directory_items.json', keyArgs] as const
}

export function getDirectoryItemsJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['directory_items.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['directory_items.json']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['directory_items.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['directory_items.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDirectoryItemsJsonQueryKey>
  >({
    queryKey: getDirectoryItemsJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['directory_items.json'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDirectoryItemsJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['directory_items.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['directory_items.json']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['directory_items.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDirectoryItemsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['directory_items.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getDirectoryItemsJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDirectoryItemsJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['directory_items.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['directory_items.json']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['directory_items.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDirectoryItemsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['directory_items.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getDirectoryItemsJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutAdminUsersIdActivateJsonMutationKey() {
  return ['admin', '/admin/users/{id}/activate.json', 'PUT'] as const
}

export function getPutAdminUsersIdActivateJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.users>['activate.json']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.users>['activate.json']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.admin.users>['activate.json']['put']>[0]
      options?: Parameters<ReturnType<typeof client.admin.users>['activate.json']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAdminUsersIdActivateJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.users(params)['activate.json'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAdminUsersIdActivateJson<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.users>['activate.json']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.users>['activate.json']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.admin.users>['activate.json']['put']>[0]
          options?: Parameters<ReturnType<typeof client.admin.users>['activate.json']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAdminUsersIdActivateJsonMutationOptions<TError, TOnMutateResult>(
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

export function getPutAdminUsersIdDeactivateJsonMutationKey() {
  return ['admin', '/admin/users/{id}/deactivate.json', 'PUT'] as const
}

export function getPutAdminUsersIdDeactivateJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.users>['deactivate.json']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.users>['deactivate.json']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.admin.users>['deactivate.json']['put']>[0]
      options?: Parameters<ReturnType<typeof client.admin.users>['deactivate.json']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAdminUsersIdDeactivateJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.users(params)['deactivate.json'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAdminUsersIdDeactivateJson<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.users>['deactivate.json']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.users>['deactivate.json']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.admin.users>['deactivate.json']['put']>[0]
          options?: Parameters<ReturnType<typeof client.admin.users>['deactivate.json']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAdminUsersIdDeactivateJsonMutationOptions<TError, TOnMutateResult>(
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

export function getPutAdminUsersIdSuspendJsonMutationKey() {
  return ['admin', '/admin/users/{id}/suspend.json', 'PUT'] as const
}

export function getPutAdminUsersIdSuspendJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.users>['suspend.json']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.users>['suspend.json']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.admin.users>['suspend.json']['put']>[0]
      options?: Parameters<ReturnType<typeof client.admin.users>['suspend.json']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAdminUsersIdSuspendJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.users(params)['suspend.json'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAdminUsersIdSuspendJson<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.users>['suspend.json']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.users>['suspend.json']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.admin.users>['suspend.json']['put']>[0]
          options?: Parameters<ReturnType<typeof client.admin.users>['suspend.json']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAdminUsersIdSuspendJsonMutationOptions<TError, TOnMutateResult>(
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

export function getPutAdminUsersIdSilenceJsonMutationKey() {
  return ['admin', '/admin/users/{id}/silence.json', 'PUT'] as const
}

export function getPutAdminUsersIdSilenceJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.users>['silence.json']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.users>['silence.json']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.admin.users>['silence.json']['put']>[0]
      options?: Parameters<ReturnType<typeof client.admin.users>['silence.json']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAdminUsersIdSilenceJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.users(params)['silence.json'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAdminUsersIdSilenceJson<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.users>['silence.json']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.users>['silence.json']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.admin.users>['silence.json']['put']>[0]
          options?: Parameters<ReturnType<typeof client.admin.users>['silence.json']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAdminUsersIdSilenceJsonMutationOptions<TError, TOnMutateResult>(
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

export function getPutAdminUsersIdAnonymizeJsonMutationKey() {
  return ['admin', '/admin/users/{id}/anonymize.json', 'PUT'] as const
}

export function getPutAdminUsersIdAnonymizeJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.users>['anonymize.json']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.users>['anonymize.json']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.admin.users>['anonymize.json']['put']>[0]
      options?: Parameters<ReturnType<typeof client.admin.users>['anonymize.json']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAdminUsersIdAnonymizeJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.users(params)['anonymize.json'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAdminUsersIdAnonymizeJson<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.users>['anonymize.json']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.users>['anonymize.json']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.admin.users>['anonymize.json']['put']>[0]
          options?: Parameters<ReturnType<typeof client.admin.users>['anonymize.json']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAdminUsersIdAnonymizeJsonMutationOptions<TError, TOnMutateResult>(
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

export function getPostAdminUsersIdMergeJsonMutationKey() {
  return ['admin', '/admin/users/{id}/merge.json', 'POST'] as const
}

export function getPostAdminUsersIdMergeJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.users>['merge.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.users>['merge.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.admin.users>['merge.json']['post']>[0]
      options: Parameters<ReturnType<typeof client.admin.users>['merge.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminUsersIdMergeJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.users(params)['merge.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdminUsersIdMergeJson<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.users>['merge.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.users>['merge.json']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.admin.users>['merge.json']['post']>[0]
          options: Parameters<ReturnType<typeof client.admin.users>['merge.json']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdminUsersIdMergeJsonMutationOptions<TError, TOnMutateResult>(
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

export function getPostAdminUsersIdLogOutJsonMutationKey() {
  return ['admin', '/admin/users/{id}/log_out.json', 'POST'] as const
}

export function getPostAdminUsersIdLogOutJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.users>['log_out.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.admin.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.admin.users>['log_out.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.admin.users>['log_out.json']['post']>[0]
      options?: Parameters<ReturnType<typeof client.admin.users>['log_out.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminUsersIdLogOutJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.users(params)['log_out.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdminUsersIdLogOutJson<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.users>['log_out.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.admin.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.admin.users>['log_out.json']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.admin.users>['log_out.json']['post']>[0]
          options?: Parameters<ReturnType<typeof client.admin.users>['log_out.json']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdminUsersIdLogOutJsonMutationOptions<TError, TOnMutateResult>(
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

export function getPostUserAvatarUsernameRefreshGravatarJsonMutationKey() {
  return ['user_avatar', '/user_avatar/{username}/refresh_gravatar.json', 'POST'] as const
}

export function getPostUserAvatarUsernameRefreshGravatarJsonMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.user_avatar>['refresh_gravatar.json']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.user_avatar>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.user_avatar>['refresh_gravatar.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.user_avatar>['refresh_gravatar.json']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.user_avatar>['refresh_gravatar.json']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserAvatarUsernameRefreshGravatarJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .user_avatar(params)
        ['refresh_gravatar.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserAvatarUsernameRefreshGravatarJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.user_avatar>['refresh_gravatar.json']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.user_avatar>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.user_avatar>['refresh_gravatar.json']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.user_avatar>['refresh_gravatar.json']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.user_avatar>['refresh_gravatar.json']['post']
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
  const mutationDefaults = getPostUserAvatarUsernameRefreshGravatarJsonMutationOptions<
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

export function getAdminUsersJsonQueryKey(
  options?: Parameters<(typeof client.admin)['users.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/users.json', keyArgs] as const
}

export function getAdminUsersJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.admin)['users.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.admin)['users.json']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.admin)['users.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.admin)['users.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAdminUsersJsonQueryKey>
  >({
    queryKey: getAdminUsersJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin['users.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAdminUsersJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.admin)['users.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.admin)['users.json']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.admin)['users.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminUsersJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.admin)['users.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAdminUsersJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAdminUsersJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.admin)['users.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.admin)['users.json']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.admin)['users.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAdminUsersJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.admin)['users.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAdminUsersJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getUserActionsJsonQueryKey(
  options: Parameters<(typeof client)['user_actions.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['user_actions.json', '/user_actions.json', keyArgs] as const
}

export function getUserActionsJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['user_actions.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['user_actions.json']['get']>>['error'], null>,
>(options: Parameters<(typeof client)['user_actions.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['user_actions.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserActionsJsonQueryKey>
  >({
    queryKey: getUserActionsJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['user_actions.json'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUserActionsJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['user_actions.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['user_actions.json']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['user_actions.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserActionsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['user_actions.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getUserActionsJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUserActionsJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['user_actions.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['user_actions.json']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['user_actions.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserActionsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['user_actions.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getUserActionsJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostSessionForgotPasswordJsonMutationKey() {
  return ['session', '/session/forgot_password.json', 'POST'] as const
}

export function getPostSessionForgotPasswordJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.session)['forgot_password.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.session)['forgot_password.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.session)['forgot_password.json']['post']>[0]
      options?: Parameters<(typeof client.session)['forgot_password.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSessionForgotPasswordJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.session['forgot_password.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSessionForgotPasswordJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.session)['forgot_password.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.session)['forgot_password.json']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.session)['forgot_password.json']['post']>[0]
          options?: Parameters<(typeof client.session)['forgot_password.json']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSessionForgotPasswordJsonMutationOptions<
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

export function getUUsernameEmailsJsonQueryKey(params: Parameters<typeof client.u>[0]) {
  return ['u', '/u/{username}/emails.json', params] as const
}

export function getUUsernameEmailsJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.u>['emails.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.u>['emails.json']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.u>[0],
  options?: Parameters<ReturnType<typeof client.u>['emails.json']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.u>['emails.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUUsernameEmailsJsonQueryKey>
  >({
    queryKey: getUUsernameEmailsJsonQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .u(params)
        ['emails.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUUsernameEmailsJson<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.u>['emails.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.u>['emails.json']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.u>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.u>['emails.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUUsernameEmailsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.u>['emails.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getUUsernameEmailsJsonQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUUsernameEmailsJson<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.u>['emails.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.u>['emails.json']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.u>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.u>['emails.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUUsernameEmailsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.u>['emails.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getUUsernameEmailsJsonQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}
