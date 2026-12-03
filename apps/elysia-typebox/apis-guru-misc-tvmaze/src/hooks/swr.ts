import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getAuthKey() {
  return ['auth'] as const
}

export function getScrobbleKey() {
  return ['scrobble'] as const
}

export function getUserKey() {
  return ['user'] as const
}

export function getPostAuthPollKey() {
  return ['auth', '/auth/poll', 'POST'] as const
}

export function usePostAuthPoll<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.poll.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.auth.poll.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.auth.poll.post>[0]
      options?: Parameters<typeof client.auth.poll.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAuthPollKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.auth.poll.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.auth.poll.post>[0]
        options?: Parameters<typeof client.auth.poll.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.auth.poll.post>[0]
            options?: Parameters<typeof client.auth.poll.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.auth.poll.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAuthStartKey() {
  return ['auth', '/auth/start', 'POST'] as const
}

export function usePostAuthStart<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.start.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.auth.start.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.auth.start.post>[0]
      options?: Parameters<typeof client.auth.start.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAuthStartKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.auth.start.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.auth.start.post>[0]
        options?: Parameters<typeof client.auth.start.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.auth.start.post>[0]
            options?: Parameters<typeof client.auth.start.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.auth.start.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAuthValidateKey() {
  return ['auth', '/auth/validate'] as const
}

export function useGetAuthValidate<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.validate.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.auth.validate.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.auth.validate.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAuthValidateKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.auth.validate.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.auth.validate.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAuthValidate<
  TError = Exclude<Awaited<ReturnType<typeof client.auth.validate.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.auth.validate.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.auth.validate.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAuthValidateKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.auth.validate.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.auth.validate.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostScrobbleEpisodesKey() {
  return ['scrobble', '/scrobble/episodes', 'POST'] as const
}

export function usePostScrobbleEpisodes<
  TError = Exclude<Awaited<ReturnType<typeof client.scrobble.episodes.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.scrobble.episodes.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.scrobble.episodes.post>[0]
      options?: Parameters<typeof client.scrobble.episodes.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostScrobbleEpisodesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.scrobble.episodes.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.scrobble.episodes.post>[0]
        options?: Parameters<typeof client.scrobble.episodes.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.scrobble.episodes.post>[0]
            options?: Parameters<typeof client.scrobble.episodes.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.scrobble.episodes.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutScrobbleEpisodesEpisodeIdKey() {
  return ['scrobble', '/scrobble/episodes/{episode_id}', 'PUT'] as const
}

export function usePutScrobbleEpisodesEpisodeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scrobble.episodes>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.scrobble.episodes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.scrobble.episodes>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.scrobble.episodes>['put']>[0]
        options?: Parameters<ReturnType<typeof client.scrobble.episodes>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutScrobbleEpisodesEpisodeIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.scrobble.episodes>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.scrobble.episodes>['put']>[0]
        options?: Parameters<ReturnType<typeof client.scrobble.episodes>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.scrobble.episodes>['put']>[0]
            options?: Parameters<ReturnType<typeof client.scrobble.episodes>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.scrobble.episodes(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostScrobbleShowsKey() {
  return ['scrobble', '/scrobble/shows', 'POST'] as const
}

export function usePostScrobbleShows<
  TError = Exclude<Awaited<ReturnType<typeof client.scrobble.shows.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.scrobble.shows.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.scrobble.shows.post>[0]
      options?: Parameters<typeof client.scrobble.shows.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostScrobbleShowsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.scrobble.shows.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.scrobble.shows.post>[0]
        options?: Parameters<typeof client.scrobble.shows.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.scrobble.shows.post>[0]
            options?: Parameters<typeof client.scrobble.shows.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.scrobble.shows.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetScrobbleShowsShowIdKey(params: Parameters<typeof client.scrobble.shows>[0]) {
  return ['scrobble', '/scrobble/shows/{show_id}', params] as const
}

export function useGetScrobbleShowsShowId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scrobble.shows>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.scrobble.shows>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.scrobble.shows>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.scrobble.shows>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetScrobbleShowsShowIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.scrobble.shows>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.scrobble.shows(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetScrobbleShowsShowId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scrobble.shows>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.scrobble.shows>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.scrobble.shows>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.scrobble.shows>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetScrobbleShowsShowIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.scrobble.shows>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.scrobble.shows(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUserEpisodesKey(options?: Parameters<typeof client.user.episodes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['user', '/user/episodes', keyArgs] as const
}

export function useGetUserEpisodes<
  TError = Exclude<Awaited<ReturnType<typeof client.user.episodes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.user.episodes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.user.episodes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserEpisodesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.user.episodes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user.episodes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserEpisodes<
  TError = Exclude<Awaited<ReturnType<typeof client.user.episodes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.user.episodes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.user.episodes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserEpisodesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.user.episodes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user.episodes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUserEpisodesEpisodeIdKey(params: Parameters<typeof client.user.episodes>[0]) {
  return ['user', '/user/episodes/{episode_id}', params] as const
}

export function useGetUserEpisodesEpisodeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.episodes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user.episodes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user.episodes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.user.episodes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserEpisodesEpisodeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user.episodes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user.episodes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserEpisodesEpisodeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.episodes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user.episodes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user.episodes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.user.episodes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserEpisodesEpisodeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user.episodes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user.episodes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutUserEpisodesEpisodeIdKey() {
  return ['user', '/user/episodes/{episode_id}', 'PUT'] as const
}

export function usePutUserEpisodesEpisodeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.episodes>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user.episodes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user.episodes>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.user.episodes>['put']>[0]
        options?: Parameters<ReturnType<typeof client.user.episodes>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutUserEpisodesEpisodeIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user.episodes>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.user.episodes>['put']>[0]
        options?: Parameters<ReturnType<typeof client.user.episodes>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.user.episodes>['put']>[0]
            options?: Parameters<ReturnType<typeof client.user.episodes>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.user.episodes(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteUserEpisodesEpisodeIdKey() {
  return ['user', '/user/episodes/{episode_id}', 'DELETE'] as const
}

export function useDeleteUserEpisodesEpisodeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.episodes>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user.episodes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user.episodes>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.user.episodes>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.user.episodes>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteUserEpisodesEpisodeIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user.episodes>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.user.episodes>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.user.episodes>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.user.episodes>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.user.episodes>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.user.episodes(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUserFollowsNetworksKey(
  options?: Parameters<typeof client.user.follows.networks.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['user', '/user/follows/networks', keyArgs] as const
}

export function useGetUserFollowsNetworks<
  TError = Exclude<Awaited<ReturnType<typeof client.user.follows.networks.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.user.follows.networks.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.user.follows.networks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserFollowsNetworksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.user.follows.networks.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user.follows.networks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserFollowsNetworks<
  TError = Exclude<Awaited<ReturnType<typeof client.user.follows.networks.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.user.follows.networks.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.user.follows.networks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserFollowsNetworksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.user.follows.networks.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user.follows.networks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUserFollowsNetworksNetworkIdKey(
  params: Parameters<typeof client.user.follows.networks>[0],
) {
  return ['user', '/user/follows/networks/{network_id}', params] as const
}

export function useGetUserFollowsNetworksNetworkId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.follows.networks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user.follows.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user.follows.networks>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.user.follows.networks>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserFollowsNetworksNetworkIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user.follows.networks>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user.follows.networks(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserFollowsNetworksNetworkId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.follows.networks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user.follows.networks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user.follows.networks>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.user.follows.networks>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserFollowsNetworksNetworkIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user.follows.networks>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user.follows.networks(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutUserFollowsNetworksNetworkIdKey() {
  return ['user', '/user/follows/networks/{network_id}', 'PUT'] as const
}

export function usePutUserFollowsNetworksNetworkId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.follows.networks>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user.follows.networks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user.follows.networks>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.user.follows.networks>['put']>[0]
        options?: Parameters<ReturnType<typeof client.user.follows.networks>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutUserFollowsNetworksNetworkIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user.follows.networks>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.user.follows.networks>['put']>[0]
        options?: Parameters<ReturnType<typeof client.user.follows.networks>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.user.follows.networks>['put']>[0]
            options?: Parameters<ReturnType<typeof client.user.follows.networks>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.user.follows
          .networks(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteUserFollowsNetworksNetworkIdKey() {
  return ['user', '/user/follows/networks/{network_id}', 'DELETE'] as const
}

export function useDeleteUserFollowsNetworksNetworkId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.follows.networks>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user.follows.networks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user.follows.networks>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.user.follows.networks>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.user.follows.networks>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteUserFollowsNetworksNetworkIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user.follows.networks>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.user.follows.networks>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.user.follows.networks>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.user.follows.networks>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.user.follows.networks>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.user.follows
          .networks(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUserFollowsPeopleKey(
  options?: Parameters<typeof client.user.follows.people.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['user', '/user/follows/people', keyArgs] as const
}

export function useGetUserFollowsPeople<
  TError = Exclude<Awaited<ReturnType<typeof client.user.follows.people.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.user.follows.people.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.user.follows.people.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserFollowsPeopleKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.user.follows.people.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user.follows.people.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserFollowsPeople<
  TError = Exclude<Awaited<ReturnType<typeof client.user.follows.people.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.user.follows.people.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.user.follows.people.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserFollowsPeopleKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.user.follows.people.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user.follows.people.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUserFollowsPeoplePersonIdKey(
  params: Parameters<typeof client.user.follows.people>[0],
) {
  return ['user', '/user/follows/people/{person_id}', params] as const
}

export function useGetUserFollowsPeoplePersonId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.follows.people>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user.follows.people>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user.follows.people>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.user.follows.people>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserFollowsPeoplePersonIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user.follows.people>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user.follows.people(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserFollowsPeoplePersonId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.follows.people>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user.follows.people>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user.follows.people>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.user.follows.people>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserFollowsPeoplePersonIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user.follows.people>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user.follows.people(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutUserFollowsPeoplePersonIdKey() {
  return ['user', '/user/follows/people/{person_id}', 'PUT'] as const
}

export function usePutUserFollowsPeoplePersonId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.follows.people>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user.follows.people>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user.follows.people>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.user.follows.people>['put']>[0]
        options?: Parameters<ReturnType<typeof client.user.follows.people>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutUserFollowsPeoplePersonIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user.follows.people>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.user.follows.people>['put']>[0]
        options?: Parameters<ReturnType<typeof client.user.follows.people>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.user.follows.people>['put']>[0]
            options?: Parameters<ReturnType<typeof client.user.follows.people>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.user.follows.people(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteUserFollowsPeoplePersonIdKey() {
  return ['user', '/user/follows/people/{person_id}', 'DELETE'] as const
}

export function useDeleteUserFollowsPeoplePersonId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.follows.people>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user.follows.people>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user.follows.people>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.user.follows.people>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.user.follows.people>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteUserFollowsPeoplePersonIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user.follows.people>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.user.follows.people>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.user.follows.people>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.user.follows.people>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.user.follows.people>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.user.follows
          .people(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUserFollowsShowsKey(
  options?: Parameters<typeof client.user.follows.shows.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['user', '/user/follows/shows', keyArgs] as const
}

export function useGetUserFollowsShows<
  TError = Exclude<Awaited<ReturnType<typeof client.user.follows.shows.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.user.follows.shows.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.user.follows.shows.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserFollowsShowsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.user.follows.shows.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user.follows.shows.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserFollowsShows<
  TError = Exclude<Awaited<ReturnType<typeof client.user.follows.shows.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.user.follows.shows.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.user.follows.shows.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserFollowsShowsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.user.follows.shows.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user.follows.shows.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUserFollowsShowsShowIdKey(
  params: Parameters<typeof client.user.follows.shows>[0],
) {
  return ['user', '/user/follows/shows/{show_id}', params] as const
}

export function useGetUserFollowsShowsShowId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.follows.shows>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user.follows.shows>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user.follows.shows>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.user.follows.shows>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserFollowsShowsShowIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user.follows.shows>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user.follows.shows(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserFollowsShowsShowId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.follows.shows>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user.follows.shows>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user.follows.shows>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.user.follows.shows>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserFollowsShowsShowIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user.follows.shows>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user.follows.shows(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutUserFollowsShowsShowIdKey() {
  return ['user', '/user/follows/shows/{show_id}', 'PUT'] as const
}

export function usePutUserFollowsShowsShowId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.follows.shows>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user.follows.shows>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user.follows.shows>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.user.follows.shows>['put']>[0]
        options?: Parameters<ReturnType<typeof client.user.follows.shows>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutUserFollowsShowsShowIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user.follows.shows>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.user.follows.shows>['put']>[0]
        options?: Parameters<ReturnType<typeof client.user.follows.shows>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.user.follows.shows>['put']>[0]
            options?: Parameters<ReturnType<typeof client.user.follows.shows>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.user.follows.shows(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteUserFollowsShowsShowIdKey() {
  return ['user', '/user/follows/shows/{show_id}', 'DELETE'] as const
}

export function useDeleteUserFollowsShowsShowId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.follows.shows>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user.follows.shows>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user.follows.shows>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.user.follows.shows>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.user.follows.shows>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteUserFollowsShowsShowIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user.follows.shows>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.user.follows.shows>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.user.follows.shows>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.user.follows.shows>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.user.follows.shows>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.user.follows
          .shows(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUserFollowsWebchannelsKey(
  options?: Parameters<typeof client.user.follows.webchannels.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['user', '/user/follows/webchannels', keyArgs] as const
}

export function useGetUserFollowsWebchannels<
  TError = Exclude<Awaited<ReturnType<typeof client.user.follows.webchannels.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.user.follows.webchannels.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.user.follows.webchannels.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserFollowsWebchannelsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.user.follows.webchannels.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user.follows.webchannels.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserFollowsWebchannels<
  TError = Exclude<Awaited<ReturnType<typeof client.user.follows.webchannels.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.user.follows.webchannels.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.user.follows.webchannels.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserFollowsWebchannelsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.user.follows.webchannels.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user.follows.webchannels.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUserFollowsWebchannelsWebchannelIdKey(
  params: Parameters<typeof client.user.follows.webchannels>[0],
) {
  return ['user', '/user/follows/webchannels/{webchannel_id}', params] as const
}

export function useGetUserFollowsWebchannelsWebchannelId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.follows.webchannels>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user.follows.webchannels>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user.follows.webchannels>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.user.follows.webchannels>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserFollowsWebchannelsWebchannelIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user.follows.webchannels>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user.follows.webchannels(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserFollowsWebchannelsWebchannelId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.follows.webchannels>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user.follows.webchannels>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user.follows.webchannels>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.user.follows.webchannels>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserFollowsWebchannelsWebchannelIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user.follows.webchannels>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user.follows.webchannels(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutUserFollowsWebchannelsWebchannelIdKey() {
  return ['user', '/user/follows/webchannels/{webchannel_id}', 'PUT'] as const
}

export function usePutUserFollowsWebchannelsWebchannelId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.follows.webchannels>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user.follows.webchannels>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user.follows.webchannels>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.user.follows.webchannels>['put']>[0]
        options?: Parameters<ReturnType<typeof client.user.follows.webchannels>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutUserFollowsWebchannelsWebchannelIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user.follows.webchannels>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.user.follows.webchannels>['put']>[0]
        options?: Parameters<ReturnType<typeof client.user.follows.webchannels>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.user.follows.webchannels>['put']>[0]
            options?: Parameters<ReturnType<typeof client.user.follows.webchannels>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.user.follows
          .webchannels(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteUserFollowsWebchannelsWebchannelIdKey() {
  return ['user', '/user/follows/webchannels/{webchannel_id}', 'DELETE'] as const
}

export function useDeleteUserFollowsWebchannelsWebchannelId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.follows.webchannels>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user.follows.webchannels>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user.follows.webchannels>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.user.follows.webchannels>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.user.follows.webchannels>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteUserFollowsWebchannelsWebchannelIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user.follows.webchannels>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.user.follows.webchannels>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.user.follows.webchannels>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.user.follows.webchannels>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.user.follows.webchannels>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.user.follows
          .webchannels(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUserTagsKey() {
  return ['user', '/user/tags'] as const
}

export function useGetUserTags<
  TError = Exclude<Awaited<ReturnType<typeof client.user.tags.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.user.tags.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.user.tags.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUserTagsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.user.tags.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user.tags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserTags<
  TError = Exclude<Awaited<ReturnType<typeof client.user.tags.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.user.tags.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.user.tags.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUserTagsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.user.tags.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user.tags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostUserTagsKey() {
  return ['user', '/user/tags', 'POST'] as const
}

export function usePostUserTags<
  TError = Exclude<Awaited<ReturnType<typeof client.user.tags.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.user.tags.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.user.tags.post>[0]
      options?: Parameters<typeof client.user.tags.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUserTagsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.user.tags.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.user.tags.post>[0]
        options?: Parameters<typeof client.user.tags.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.user.tags.post>[0]
            options?: Parameters<typeof client.user.tags.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.user.tags.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteUserTagsTagIdKey() {
  return ['user', '/user/tags/{tag_id}', 'DELETE'] as const
}

export function useDeleteUserTagsTagId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.tags>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user.tags>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user.tags>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.user.tags>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.user.tags>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteUserTagsTagIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user.tags>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.user.tags>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.user.tags>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.user.tags>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.user.tags>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.user.tags(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchUserTagsTagIdKey() {
  return ['user', '/user/tags/{tag_id}', 'PATCH'] as const
}

export function usePatchUserTagsTagId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.tags>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user.tags>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user.tags>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.user.tags>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.user.tags>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchUserTagsTagIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user.tags>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.user.tags>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.user.tags>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.user.tags>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.user.tags>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.user.tags(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUserTagsTagIdShowsKey(
  params: Parameters<typeof client.user.tags>[0],
  options?: Parameters<ReturnType<typeof client.user.tags>['shows']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['user', '/user/tags/{tag_id}/shows', params, keyArgs] as const
}

export function useGetUserTagsTagIdShows<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.tags>['shows']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user.tags>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user.tags>['shows']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.user.tags>['shows']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserTagsTagIdShowsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user.tags>['shows']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user.tags(params).shows.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserTagsTagIdShows<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.tags>['shows']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user.tags>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user.tags>['shows']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.user.tags>['shows']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserTagsTagIdShowsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user.tags>['shows']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user.tags(params).shows.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutUserTagsTagIdShowsShowIdKey() {
  return ['user', '/user/tags/{tag_id}/shows/{show_id}', 'PUT'] as const
}

export function usePutUserTagsTagIdShowsShowId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.user.tags>['shows']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user.tags>[0],
  params2: Parameters<ReturnType<typeof client.user.tags>['shows']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.user.tags>['shows']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.user.tags>['shows']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.user.tags>['shows']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutUserTagsTagIdShowsShowIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.user.tags>['shows']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.user.tags>['shows']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.user.tags>['shows']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.user.tags>['shows']>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.user.tags>['shows']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.user
          .tags(params)
          .shows(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteUserTagsTagIdShowsShowIdKey() {
  return ['user', '/user/tags/{tag_id}/shows/{show_id}', 'DELETE'] as const
}

export function useDeleteUserTagsTagIdShowsShowId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.user.tags>['shows']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.user.tags>[0],
  params2: Parameters<ReturnType<typeof client.user.tags>['shows']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.user.tags>['shows']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.user.tags>['shows']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.user.tags>['shows']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteUserTagsTagIdShowsShowIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.user.tags>['shows']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.user.tags>['shows']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.user.tags>['shows']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.user.tags>['shows']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.user.tags>['shows']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.user
          .tags(params)
          .shows(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUserVotesEpisodesKey() {
  return ['user', '/user/votes/episodes'] as const
}

export function useGetUserVotesEpisodes<
  TError = Exclude<Awaited<ReturnType<typeof client.user.votes.episodes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.user.votes.episodes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.user.votes.episodes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUserVotesEpisodesKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.user.votes.episodes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user.votes.episodes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserVotesEpisodes<
  TError = Exclude<Awaited<ReturnType<typeof client.user.votes.episodes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.user.votes.episodes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.user.votes.episodes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUserVotesEpisodesKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.user.votes.episodes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user.votes.episodes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUserVotesEpisodesEpisodeIdKey(
  params: Parameters<typeof client.user.votes.episodes>[0],
) {
  return ['user', '/user/votes/episodes/{episode_id}', params] as const
}

export function useGetUserVotesEpisodesEpisodeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.votes.episodes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user.votes.episodes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user.votes.episodes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.user.votes.episodes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserVotesEpisodesEpisodeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user.votes.episodes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user.votes.episodes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserVotesEpisodesEpisodeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.votes.episodes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user.votes.episodes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user.votes.episodes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.user.votes.episodes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserVotesEpisodesEpisodeIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user.votes.episodes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user.votes.episodes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutUserVotesEpisodesEpisodeIdKey() {
  return ['user', '/user/votes/episodes/{episode_id}', 'PUT'] as const
}

export function usePutUserVotesEpisodesEpisodeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.votes.episodes>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user.votes.episodes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user.votes.episodes>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.user.votes.episodes>['put']>[0]
        options?: Parameters<ReturnType<typeof client.user.votes.episodes>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutUserVotesEpisodesEpisodeIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user.votes.episodes>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.user.votes.episodes>['put']>[0]
        options?: Parameters<ReturnType<typeof client.user.votes.episodes>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.user.votes.episodes>['put']>[0]
            options?: Parameters<ReturnType<typeof client.user.votes.episodes>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.user.votes.episodes(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteUserVotesEpisodesEpisodeIdKey() {
  return ['user', '/user/votes/episodes/{episode_id}', 'DELETE'] as const
}

export function useDeleteUserVotesEpisodesEpisodeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.votes.episodes>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user.votes.episodes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user.votes.episodes>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.user.votes.episodes>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.user.votes.episodes>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteUserVotesEpisodesEpisodeIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user.votes.episodes>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.user.votes.episodes>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.user.votes.episodes>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.user.votes.episodes>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.user.votes.episodes>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.user.votes
          .episodes(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUserVotesShowsKey(
  options?: Parameters<typeof client.user.votes.shows.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['user', '/user/votes/shows', keyArgs] as const
}

export function useGetUserVotesShows<
  TError = Exclude<Awaited<ReturnType<typeof client.user.votes.shows.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.user.votes.shows.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.user.votes.shows.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserVotesShowsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.user.votes.shows.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user.votes.shows.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserVotesShows<
  TError = Exclude<Awaited<ReturnType<typeof client.user.votes.shows.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.user.votes.shows.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.user.votes.shows.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserVotesShowsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.user.votes.shows.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user.votes.shows.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetUserVotesShowsShowIdKey(
  params: Parameters<typeof client.user.votes.shows>[0],
) {
  return ['user', '/user/votes/shows/{show_id}', params] as const
}

export function useGetUserVotesShowsShowId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.votes.shows>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user.votes.shows>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user.votes.shows>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.user.votes.shows>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserVotesShowsShowIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user.votes.shows>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user.votes.shows(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUserVotesShowsShowId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.votes.shows>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user.votes.shows>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user.votes.shows>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.user.votes.shows>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetUserVotesShowsShowIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user.votes.shows>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.user.votes.shows(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutUserVotesShowsShowIdKey() {
  return ['user', '/user/votes/shows/{show_id}', 'PUT'] as const
}

export function usePutUserVotesShowsShowId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.votes.shows>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user.votes.shows>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user.votes.shows>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.user.votes.shows>['put']>[0]
        options?: Parameters<ReturnType<typeof client.user.votes.shows>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutUserVotesShowsShowIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user.votes.shows>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.user.votes.shows>['put']>[0]
        options?: Parameters<ReturnType<typeof client.user.votes.shows>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.user.votes.shows>['put']>[0]
            options?: Parameters<ReturnType<typeof client.user.votes.shows>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.user.votes.shows(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteUserVotesShowsShowIdKey() {
  return ['user', '/user/votes/shows/{show_id}', 'DELETE'] as const
}

export function useDeleteUserVotesShowsShowId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user.votes.shows>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.user.votes.shows>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user.votes.shows>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.user.votes.shows>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.user.votes.shows>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteUserVotesShowsShowIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.user.votes.shows>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.user.votes.shows>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.user.votes.shows>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.user.votes.shows>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.user.votes.shows>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.user.votes.shows(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
