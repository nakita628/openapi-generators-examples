import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getGetDiscoursePostEventEventsJsonKey(
  options?: Parameters<(typeof client)['discourse-post-event']['events.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['discourse-post-event', '/discourse-post-event/events.json', keyArgs] as const
}

export function useGetDiscoursePostEventEventsJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['discourse-post-event']['events.json']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['discourse-post-event']['events.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['discourse-post-event']['events.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDiscoursePostEventEventsJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['discourse-post-event']['events.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['discourse-post-event']['events.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDiscoursePostEventEventsJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['discourse-post-event']['events.json']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['discourse-post-event']['events.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['discourse-post-event']['events.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDiscoursePostEventEventsJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['discourse-post-event']['events.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['discourse-post-event']['events.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDiscoursePostEventEventsIcsKey(
  options?: Parameters<(typeof client)['discourse-post-event']['events.ics']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['discourse-post-event', '/discourse-post-event/events.ics', keyArgs] as const
}

export function useGetDiscoursePostEventEventsIcs<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['discourse-post-event']['events.ics']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['discourse-post-event']['events.ics']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['discourse-post-event']['events.ics']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDiscoursePostEventEventsIcsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['discourse-post-event']['events.ics']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['discourse-post-event']['events.ics'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDiscoursePostEventEventsIcs<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['discourse-post-event']['events.ics']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['discourse-post-event']['events.ics']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['discourse-post-event']['events.ics']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDiscoursePostEventEventsIcsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['discourse-post-event']['events.ics']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['discourse-post-event']['events.ics'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAdminBackupsJsonKey() {
  return ['admin', '/admin/backups.json'] as const
}

export function useGetAdminBackupsJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['backups.json']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.admin)['backups.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.admin)['backups.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAdminBackupsJsonKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.admin)['backups.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin['backups.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminBackupsJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['backups.json']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.admin)['backups.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.admin)['backups.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAdminBackupsJsonKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.admin)['backups.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin['backups.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAdminBackupsJsonKey() {
  return ['admin', '/admin/backups.json', 'POST'] as const
}

export function usePostAdminBackupsJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['backups.json']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.admin)['backups.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.admin)['backups.json']['post']>[0]
      options?: Parameters<(typeof client.admin)['backups.json']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminBackupsJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.admin)['backups.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.admin)['backups.json']['post']>[0]
        options?: Parameters<(typeof client.admin)['backups.json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.admin)['backups.json']['post']>[0]
            options?: Parameters<(typeof client.admin)['backups.json']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin['backups.json'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdminBackupsFilenameKey(
  params: Parameters<typeof client.admin.backups>[0],
  options: Parameters<ReturnType<typeof client.admin.backups>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/backups/{filename}', params, keyArgs] as const
}

export function useGetAdminBackupsFilename<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.backups>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.backups>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.backups>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.admin.backups>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminBackupsFilenameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.backups>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.backups(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminBackupsFilename<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.backups>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.backups>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.backups>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.admin.backups>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminBackupsFilenameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.backups>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin.backups(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAdminBackupsFilenameKey() {
  return ['admin', '/admin/backups/{filename}', 'PUT'] as const
}

export function usePutAdminBackupsFilename<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.backups>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.backups>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.backups>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.admin.backups>['put']>[0]
        options?: Parameters<ReturnType<typeof client.admin.backups>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAdminBackupsFilenameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.backups>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.admin.backups>['put']>[0]
        options?: Parameters<ReturnType<typeof client.admin.backups>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.admin.backups>['put']>[0]
            options?: Parameters<ReturnType<typeof client.admin.backups>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin.backups(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdminBadgesJsonKey() {
  return ['admin', '/admin/badges.json'] as const
}

export function useGetAdminBadgesJson<
  TError = Exclude<Awaited<ReturnType<(typeof client.admin)['badges.json']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.admin)['badges.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.admin)['badges.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAdminBadgesJsonKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.admin)['badges.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin['badges.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminBadgesJson<
  TError = Exclude<Awaited<ReturnType<(typeof client.admin)['badges.json']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.admin)['badges.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.admin)['badges.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAdminBadgesJsonKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.admin)['badges.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin['badges.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAdminBadgesJsonKey() {
  return ['admin', '/admin/badges.json', 'POST'] as const
}

export function usePostAdminBadgesJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['badges.json']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.admin)['badges.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.admin)['badges.json']['post']>[0]
      options?: Parameters<(typeof client.admin)['badges.json']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminBadgesJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.admin)['badges.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.admin)['badges.json']['post']>[0]
        options?: Parameters<(typeof client.admin)['badges.json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.admin)['badges.json']['post']>[0]
            options?: Parameters<(typeof client.admin)['badges.json']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin['badges.json'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCategoriesJsonKey(
  options?: Parameters<(typeof client)['categories.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['categories.json', '/categories.json', keyArgs] as const
}

export function useGetCategoriesJson<
  TError = Exclude<Awaited<ReturnType<(typeof client)['categories.json']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['categories.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['categories.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCategoriesJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['categories.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['categories.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCategoriesJson<
  TError = Exclude<Awaited<ReturnType<(typeof client)['categories.json']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['categories.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['categories.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCategoriesJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['categories.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['categories.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCategoriesJsonKey() {
  return ['categories.json', '/categories.json', 'POST'] as const
}

export function usePostCategoriesJson<
  TError = Exclude<Awaited<ReturnType<(typeof client)['categories.json']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['categories.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['categories.json']['post']>[0]
      options?: Parameters<(typeof client)['categories.json']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCategoriesJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['categories.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['categories.json']['post']>[0]
        options?: Parameters<(typeof client)['categories.json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['categories.json']['post']>[0]
            options?: Parameters<(typeof client)['categories.json']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['categories.json'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCIdShowJsonKey(params: Parameters<typeof client.c>[0]) {
  return ['c', '/c/{id}/show.json', params] as const
}

export function useGetCIdShowJson<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.c>['show.json']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.c>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.c>['show.json']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.c>['show.json']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetCIdShowJsonKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.c>['show.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.c(params)['show.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCIdShowJson<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.c>['show.json']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.c>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.c>['show.json']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.c>['show.json']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetCIdShowJsonKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.c>['show.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.c(params)['show.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAdminGroupsJsonKey() {
  return ['admin', '/admin/groups.json', 'POST'] as const
}

export function usePostAdminGroupsJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.admin)['groups.json']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.admin)['groups.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.admin)['groups.json']['post']>[0]
      options?: Parameters<(typeof client.admin)['groups.json']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminGroupsJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.admin)['groups.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.admin)['groups.json']['post']>[0]
        options?: Parameters<(typeof client.admin)['groups.json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.admin)['groups.json']['post']>[0]
            options?: Parameters<(typeof client.admin)['groups.json']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin['groups.json'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGroupsNameMembersJsonKey(params: Parameters<typeof client.groups>[0]) {
  return ['groups', '/groups/{name}/members.json', params] as const
}

export function useGetGroupsNameMembersJson<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['members.json']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.groups>['members.json']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.groups>['members.json']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGroupsNameMembersJsonKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.groups>['members.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.groups(params)['members.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGroupsNameMembersJson<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['members.json']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.groups>['members.json']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.groups>['members.json']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGroupsNameMembersJsonKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.groups>['members.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.groups(params)['members.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutGroupsIdMembersJsonKey() {
  return ['groups', '/groups/{id}/members.json', 'PUT'] as const
}

export function usePutGroupsIdMembersJson<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['members.json']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.groups>['members.json']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.groups>['members.json']['put']>[0]
        options?: Parameters<ReturnType<typeof client.groups>['members.json']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutGroupsIdMembersJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.groups>['members.json']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.groups>['members.json']['put']>[0]
        options?: Parameters<ReturnType<typeof client.groups>['members.json']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.groups>['members.json']['put']>[0]
            options?: Parameters<ReturnType<typeof client.groups>['members.json']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .groups(params)
          ['members.json'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteGroupsIdMembersJsonKey() {
  return ['groups', '/groups/{id}/members.json', 'DELETE'] as const
}

export function useDeleteGroupsIdMembersJson<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups>['members.json']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.groups>['members.json']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.groups>['members.json']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.groups>['members.json']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteGroupsIdMembersJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.groups>['members.json']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.groups>['members.json']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.groups>['members.json']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.groups>['members.json']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.groups>['members.json']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .groups(params)
          ['members.json'].delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetGroupsJsonKey() {
  return ['groups.json', '/groups.json'] as const
}

export function useGetGroupsJson<
  TError = Exclude<Awaited<ReturnType<(typeof client)['groups.json']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['groups.json']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['groups.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetGroupsJsonKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<(typeof client)['groups.json']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['groups.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGroupsJson<
  TError = Exclude<Awaited<ReturnType<(typeof client)['groups.json']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['groups.json']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['groups.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetGroupsJsonKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<(typeof client)['groups.json']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['groups.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostInvitesJsonKey() {
  return ['invites.json', '/invites.json', 'POST'] as const
}

export function usePostInvitesJson<
  TError = Exclude<Awaited<ReturnType<(typeof client)['invites.json']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['invites.json']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['invites.json']['post']>[0]
      options: Parameters<(typeof client)['invites.json']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostInvitesJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['invites.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['invites.json']['post']>[0]
        options: Parameters<(typeof client)['invites.json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['invites.json']['post']>[0]
            options: Parameters<(typeof client)['invites.json']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['invites.json'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostInvitesCreateMultipleJsonKey() {
  return ['invites', '/invites/create-multiple.json', 'POST'] as const
}

export function usePostInvitesCreateMultipleJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.invites)['create-multiple.json']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.invites)['create-multiple.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.invites)['create-multiple.json']['post']>[0]
      options: Parameters<(typeof client.invites)['create-multiple.json']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostInvitesCreateMultipleJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.invites)['create-multiple.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.invites)['create-multiple.json']['post']>[0]
        options: Parameters<(typeof client.invites)['create-multiple.json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.invites)['create-multiple.json']['post']>[0]
            options: Parameters<(typeof client.invites)['create-multiple.json']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.invites['create-multiple.json'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetNotificationsJsonKey() {
  return ['notifications.json', '/notifications.json'] as const
}

export function useGetNotificationsJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['notifications.json']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['notifications.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['notifications.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetNotificationsJsonKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['notifications.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['notifications.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNotificationsJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['notifications.json']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['notifications.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['notifications.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetNotificationsJsonKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['notifications.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['notifications.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutNotificationsMarkReadJsonKey() {
  return ['notifications', '/notifications/mark-read.json', 'PUT'] as const
}

export function usePutNotificationsMarkReadJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.notifications)['mark-read.json']['put']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.notifications)['mark-read.json']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.notifications)['mark-read.json']['put']>[0]
      options?: Parameters<(typeof client.notifications)['mark-read.json']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutNotificationsMarkReadJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.notifications)['mark-read.json']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.notifications)['mark-read.json']['put']>[0]
        options?: Parameters<(typeof client.notifications)['mark-read.json']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.notifications)['mark-read.json']['put']>[0]
            options?: Parameters<(typeof client.notifications)['mark-read.json']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.notifications['mark-read.json'].put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPostsJsonKey(options?: Parameters<(typeof client)['posts.json']['get']>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['posts.json', '/posts.json', keyArgs] as const
}

export function useGetPostsJson<
  TError = Exclude<Awaited<ReturnType<(typeof client)['posts.json']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['posts.json']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['posts.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPostsJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<(typeof client)['posts.json']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['posts.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPostsJson<
  TError = Exclude<Awaited<ReturnType<(typeof client)['posts.json']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['posts.json']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['posts.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPostsJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<(typeof client)['posts.json']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['posts.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostPostsJsonKey() {
  return ['posts.json', '/posts.json', 'POST'] as const
}

export function usePostPostsJson<
  TError = Exclude<Awaited<ReturnType<(typeof client)['posts.json']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['posts.json']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['posts.json']['post']>[0]
      options?: Parameters<(typeof client)['posts.json']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPostsJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<(typeof client)['posts.json']['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['posts.json']['post']>[0]
        options?: Parameters<(typeof client)['posts.json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['posts.json']['post']>[0]
            options?: Parameters<(typeof client)['posts.json']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['posts.json'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPostsIdRepliesJsonKey(params: Parameters<typeof client.posts>[0]) {
  return ['posts', '/posts/{id}/replies.json', params] as const
}

export function useGetPostsIdRepliesJson<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.posts>['replies.json']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.posts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.posts>['replies.json']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.posts>['replies.json']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPostsIdRepliesJsonKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.posts>['replies.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.posts(params)['replies.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPostsIdRepliesJson<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.posts>['replies.json']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.posts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.posts>['replies.json']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.posts>['replies.json']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPostsIdRepliesJsonKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.posts>['replies.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.posts(params)['replies.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutPostsIdLockedJsonKey() {
  return ['posts', '/posts/{id}/locked.json', 'PUT'] as const
}

export function usePutPostsIdLockedJson<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.posts>['locked.json']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.posts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.posts>['locked.json']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.posts>['locked.json']['put']>[0]
        options: Parameters<ReturnType<typeof client.posts>['locked.json']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutPostsIdLockedJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.posts>['locked.json']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.posts>['locked.json']['put']>[0]
        options: Parameters<ReturnType<typeof client.posts>['locked.json']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.posts>['locked.json']['put']>[0]
            options: Parameters<ReturnType<typeof client.posts>['locked.json']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.posts(params)['locked.json'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPostActionsJsonKey() {
  return ['post_actions.json', '/post_actions.json', 'POST'] as const
}

export function usePostPostActionsJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['post_actions.json']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['post_actions.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['post_actions.json']['post']>[0]
      options: Parameters<(typeof client)['post_actions.json']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPostActionsJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['post_actions.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['post_actions.json']['post']>[0]
        options: Parameters<(typeof client)['post_actions.json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['post_actions.json']['post']>[0]
            options: Parameters<(typeof client)['post_actions.json']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['post_actions.json'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSearchJsonKey(
  options?: Parameters<(typeof client)['search.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search.json', '/search.json', keyArgs] as const
}

export function useGetSearchJson<
  TError = Exclude<Awaited<ReturnType<(typeof client)['search.json']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['search.json']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['search.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSearchJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<(typeof client)['search.json']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['search.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSearchJson<
  TError = Exclude<Awaited<ReturnType<(typeof client)['search.json']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['search.json']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['search.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSearchJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<(typeof client)['search.json']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['search.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSiteJsonKey() {
  return ['site.json', '/site.json'] as const
}

export function useGetSiteJson<
  TError = Exclude<Awaited<ReturnType<(typeof client)['site.json']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['site.json']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['site.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSiteJsonKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<(typeof client)['site.json']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['site.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSiteJson<
  TError = Exclude<Awaited<ReturnType<(typeof client)['site.json']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['site.json']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['site.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSiteJsonKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<(typeof client)['site.json']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['site.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSiteBasicInfoJsonKey() {
  return ['site', '/site/basic-info.json'] as const
}

export function useGetSiteBasicInfoJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.site)['basic-info.json']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.site)['basic-info.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.site)['basic-info.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSiteBasicInfoJsonKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.site)['basic-info.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.site['basic-info.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSiteBasicInfoJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.site)['basic-info.json']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.site)['basic-info.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.site)['basic-info.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSiteBasicInfoJsonKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.site)['basic-info.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.site['basic-info.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTagGroupsJsonKey() {
  return ['tag_groups.json', '/tag_groups.json'] as const
}

export function useGetTagGroupsJson<
  TError = Exclude<Awaited<ReturnType<(typeof client)['tag_groups.json']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['tag_groups.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['tag_groups.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetTagGroupsJsonKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['tag_groups.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['tag_groups.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTagGroupsJson<
  TError = Exclude<Awaited<ReturnType<(typeof client)['tag_groups.json']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['tag_groups.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['tag_groups.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetTagGroupsJsonKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['tag_groups.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['tag_groups.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTagGroupsJsonKey() {
  return ['tag_groups.json', '/tag_groups.json', 'POST'] as const
}

export function usePostTagGroupsJson<
  TError = Exclude<Awaited<ReturnType<(typeof client)['tag_groups.json']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['tag_groups.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['tag_groups.json']['post']>[0]
      options?: Parameters<(typeof client)['tag_groups.json']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTagGroupsJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['tag_groups.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['tag_groups.json']['post']>[0]
        options?: Parameters<(typeof client)['tag_groups.json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['tag_groups.json']['post']>[0]
            options?: Parameters<(typeof client)['tag_groups.json']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['tag_groups.json'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTagsJsonKey() {
  return ['tags.json', '/tags.json'] as const
}

export function useGetTagsJson<
  TError = Exclude<Awaited<ReturnType<(typeof client)['tags.json']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['tags.json']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['tags.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetTagsJsonKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<(typeof client)['tags.json']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['tags.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTagsJson<
  TError = Exclude<Awaited<ReturnType<(typeof client)['tags.json']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['tags.json']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['tags.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetTagsJsonKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<(typeof client)['tags.json']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['tags.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTIdPostsJsonKey(params: Parameters<typeof client.t>[0]) {
  return ['t', '/t/{id}/posts.json', params] as const
}

export function useGetTIdPostsJson<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.t>['posts.json']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.t>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.t>['posts.json']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.t>['posts.json']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetTIdPostsJsonKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.t>['posts.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.t(params)['posts.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTIdPostsJson<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.t>['posts.json']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.t>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.t>['posts.json']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.t>['posts.json']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetTIdPostsJsonKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.t>['posts.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.t(params)['posts.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTIdInviteJsonKey() {
  return ['t', '/t/{id}/invite.json', 'POST'] as const
}

export function usePostTIdInviteJson<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.t>['invite.json']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.t>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.t>['invite.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.t>['invite.json']['post']>[0]
        options: Parameters<ReturnType<typeof client.t>['invite.json']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTIdInviteJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.t>['invite.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.t>['invite.json']['post']>[0]
        options: Parameters<ReturnType<typeof client.t>['invite.json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.t>['invite.json']['post']>[0]
            options: Parameters<ReturnType<typeof client.t>['invite.json']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.t(params)['invite.json'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTIdInviteGroupJsonKey() {
  return ['t', '/t/{id}/invite-group.json', 'POST'] as const
}

export function usePostTIdInviteGroupJson<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.t>['invite-group.json']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.t>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.t>['invite-group.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.t>['invite-group.json']['post']>[0]
        options: Parameters<ReturnType<typeof client.t>['invite-group.json']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTIdInviteGroupJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.t>['invite-group.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.t>['invite-group.json']['post']>[0]
        options: Parameters<ReturnType<typeof client.t>['invite-group.json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.t>['invite-group.json']['post']>[0]
            options: Parameters<ReturnType<typeof client.t>['invite-group.json']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .t(params)
          ['invite-group.json'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutTIdBookmarkJsonKey() {
  return ['t', '/t/{id}/bookmark.json', 'PUT'] as const
}

export function usePutTIdBookmarkJson<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.t>['bookmark.json']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.t>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.t>['bookmark.json']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.t>['bookmark.json']['put']>[0]
        options: Parameters<ReturnType<typeof client.t>['bookmark.json']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutTIdBookmarkJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.t>['bookmark.json']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.t>['bookmark.json']['put']>[0]
        options: Parameters<ReturnType<typeof client.t>['bookmark.json']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.t>['bookmark.json']['put']>[0]
            options: Parameters<ReturnType<typeof client.t>['bookmark.json']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.t(params)['bookmark.json'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutTIdStatusJsonKey() {
  return ['t', '/t/{id}/status.json', 'PUT'] as const
}

export function usePutTIdStatusJson<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.t>['status.json']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.t>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.t>['status.json']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.t>['status.json']['put']>[0]
        options: Parameters<ReturnType<typeof client.t>['status.json']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutTIdStatusJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.t>['status.json']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.t>['status.json']['put']>[0]
        options: Parameters<ReturnType<typeof client.t>['status.json']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.t>['status.json']['put']>[0]
            options: Parameters<ReturnType<typeof client.t>['status.json']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.t(params)['status.json'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetLatestJsonKey(options: Parameters<(typeof client)['latest.json']['get']>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['latest.json', '/latest.json', keyArgs] as const
}

export function useGetLatestJson<
  TError = Exclude<Awaited<ReturnType<(typeof client)['latest.json']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['latest.json']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['latest.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLatestJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<(typeof client)['latest.json']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['latest.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLatestJson<
  TError = Exclude<Awaited<ReturnType<(typeof client)['latest.json']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['latest.json']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['latest.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLatestJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<(typeof client)['latest.json']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['latest.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTopJsonKey(options: Parameters<(typeof client)['top.json']['get']>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['top.json', '/top.json', keyArgs] as const
}

export function useGetTopJson<
  TError = Exclude<Awaited<ReturnType<(typeof client)['top.json']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['top.json']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['top.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTopJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<(typeof client)['top.json']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['top.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTopJson<
  TError = Exclude<Awaited<ReturnType<(typeof client)['top.json']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['top.json']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['top.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTopJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<(typeof client)['top.json']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['top.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTIdNotificationsJsonKey() {
  return ['t', '/t/{id}/notifications.json', 'POST'] as const
}

export function usePostTIdNotificationsJson<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.t>['notifications.json']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.t>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.t>['notifications.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.t>['notifications.json']['post']>[0]
        options: Parameters<ReturnType<typeof client.t>['notifications.json']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTIdNotificationsJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.t>['notifications.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.t>['notifications.json']['post']>[0]
        options: Parameters<ReturnType<typeof client.t>['notifications.json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.t>['notifications.json']['post']>[0]
            options: Parameters<ReturnType<typeof client.t>['notifications.json']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .t(params)
          ['notifications.json'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutTIdChangeTimestampJsonKey() {
  return ['t', '/t/{id}/change-timestamp.json', 'PUT'] as const
}

export function usePutTIdChangeTimestampJson<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.t>['change-timestamp.json']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.t>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.t>['change-timestamp.json']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.t>['change-timestamp.json']['put']>[0]
        options: Parameters<ReturnType<typeof client.t>['change-timestamp.json']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutTIdChangeTimestampJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.t>['change-timestamp.json']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.t>['change-timestamp.json']['put']>[0]
        options: Parameters<ReturnType<typeof client.t>['change-timestamp.json']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.t>['change-timestamp.json']['put']>[0]
            options: Parameters<ReturnType<typeof client.t>['change-timestamp.json']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .t(params)
          ['change-timestamp.json'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTIdTimerJsonKey() {
  return ['t', '/t/{id}/timer.json', 'POST'] as const
}

export function usePostTIdTimerJson<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.t>['timer.json']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.t>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.t>['timer.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.t>['timer.json']['post']>[0]
        options: Parameters<ReturnType<typeof client.t>['timer.json']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTIdTimerJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.t>['timer.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.t>['timer.json']['post']>[0]
        options: Parameters<ReturnType<typeof client.t>['timer.json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.t>['timer.json']['post']>[0]
            options: Parameters<ReturnType<typeof client.t>['timer.json']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.t(params)['timer.json'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUploadsJsonKey() {
  return ['uploads.json', '/uploads.json', 'POST'] as const
}

export function usePostUploadsJson<
  TError = Exclude<Awaited<ReturnType<(typeof client)['uploads.json']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['uploads.json']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['uploads.json']['post']>[0]
      options?: Parameters<(typeof client)['uploads.json']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUploadsJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['uploads.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['uploads.json']['post']>[0]
        options?: Parameters<(typeof client)['uploads.json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['uploads.json']['post']>[0]
            options?: Parameters<(typeof client)['uploads.json']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['uploads.json'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUploadsGeneratePresignedPutJsonKey() {
  return ['uploads', '/uploads/generate-presigned-put.json', 'POST'] as const
}

export function usePostUploadsGeneratePresignedPutJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.uploads)['generate-presigned-put.json']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.uploads)['generate-presigned-put.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.uploads)['generate-presigned-put.json']['post']>[0]
      options?: Parameters<(typeof client.uploads)['generate-presigned-put.json']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUploadsGeneratePresignedPutJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.uploads)['generate-presigned-put.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.uploads)['generate-presigned-put.json']['post']>[0]
        options?: Parameters<(typeof client.uploads)['generate-presigned-put.json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.uploads)['generate-presigned-put.json']['post']>[0]
            options?: Parameters<(typeof client.uploads)['generate-presigned-put.json']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.uploads['generate-presigned-put.json'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUploadsCompleteExternalUploadJsonKey() {
  return ['uploads', '/uploads/complete-external-upload.json', 'POST'] as const
}

export function usePostUploadsCompleteExternalUploadJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.uploads)['complete-external-upload.json']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.uploads)['complete-external-upload.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.uploads)['complete-external-upload.json']['post']>[0]
      options?: Parameters<(typeof client.uploads)['complete-external-upload.json']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUploadsCompleteExternalUploadJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.uploads)['complete-external-upload.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.uploads)['complete-external-upload.json']['post']>[0]
        options?: Parameters<(typeof client.uploads)['complete-external-upload.json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.uploads)['complete-external-upload.json']['post']>[0]
            options?: Parameters<
              (typeof client.uploads)['complete-external-upload.json']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.uploads['complete-external-upload.json'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUploadsCreateMultipartJsonKey() {
  return ['uploads', '/uploads/create-multipart.json', 'POST'] as const
}

export function usePostUploadsCreateMultipartJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.uploads)['create-multipart.json']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.uploads)['create-multipart.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.uploads)['create-multipart.json']['post']>[0]
      options?: Parameters<(typeof client.uploads)['create-multipart.json']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUploadsCreateMultipartJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.uploads)['create-multipart.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.uploads)['create-multipart.json']['post']>[0]
        options?: Parameters<(typeof client.uploads)['create-multipart.json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.uploads)['create-multipart.json']['post']>[0]
            options?: Parameters<(typeof client.uploads)['create-multipart.json']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.uploads['create-multipart.json'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUploadsBatchPresignMultipartPartsJsonKey() {
  return ['uploads', '/uploads/batch-presign-multipart-parts.json', 'POST'] as const
}

export function usePostUploadsBatchPresignMultipartPartsJson<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.uploads)['batch-presign-multipart-parts.json']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.uploads)['batch-presign-multipart-parts.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.uploads)['batch-presign-multipart-parts.json']['post']>[0]
      options?: Parameters<(typeof client.uploads)['batch-presign-multipart-parts.json']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUploadsBatchPresignMultipartPartsJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.uploads)['batch-presign-multipart-parts.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.uploads)['batch-presign-multipart-parts.json']['post']>[0]
        options?: Parameters<
          (typeof client.uploads)['batch-presign-multipart-parts.json']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client.uploads)['batch-presign-multipart-parts.json']['post']
            >[0]
            options?: Parameters<
              (typeof client.uploads)['batch-presign-multipart-parts.json']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.uploads['batch-presign-multipart-parts.json'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUploadsAbortMultipartJsonKey() {
  return ['uploads', '/uploads/abort-multipart.json', 'POST'] as const
}

export function usePostUploadsAbortMultipartJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.uploads)['abort-multipart.json']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.uploads)['abort-multipart.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.uploads)['abort-multipart.json']['post']>[0]
      options?: Parameters<(typeof client.uploads)['abort-multipart.json']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUploadsAbortMultipartJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.uploads)['abort-multipart.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.uploads)['abort-multipart.json']['post']>[0]
        options?: Parameters<(typeof client.uploads)['abort-multipart.json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.uploads)['abort-multipart.json']['post']>[0]
            options?: Parameters<(typeof client.uploads)['abort-multipart.json']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.uploads['abort-multipart.json'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUploadsCompleteMultipartJsonKey() {
  return ['uploads', '/uploads/complete-multipart.json', 'POST'] as const
}

export function usePostUploadsCompleteMultipartJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.uploads)['complete-multipart.json']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.uploads)['complete-multipart.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.uploads)['complete-multipart.json']['post']>[0]
      options?: Parameters<(typeof client.uploads)['complete-multipart.json']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUploadsCompleteMultipartJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.uploads)['complete-multipart.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.uploads)['complete-multipart.json']['post']>[0]
        options?: Parameters<(typeof client.uploads)['complete-multipart.json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.uploads)['complete-multipart.json']['post']>[0]
            options?: Parameters<(typeof client.uploads)['complete-multipart.json']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.uploads['complete-multipart.json'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUserBadgesJsonKey() {
  return ['user_badges.json', '/user_badges.json', 'POST'] as const
}

export function usePostUserBadgesJson<
  TError = Exclude<Awaited<ReturnType<(typeof client)['user_badges.json']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['user_badges.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['user_badges.json']['post']>[0]
      options?: Parameters<(typeof client)['user_badges.json']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUserBadgesJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['user_badges.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['user_badges.json']['post']>[0]
        options?: Parameters<(typeof client)['user_badges.json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['user_badges.json']['post']>[0]
            options?: Parameters<(typeof client)['user_badges.json']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['user_badges.json'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUsersJsonKey() {
  return ['users.json', '/users.json', 'POST'] as const
}

export function usePostUsersJson<
  TError = Exclude<Awaited<ReturnType<(typeof client)['users.json']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['users.json']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['users.json']['post']>[0]
      options: Parameters<(typeof client)['users.json']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<(typeof client)['users.json']['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['users.json']['post']>[0]
        options: Parameters<(typeof client)['users.json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['users.json']['post']>[0]
            options: Parameters<(typeof client)['users.json']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['users.json'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutUUsernamePreferencesAvatarPickJsonKey() {
  return ['u', '/u/{username}/preferences/avatar/pick.json', 'PUT'] as const
}

export function usePutUUsernamePreferencesAvatarPickJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.u>['preferences']['avatar']['pick.json']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.u>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.u>['preferences']['avatar']['pick.json']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.u>['preferences']['avatar']['pick.json']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.u>['preferences']['avatar']['pick.json']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutUUsernamePreferencesAvatarPickJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.u>['preferences']['avatar']['pick.json']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.u>['preferences']['avatar']['pick.json']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.u>['preferences']['avatar']['pick.json']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.u>['preferences']['avatar']['pick.json']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.u>['preferences']['avatar']['pick.json']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .u(params)
          .preferences.avatar['pick.json'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutUUsernamePreferencesEmailJsonKey() {
  return ['u', '/u/{username}/preferences/email.json', 'PUT'] as const
}

export function usePutUUsernamePreferencesEmailJson<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.u>['preferences']['email.json']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.u>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.u>['preferences']['email.json']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.u>['preferences']['email.json']['put']>[0]
        options?: Parameters<ReturnType<typeof client.u>['preferences']['email.json']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutUUsernamePreferencesEmailJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.u>['preferences']['email.json']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.u>['preferences']['email.json']['put']>[0]
        options?: Parameters<ReturnType<typeof client.u>['preferences']['email.json']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.u>['preferences']['email.json']['put']>[0]
            options?: Parameters<ReturnType<typeof client.u>['preferences']['email.json']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .u(params)
          .preferences['email.json'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutUUsernamePreferencesUsernameJsonKey() {
  return ['u', '/u/{username}/preferences/username.json', 'PUT'] as const
}

export function usePutUUsernamePreferencesUsernameJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.u>['preferences']['username.json']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.u>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.u>['preferences']['username.json']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.u>['preferences']['username.json']['put']>[0]
        options?: Parameters<ReturnType<typeof client.u>['preferences']['username.json']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutUUsernamePreferencesUsernameJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.u>['preferences']['username.json']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.u>['preferences']['username.json']['put']>[0]
        options?: Parameters<ReturnType<typeof client.u>['preferences']['username.json']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.u>['preferences']['username.json']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.u>['preferences']['username.json']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .u(params)
          .preferences['username.json'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDirectoryItemsJsonKey(
  options: Parameters<(typeof client)['directory_items.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['directory_items.json', '/directory_items.json', keyArgs] as const
}

export function useGetDirectoryItemsJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['directory_items.json']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['directory_items.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['directory_items.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDirectoryItemsJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['directory_items.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['directory_items.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDirectoryItemsJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['directory_items.json']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['directory_items.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['directory_items.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDirectoryItemsJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['directory_items.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['directory_items.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAdminUsersIdActivateJsonKey() {
  return ['admin', '/admin/users/{id}/activate.json', 'PUT'] as const
}

export function usePutAdminUsersIdActivateJson<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.users>['activate.json']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.users>['activate.json']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.admin.users>['activate.json']['put']>[0]
        options?: Parameters<ReturnType<typeof client.admin.users>['activate.json']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAdminUsersIdActivateJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.users>['activate.json']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.admin.users>['activate.json']['put']>[0]
        options?: Parameters<ReturnType<typeof client.admin.users>['activate.json']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.admin.users>['activate.json']['put']>[0]
            options?: Parameters<ReturnType<typeof client.admin.users>['activate.json']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin
          .users(params)
          ['activate.json'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutAdminUsersIdDeactivateJsonKey() {
  return ['admin', '/admin/users/{id}/deactivate.json', 'PUT'] as const
}

export function usePutAdminUsersIdDeactivateJson<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.users>['deactivate.json']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.users>['deactivate.json']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.admin.users>['deactivate.json']['put']>[0]
        options?: Parameters<ReturnType<typeof client.admin.users>['deactivate.json']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAdminUsersIdDeactivateJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.users>['deactivate.json']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.admin.users>['deactivate.json']['put']>[0]
        options?: Parameters<ReturnType<typeof client.admin.users>['deactivate.json']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.admin.users>['deactivate.json']['put']>[0]
            options?: Parameters<ReturnType<typeof client.admin.users>['deactivate.json']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin
          .users(params)
          ['deactivate.json'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutAdminUsersIdSuspendJsonKey() {
  return ['admin', '/admin/users/{id}/suspend.json', 'PUT'] as const
}

export function usePutAdminUsersIdSuspendJson<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.users>['suspend.json']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.users>['suspend.json']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.admin.users>['suspend.json']['put']>[0]
        options?: Parameters<ReturnType<typeof client.admin.users>['suspend.json']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAdminUsersIdSuspendJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.users>['suspend.json']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.admin.users>['suspend.json']['put']>[0]
        options?: Parameters<ReturnType<typeof client.admin.users>['suspend.json']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.admin.users>['suspend.json']['put']>[0]
            options?: Parameters<ReturnType<typeof client.admin.users>['suspend.json']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin
          .users(params)
          ['suspend.json'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutAdminUsersIdSilenceJsonKey() {
  return ['admin', '/admin/users/{id}/silence.json', 'PUT'] as const
}

export function usePutAdminUsersIdSilenceJson<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.users>['silence.json']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.users>['silence.json']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.admin.users>['silence.json']['put']>[0]
        options?: Parameters<ReturnType<typeof client.admin.users>['silence.json']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAdminUsersIdSilenceJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.users>['silence.json']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.admin.users>['silence.json']['put']>[0]
        options?: Parameters<ReturnType<typeof client.admin.users>['silence.json']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.admin.users>['silence.json']['put']>[0]
            options?: Parameters<ReturnType<typeof client.admin.users>['silence.json']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin
          .users(params)
          ['silence.json'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutAdminUsersIdAnonymizeJsonKey() {
  return ['admin', '/admin/users/{id}/anonymize.json', 'PUT'] as const
}

export function usePutAdminUsersIdAnonymizeJson<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.users>['anonymize.json']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.users>['anonymize.json']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.admin.users>['anonymize.json']['put']>[0]
        options?: Parameters<ReturnType<typeof client.admin.users>['anonymize.json']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAdminUsersIdAnonymizeJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.users>['anonymize.json']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.admin.users>['anonymize.json']['put']>[0]
        options?: Parameters<ReturnType<typeof client.admin.users>['anonymize.json']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.admin.users>['anonymize.json']['put']>[0]
            options?: Parameters<ReturnType<typeof client.admin.users>['anonymize.json']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin
          .users(params)
          ['anonymize.json'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminUsersIdMergeJsonKey() {
  return ['admin', '/admin/users/{id}/merge.json', 'POST'] as const
}

export function usePostAdminUsersIdMergeJson<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.users>['merge.json']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.users>['merge.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.admin.users>['merge.json']['post']>[0]
        options: Parameters<ReturnType<typeof client.admin.users>['merge.json']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminUsersIdMergeJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.users>['merge.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.admin.users>['merge.json']['post']>[0]
        options: Parameters<ReturnType<typeof client.admin.users>['merge.json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.admin.users>['merge.json']['post']>[0]
            options: Parameters<ReturnType<typeof client.admin.users>['merge.json']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin
          .users(params)
          ['merge.json'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminUsersIdLogOutJsonKey() {
  return ['admin', '/admin/users/{id}/log_out.json', 'POST'] as const
}

export function usePostAdminUsersIdLogOutJson<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.admin.users>['log_out.json']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.admin.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.users>['log_out.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.admin.users>['log_out.json']['post']>[0]
        options?: Parameters<ReturnType<typeof client.admin.users>['log_out.json']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminUsersIdLogOutJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.admin.users>['log_out.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.admin.users>['log_out.json']['post']>[0]
        options?: Parameters<ReturnType<typeof client.admin.users>['log_out.json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.admin.users>['log_out.json']['post']>[0]
            options?: Parameters<ReturnType<typeof client.admin.users>['log_out.json']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.admin
          .users(params)
          ['log_out.json'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUserAvatarUsernameRefreshGravatarJsonKey() {
  return ['user_avatar', '/user_avatar/{username}/refresh_gravatar.json', 'POST'] as const
}

export function usePostUserAvatarUsernameRefreshGravatarJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.user_avatar>['refresh_gravatar.json']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.user_avatar>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user_avatar>['refresh_gravatar.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.user_avatar>['refresh_gravatar.json']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.user_avatar>['refresh_gravatar.json']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUserAvatarUsernameRefreshGravatarJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user_avatar>['refresh_gravatar.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.user_avatar>['refresh_gravatar.json']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.user_avatar>['refresh_gravatar.json']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<typeof client.user_avatar>['refresh_gravatar.json']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.user_avatar>['refresh_gravatar.json']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .user_avatar(params)
          ['refresh_gravatar.json'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdminUsersJsonKey(
  options?: Parameters<(typeof client.admin)['users.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin/users.json', keyArgs] as const
}

export function useGetAdminUsersJson<
  TError = Exclude<Awaited<ReturnType<(typeof client.admin)['users.json']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.admin)['users.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.admin)['users.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminUsersJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.admin)['users.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin['users.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminUsersJson<
  TError = Exclude<Awaited<ReturnType<(typeof client.admin)['users.json']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.admin)['users.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.admin)['users.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminUsersJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.admin)['users.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.admin['users.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUserActionsJsonKey(
  options: Parameters<(typeof client)['user_actions.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['user_actions.json', '/user_actions.json', keyArgs] as const
}

export function useGetUserActionsJson<
  TError = Exclude<Awaited<ReturnType<(typeof client)['user_actions.json']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['user_actions.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['user_actions.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserActionsJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['user_actions.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['user_actions.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserActionsJson<
  TError = Exclude<Awaited<ReturnType<(typeof client)['user_actions.json']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['user_actions.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['user_actions.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserActionsJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['user_actions.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['user_actions.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSessionForgotPasswordJsonKey() {
  return ['session', '/session/forgot_password.json', 'POST'] as const
}

export function usePostSessionForgotPasswordJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.session)['forgot_password.json']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.session)['forgot_password.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.session)['forgot_password.json']['post']>[0]
      options?: Parameters<(typeof client.session)['forgot_password.json']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSessionForgotPasswordJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.session)['forgot_password.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.session)['forgot_password.json']['post']>[0]
        options?: Parameters<(typeof client.session)['forgot_password.json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.session)['forgot_password.json']['post']>[0]
            options?: Parameters<(typeof client.session)['forgot_password.json']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.session['forgot_password.json'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUUsernameEmailsJsonKey(params: Parameters<typeof client.u>[0]) {
  return ['u', '/u/{username}/emails.json', params] as const
}

export function useGetUUsernameEmailsJson<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.u>['emails.json']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.u>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.u>['emails.json']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.u>['emails.json']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUUsernameEmailsJsonKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.u>['emails.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.u(params)['emails.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUUsernameEmailsJson<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.u>['emails.json']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.u>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.u>['emails.json']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.u>['emails.json']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUUsernameEmailsJsonKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.u>['emails.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.u(params)['emails.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
