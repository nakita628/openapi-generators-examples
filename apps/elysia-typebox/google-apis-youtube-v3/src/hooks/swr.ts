import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getYoutubeKey() {
  return ['youtube'] as const
}

export function getPostYoutubeV3AbuseReportsKey() {
  return ['youtube', '/youtube/v3/abuseReports', 'POST'] as const
}

export function usePostYoutubeV3AbuseReports<
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.abuseReports.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.abuseReports.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.youtube.v3.abuseReports.post>[0]
      options: Parameters<typeof client.youtube.v3.abuseReports.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostYoutubeV3AbuseReportsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.youtube.v3.abuseReports.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.youtube.v3.abuseReports.post>[0]
        options: Parameters<typeof client.youtube.v3.abuseReports.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.youtube.v3.abuseReports.post>[0]
            options: Parameters<typeof client.youtube.v3.abuseReports.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.youtube.v3.abuseReports.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetYoutubeV3ActivitiesKey(
  options: Parameters<typeof client.youtube.v3.activities.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['youtube', '/youtube/v3/activities', keyArgs] as const
}

export function useGetYoutubeV3Activities<
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.activities.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.youtube.v3.activities.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.youtube.v3.activities.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetYoutubeV3ActivitiesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.youtube.v3.activities.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.youtube.v3.activities.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetYoutubeV3Activities<
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.activities.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.youtube.v3.activities.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.youtube.v3.activities.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetYoutubeV3ActivitiesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.youtube.v3.activities.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.youtube.v3.activities.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetYoutubeV3CaptionsKey(
  options: Parameters<typeof client.youtube.v3.captions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['youtube', '/youtube/v3/captions', keyArgs] as const
}

export function useGetYoutubeV3Captions<
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.captions.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.youtube.v3.captions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.youtube.v3.captions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetYoutubeV3CaptionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.youtube.v3.captions.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.youtube.v3.captions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetYoutubeV3Captions<
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.captions.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.youtube.v3.captions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.youtube.v3.captions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetYoutubeV3CaptionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.youtube.v3.captions.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.youtube.v3.captions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutYoutubeV3CaptionsKey() {
  return ['youtube', '/youtube/v3/captions', 'PUT'] as const
}

export function usePutYoutubeV3Captions<
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.captions.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.youtube.v3.captions.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.youtube.v3.captions.put>[0]
      options: Parameters<typeof client.youtube.v3.captions.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutYoutubeV3CaptionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.youtube.v3.captions.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.youtube.v3.captions.put>[0]
        options: Parameters<typeof client.youtube.v3.captions.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.youtube.v3.captions.put>[0]
            options: Parameters<typeof client.youtube.v3.captions.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.youtube.v3.captions.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostYoutubeV3CaptionsKey() {
  return ['youtube', '/youtube/v3/captions', 'POST'] as const
}

export function usePostYoutubeV3Captions<
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.captions.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.youtube.v3.captions.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.youtube.v3.captions.post>[0]
      options: Parameters<typeof client.youtube.v3.captions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostYoutubeV3CaptionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.youtube.v3.captions.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.youtube.v3.captions.post>[0]
        options: Parameters<typeof client.youtube.v3.captions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.youtube.v3.captions.post>[0]
            options: Parameters<typeof client.youtube.v3.captions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.youtube.v3.captions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteYoutubeV3CaptionsKey() {
  return ['youtube', '/youtube/v3/captions', 'DELETE'] as const
}

export function useDeleteYoutubeV3Captions<
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.captions.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.youtube.v3.captions.delete>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.youtube.v3.captions.delete>[0]
      options: Parameters<typeof client.youtube.v3.captions.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteYoutubeV3CaptionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.youtube.v3.captions.delete>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.youtube.v3.captions.delete>[0]
        options: Parameters<typeof client.youtube.v3.captions.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.youtube.v3.captions.delete>[0]
            options: Parameters<typeof client.youtube.v3.captions.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.youtube.v3.captions.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetYoutubeV3CaptionsIdKey(
  params: Parameters<typeof client.youtube.v3.captions>[0],
  options?: Parameters<ReturnType<typeof client.youtube.v3.captions>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['youtube', '/youtube/v3/captions/{id}', params, keyArgs] as const
}

export function useGetYoutubeV3CaptionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.youtube.v3.captions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.youtube.v3.captions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.youtube.v3.captions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.youtube.v3.captions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetYoutubeV3CaptionsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.youtube.v3.captions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.youtube.v3.captions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetYoutubeV3CaptionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.youtube.v3.captions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.youtube.v3.captions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.youtube.v3.captions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.youtube.v3.captions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetYoutubeV3CaptionsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.youtube.v3.captions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.youtube.v3.captions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostYoutubeV3ChannelBannersInsertKey() {
  return ['youtube', '/youtube/v3/channelBanners/insert', 'POST'] as const
}

export function usePostYoutubeV3ChannelBannersInsert<
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.channelBanners.insert.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.channelBanners.insert.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.youtube.v3.channelBanners.insert.post>[0]
      options?: Parameters<typeof client.youtube.v3.channelBanners.insert.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostYoutubeV3ChannelBannersInsertKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.youtube.v3.channelBanners.insert.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.youtube.v3.channelBanners.insert.post>[0]
        options?: Parameters<typeof client.youtube.v3.channelBanners.insert.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.youtube.v3.channelBanners.insert.post>[0]
            options?: Parameters<typeof client.youtube.v3.channelBanners.insert.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.youtube.v3.channelBanners.insert.post(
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

export function getGetYoutubeV3ChannelSectionsKey(
  options: Parameters<typeof client.youtube.v3.channelSections.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['youtube', '/youtube/v3/channelSections', keyArgs] as const
}

export function useGetYoutubeV3ChannelSections<
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.channelSections.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.channelSections.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.youtube.v3.channelSections.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetYoutubeV3ChannelSectionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.youtube.v3.channelSections.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.youtube.v3.channelSections.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetYoutubeV3ChannelSections<
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.channelSections.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.channelSections.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.youtube.v3.channelSections.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetYoutubeV3ChannelSectionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.youtube.v3.channelSections.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.youtube.v3.channelSections.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutYoutubeV3ChannelSectionsKey() {
  return ['youtube', '/youtube/v3/channelSections', 'PUT'] as const
}

export function usePutYoutubeV3ChannelSections<
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.channelSections.put>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.channelSections.put>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.youtube.v3.channelSections.put>[0]
      options: Parameters<typeof client.youtube.v3.channelSections.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutYoutubeV3ChannelSectionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.youtube.v3.channelSections.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.youtube.v3.channelSections.put>[0]
        options: Parameters<typeof client.youtube.v3.channelSections.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.youtube.v3.channelSections.put>[0]
            options: Parameters<typeof client.youtube.v3.channelSections.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.youtube.v3.channelSections.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostYoutubeV3ChannelSectionsKey() {
  return ['youtube', '/youtube/v3/channelSections', 'POST'] as const
}

export function usePostYoutubeV3ChannelSections<
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.channelSections.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.channelSections.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.youtube.v3.channelSections.post>[0]
      options: Parameters<typeof client.youtube.v3.channelSections.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostYoutubeV3ChannelSectionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.youtube.v3.channelSections.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.youtube.v3.channelSections.post>[0]
        options: Parameters<typeof client.youtube.v3.channelSections.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.youtube.v3.channelSections.post>[0]
            options: Parameters<typeof client.youtube.v3.channelSections.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.youtube.v3.channelSections.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteYoutubeV3ChannelSectionsKey() {
  return ['youtube', '/youtube/v3/channelSections', 'DELETE'] as const
}

export function useDeleteYoutubeV3ChannelSections<
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.channelSections.delete>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.channelSections.delete>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.youtube.v3.channelSections.delete>[0]
      options: Parameters<typeof client.youtube.v3.channelSections.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteYoutubeV3ChannelSectionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.youtube.v3.channelSections.delete>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.youtube.v3.channelSections.delete>[0]
        options: Parameters<typeof client.youtube.v3.channelSections.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.youtube.v3.channelSections.delete>[0]
            options: Parameters<typeof client.youtube.v3.channelSections.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.youtube.v3.channelSections.delete(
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

export function getGetYoutubeV3ChannelsKey(
  options: Parameters<typeof client.youtube.v3.channels.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['youtube', '/youtube/v3/channels', keyArgs] as const
}

export function useGetYoutubeV3Channels<
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.channels.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.youtube.v3.channels.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.youtube.v3.channels.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetYoutubeV3ChannelsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.youtube.v3.channels.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.youtube.v3.channels.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetYoutubeV3Channels<
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.channels.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.youtube.v3.channels.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.youtube.v3.channels.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetYoutubeV3ChannelsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.youtube.v3.channels.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.youtube.v3.channels.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutYoutubeV3ChannelsKey() {
  return ['youtube', '/youtube/v3/channels', 'PUT'] as const
}

export function usePutYoutubeV3Channels<
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.channels.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.youtube.v3.channels.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.youtube.v3.channels.put>[0]
      options: Parameters<typeof client.youtube.v3.channels.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutYoutubeV3ChannelsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.youtube.v3.channels.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.youtube.v3.channels.put>[0]
        options: Parameters<typeof client.youtube.v3.channels.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.youtube.v3.channels.put>[0]
            options: Parameters<typeof client.youtube.v3.channels.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.youtube.v3.channels.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetYoutubeV3CommentThreadsKey(
  options: Parameters<typeof client.youtube.v3.commentThreads.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['youtube', '/youtube/v3/commentThreads', keyArgs] as const
}

export function useGetYoutubeV3CommentThreads<
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.commentThreads.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.commentThreads.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.youtube.v3.commentThreads.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetYoutubeV3CommentThreadsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.youtube.v3.commentThreads.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.youtube.v3.commentThreads.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetYoutubeV3CommentThreads<
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.commentThreads.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.commentThreads.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.youtube.v3.commentThreads.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetYoutubeV3CommentThreadsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.youtube.v3.commentThreads.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.youtube.v3.commentThreads.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutYoutubeV3CommentThreadsKey() {
  return ['youtube', '/youtube/v3/commentThreads', 'PUT'] as const
}

export function usePutYoutubeV3CommentThreads<
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.commentThreads.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.commentThreads.put>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.youtube.v3.commentThreads.put>[0]
      options?: Parameters<typeof client.youtube.v3.commentThreads.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutYoutubeV3CommentThreadsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.youtube.v3.commentThreads.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.youtube.v3.commentThreads.put>[0]
        options?: Parameters<typeof client.youtube.v3.commentThreads.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.youtube.v3.commentThreads.put>[0]
            options?: Parameters<typeof client.youtube.v3.commentThreads.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.youtube.v3.commentThreads.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostYoutubeV3CommentThreadsKey() {
  return ['youtube', '/youtube/v3/commentThreads', 'POST'] as const
}

export function usePostYoutubeV3CommentThreads<
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.commentThreads.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.commentThreads.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.youtube.v3.commentThreads.post>[0]
      options: Parameters<typeof client.youtube.v3.commentThreads.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostYoutubeV3CommentThreadsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.youtube.v3.commentThreads.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.youtube.v3.commentThreads.post>[0]
        options: Parameters<typeof client.youtube.v3.commentThreads.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.youtube.v3.commentThreads.post>[0]
            options: Parameters<typeof client.youtube.v3.commentThreads.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.youtube.v3.commentThreads.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetYoutubeV3CommentsKey(
  options: Parameters<typeof client.youtube.v3.comments.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['youtube', '/youtube/v3/comments', keyArgs] as const
}

export function useGetYoutubeV3Comments<
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.comments.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.youtube.v3.comments.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.youtube.v3.comments.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetYoutubeV3CommentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.youtube.v3.comments.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.youtube.v3.comments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetYoutubeV3Comments<
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.comments.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.youtube.v3.comments.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.youtube.v3.comments.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetYoutubeV3CommentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.youtube.v3.comments.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.youtube.v3.comments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutYoutubeV3CommentsKey() {
  return ['youtube', '/youtube/v3/comments', 'PUT'] as const
}

export function usePutYoutubeV3Comments<
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.comments.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.youtube.v3.comments.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.youtube.v3.comments.put>[0]
      options: Parameters<typeof client.youtube.v3.comments.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutYoutubeV3CommentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.youtube.v3.comments.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.youtube.v3.comments.put>[0]
        options: Parameters<typeof client.youtube.v3.comments.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.youtube.v3.comments.put>[0]
            options: Parameters<typeof client.youtube.v3.comments.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.youtube.v3.comments.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostYoutubeV3CommentsKey() {
  return ['youtube', '/youtube/v3/comments', 'POST'] as const
}

export function usePostYoutubeV3Comments<
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.comments.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.youtube.v3.comments.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.youtube.v3.comments.post>[0]
      options: Parameters<typeof client.youtube.v3.comments.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostYoutubeV3CommentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.youtube.v3.comments.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.youtube.v3.comments.post>[0]
        options: Parameters<typeof client.youtube.v3.comments.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.youtube.v3.comments.post>[0]
            options: Parameters<typeof client.youtube.v3.comments.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.youtube.v3.comments.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteYoutubeV3CommentsKey() {
  return ['youtube', '/youtube/v3/comments', 'DELETE'] as const
}

export function useDeleteYoutubeV3Comments<
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.comments.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.youtube.v3.comments.delete>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.youtube.v3.comments.delete>[0]
      options: Parameters<typeof client.youtube.v3.comments.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteYoutubeV3CommentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.youtube.v3.comments.delete>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.youtube.v3.comments.delete>[0]
        options: Parameters<typeof client.youtube.v3.comments.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.youtube.v3.comments.delete>[0]
            options: Parameters<typeof client.youtube.v3.comments.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.youtube.v3.comments.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostYoutubeV3CommentsMarkAsSpamKey() {
  return ['youtube', '/youtube/v3/comments/markAsSpam', 'POST'] as const
}

export function usePostYoutubeV3CommentsMarkAsSpam<
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.comments.markAsSpam.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.comments.markAsSpam.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.youtube.v3.comments.markAsSpam.post>[0]
      options: Parameters<typeof client.youtube.v3.comments.markAsSpam.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostYoutubeV3CommentsMarkAsSpamKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.youtube.v3.comments.markAsSpam.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.youtube.v3.comments.markAsSpam.post>[0]
        options: Parameters<typeof client.youtube.v3.comments.markAsSpam.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.youtube.v3.comments.markAsSpam.post>[0]
            options: Parameters<typeof client.youtube.v3.comments.markAsSpam.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.youtube.v3.comments.markAsSpam.post(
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

export function getPostYoutubeV3CommentsSetModerationStatusKey() {
  return ['youtube', '/youtube/v3/comments/setModerationStatus', 'POST'] as const
}

export function usePostYoutubeV3CommentsSetModerationStatus<
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.comments.setModerationStatus.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.comments.setModerationStatus.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.youtube.v3.comments.setModerationStatus.post>[0]
      options: Parameters<typeof client.youtube.v3.comments.setModerationStatus.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostYoutubeV3CommentsSetModerationStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.youtube.v3.comments.setModerationStatus.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.youtube.v3.comments.setModerationStatus.post>[0]
        options: Parameters<typeof client.youtube.v3.comments.setModerationStatus.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.youtube.v3.comments.setModerationStatus.post>[0]
            options: Parameters<typeof client.youtube.v3.comments.setModerationStatus.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.youtube.v3.comments.setModerationStatus.post(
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

export function getGetYoutubeV3I18nLanguagesKey(
  options: Parameters<typeof client.youtube.v3.i18nLanguages.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['youtube', '/youtube/v3/i18nLanguages', keyArgs] as const
}

export function useGetYoutubeV3I18nLanguages<
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.i18nLanguages.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.i18nLanguages.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.youtube.v3.i18nLanguages.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetYoutubeV3I18nLanguagesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.youtube.v3.i18nLanguages.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.youtube.v3.i18nLanguages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetYoutubeV3I18nLanguages<
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.i18nLanguages.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.i18nLanguages.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.youtube.v3.i18nLanguages.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetYoutubeV3I18nLanguagesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.youtube.v3.i18nLanguages.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.youtube.v3.i18nLanguages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetYoutubeV3I18nRegionsKey(
  options: Parameters<typeof client.youtube.v3.i18nRegions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['youtube', '/youtube/v3/i18nRegions', keyArgs] as const
}

export function useGetYoutubeV3I18nRegions<
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.i18nRegions.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.youtube.v3.i18nRegions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.youtube.v3.i18nRegions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetYoutubeV3I18nRegionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.youtube.v3.i18nRegions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.youtube.v3.i18nRegions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetYoutubeV3I18nRegions<
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.i18nRegions.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.youtube.v3.i18nRegions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.youtube.v3.i18nRegions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetYoutubeV3I18nRegionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.youtube.v3.i18nRegions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.youtube.v3.i18nRegions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetYoutubeV3LiveBroadcastsKey(
  options: Parameters<typeof client.youtube.v3.liveBroadcasts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['youtube', '/youtube/v3/liveBroadcasts', keyArgs] as const
}

export function useGetYoutubeV3LiveBroadcasts<
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.liveBroadcasts.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.liveBroadcasts.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.youtube.v3.liveBroadcasts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetYoutubeV3LiveBroadcastsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.youtube.v3.liveBroadcasts.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.youtube.v3.liveBroadcasts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetYoutubeV3LiveBroadcasts<
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.liveBroadcasts.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.liveBroadcasts.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.youtube.v3.liveBroadcasts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetYoutubeV3LiveBroadcastsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.youtube.v3.liveBroadcasts.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.youtube.v3.liveBroadcasts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutYoutubeV3LiveBroadcastsKey() {
  return ['youtube', '/youtube/v3/liveBroadcasts', 'PUT'] as const
}

export function usePutYoutubeV3LiveBroadcasts<
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.liveBroadcasts.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.liveBroadcasts.put>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.youtube.v3.liveBroadcasts.put>[0]
      options: Parameters<typeof client.youtube.v3.liveBroadcasts.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutYoutubeV3LiveBroadcastsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.youtube.v3.liveBroadcasts.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.youtube.v3.liveBroadcasts.put>[0]
        options: Parameters<typeof client.youtube.v3.liveBroadcasts.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.youtube.v3.liveBroadcasts.put>[0]
            options: Parameters<typeof client.youtube.v3.liveBroadcasts.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.youtube.v3.liveBroadcasts.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostYoutubeV3LiveBroadcastsKey() {
  return ['youtube', '/youtube/v3/liveBroadcasts', 'POST'] as const
}

export function usePostYoutubeV3LiveBroadcasts<
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.liveBroadcasts.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.liveBroadcasts.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.youtube.v3.liveBroadcasts.post>[0]
      options: Parameters<typeof client.youtube.v3.liveBroadcasts.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostYoutubeV3LiveBroadcastsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.youtube.v3.liveBroadcasts.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.youtube.v3.liveBroadcasts.post>[0]
        options: Parameters<typeof client.youtube.v3.liveBroadcasts.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.youtube.v3.liveBroadcasts.post>[0]
            options: Parameters<typeof client.youtube.v3.liveBroadcasts.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.youtube.v3.liveBroadcasts.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteYoutubeV3LiveBroadcastsKey() {
  return ['youtube', '/youtube/v3/liveBroadcasts', 'DELETE'] as const
}

export function useDeleteYoutubeV3LiveBroadcasts<
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.liveBroadcasts.delete>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.liveBroadcasts.delete>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.youtube.v3.liveBroadcasts.delete>[0]
      options: Parameters<typeof client.youtube.v3.liveBroadcasts.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteYoutubeV3LiveBroadcastsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.youtube.v3.liveBroadcasts.delete>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.youtube.v3.liveBroadcasts.delete>[0]
        options: Parameters<typeof client.youtube.v3.liveBroadcasts.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.youtube.v3.liveBroadcasts.delete>[0]
            options: Parameters<typeof client.youtube.v3.liveBroadcasts.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.youtube.v3.liveBroadcasts.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostYoutubeV3LiveBroadcastsBindKey() {
  return ['youtube', '/youtube/v3/liveBroadcasts/bind', 'POST'] as const
}

export function usePostYoutubeV3LiveBroadcastsBind<
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.liveBroadcasts.bind.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.liveBroadcasts.bind.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.youtube.v3.liveBroadcasts.bind.post>[0]
      options: Parameters<typeof client.youtube.v3.liveBroadcasts.bind.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostYoutubeV3LiveBroadcastsBindKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.youtube.v3.liveBroadcasts.bind.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.youtube.v3.liveBroadcasts.bind.post>[0]
        options: Parameters<typeof client.youtube.v3.liveBroadcasts.bind.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.youtube.v3.liveBroadcasts.bind.post>[0]
            options: Parameters<typeof client.youtube.v3.liveBroadcasts.bind.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.youtube.v3.liveBroadcasts.bind.post(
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

export function getPostYoutubeV3LiveBroadcastsCuepointKey() {
  return ['youtube', '/youtube/v3/liveBroadcasts/cuepoint', 'POST'] as const
}

export function usePostYoutubeV3LiveBroadcastsCuepoint<
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.liveBroadcasts.cuepoint.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.liveBroadcasts.cuepoint.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.youtube.v3.liveBroadcasts.cuepoint.post>[0]
      options?: Parameters<typeof client.youtube.v3.liveBroadcasts.cuepoint.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostYoutubeV3LiveBroadcastsCuepointKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.youtube.v3.liveBroadcasts.cuepoint.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.youtube.v3.liveBroadcasts.cuepoint.post>[0]
        options?: Parameters<typeof client.youtube.v3.liveBroadcasts.cuepoint.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.youtube.v3.liveBroadcasts.cuepoint.post>[0]
            options?: Parameters<typeof client.youtube.v3.liveBroadcasts.cuepoint.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.youtube.v3.liveBroadcasts.cuepoint.post(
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

export function getPostYoutubeV3LiveBroadcastsTransitionKey() {
  return ['youtube', '/youtube/v3/liveBroadcasts/transition', 'POST'] as const
}

export function usePostYoutubeV3LiveBroadcastsTransition<
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.liveBroadcasts.transition.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.liveBroadcasts.transition.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.youtube.v3.liveBroadcasts.transition.post>[0]
      options: Parameters<typeof client.youtube.v3.liveBroadcasts.transition.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostYoutubeV3LiveBroadcastsTransitionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.youtube.v3.liveBroadcasts.transition.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.youtube.v3.liveBroadcasts.transition.post>[0]
        options: Parameters<typeof client.youtube.v3.liveBroadcasts.transition.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.youtube.v3.liveBroadcasts.transition.post>[0]
            options: Parameters<typeof client.youtube.v3.liveBroadcasts.transition.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.youtube.v3.liveBroadcasts.transition.post(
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

export function getPostYoutubeV3LiveChatBansKey() {
  return ['youtube', '/youtube/v3/liveChat/bans', 'POST'] as const
}

export function usePostYoutubeV3LiveChatBans<
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.liveChat.bans.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.liveChat.bans.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.youtube.v3.liveChat.bans.post>[0]
      options: Parameters<typeof client.youtube.v3.liveChat.bans.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostYoutubeV3LiveChatBansKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.youtube.v3.liveChat.bans.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.youtube.v3.liveChat.bans.post>[0]
        options: Parameters<typeof client.youtube.v3.liveChat.bans.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.youtube.v3.liveChat.bans.post>[0]
            options: Parameters<typeof client.youtube.v3.liveChat.bans.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.youtube.v3.liveChat.bans.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteYoutubeV3LiveChatBansKey() {
  return ['youtube', '/youtube/v3/liveChat/bans', 'DELETE'] as const
}

export function useDeleteYoutubeV3LiveChatBans<
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.liveChat.bans.delete>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.liveChat.bans.delete>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.youtube.v3.liveChat.bans.delete>[0]
      options: Parameters<typeof client.youtube.v3.liveChat.bans.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteYoutubeV3LiveChatBansKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.youtube.v3.liveChat.bans.delete>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.youtube.v3.liveChat.bans.delete>[0]
        options: Parameters<typeof client.youtube.v3.liveChat.bans.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.youtube.v3.liveChat.bans.delete>[0]
            options: Parameters<typeof client.youtube.v3.liveChat.bans.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.youtube.v3.liveChat.bans.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetYoutubeV3LiveChatMessagesKey(
  options: Parameters<typeof client.youtube.v3.liveChat.messages.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['youtube', '/youtube/v3/liveChat/messages', keyArgs] as const
}

export function useGetYoutubeV3LiveChatMessages<
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.liveChat.messages.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.liveChat.messages.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.youtube.v3.liveChat.messages.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetYoutubeV3LiveChatMessagesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.youtube.v3.liveChat.messages.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.youtube.v3.liveChat.messages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetYoutubeV3LiveChatMessages<
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.liveChat.messages.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.liveChat.messages.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.youtube.v3.liveChat.messages.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetYoutubeV3LiveChatMessagesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.youtube.v3.liveChat.messages.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.youtube.v3.liveChat.messages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostYoutubeV3LiveChatMessagesKey() {
  return ['youtube', '/youtube/v3/liveChat/messages', 'POST'] as const
}

export function usePostYoutubeV3LiveChatMessages<
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.liveChat.messages.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.liveChat.messages.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.youtube.v3.liveChat.messages.post>[0]
      options: Parameters<typeof client.youtube.v3.liveChat.messages.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostYoutubeV3LiveChatMessagesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.youtube.v3.liveChat.messages.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.youtube.v3.liveChat.messages.post>[0]
        options: Parameters<typeof client.youtube.v3.liveChat.messages.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.youtube.v3.liveChat.messages.post>[0]
            options: Parameters<typeof client.youtube.v3.liveChat.messages.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.youtube.v3.liveChat.messages.post(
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

export function getDeleteYoutubeV3LiveChatMessagesKey() {
  return ['youtube', '/youtube/v3/liveChat/messages', 'DELETE'] as const
}

export function useDeleteYoutubeV3LiveChatMessages<
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.liveChat.messages.delete>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.liveChat.messages.delete>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.youtube.v3.liveChat.messages.delete>[0]
      options: Parameters<typeof client.youtube.v3.liveChat.messages.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteYoutubeV3LiveChatMessagesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.youtube.v3.liveChat.messages.delete>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.youtube.v3.liveChat.messages.delete>[0]
        options: Parameters<typeof client.youtube.v3.liveChat.messages.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.youtube.v3.liveChat.messages.delete>[0]
            options: Parameters<typeof client.youtube.v3.liveChat.messages.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.youtube.v3.liveChat.messages.delete(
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

export function getGetYoutubeV3LiveChatModeratorsKey(
  options: Parameters<typeof client.youtube.v3.liveChat.moderators.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['youtube', '/youtube/v3/liveChat/moderators', keyArgs] as const
}

export function useGetYoutubeV3LiveChatModerators<
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.liveChat.moderators.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.liveChat.moderators.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.youtube.v3.liveChat.moderators.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetYoutubeV3LiveChatModeratorsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.youtube.v3.liveChat.moderators.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.youtube.v3.liveChat.moderators.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetYoutubeV3LiveChatModerators<
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.liveChat.moderators.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.liveChat.moderators.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.youtube.v3.liveChat.moderators.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetYoutubeV3LiveChatModeratorsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.youtube.v3.liveChat.moderators.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.youtube.v3.liveChat.moderators.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostYoutubeV3LiveChatModeratorsKey() {
  return ['youtube', '/youtube/v3/liveChat/moderators', 'POST'] as const
}

export function usePostYoutubeV3LiveChatModerators<
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.liveChat.moderators.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.liveChat.moderators.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.youtube.v3.liveChat.moderators.post>[0]
      options: Parameters<typeof client.youtube.v3.liveChat.moderators.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostYoutubeV3LiveChatModeratorsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.youtube.v3.liveChat.moderators.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.youtube.v3.liveChat.moderators.post>[0]
        options: Parameters<typeof client.youtube.v3.liveChat.moderators.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.youtube.v3.liveChat.moderators.post>[0]
            options: Parameters<typeof client.youtube.v3.liveChat.moderators.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.youtube.v3.liveChat.moderators.post(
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

export function getDeleteYoutubeV3LiveChatModeratorsKey() {
  return ['youtube', '/youtube/v3/liveChat/moderators', 'DELETE'] as const
}

export function useDeleteYoutubeV3LiveChatModerators<
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.liveChat.moderators.delete>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.liveChat.moderators.delete>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.youtube.v3.liveChat.moderators.delete>[0]
      options: Parameters<typeof client.youtube.v3.liveChat.moderators.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteYoutubeV3LiveChatModeratorsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.youtube.v3.liveChat.moderators.delete>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.youtube.v3.liveChat.moderators.delete>[0]
        options: Parameters<typeof client.youtube.v3.liveChat.moderators.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.youtube.v3.liveChat.moderators.delete>[0]
            options: Parameters<typeof client.youtube.v3.liveChat.moderators.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.youtube.v3.liveChat.moderators.delete(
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

export function getGetYoutubeV3LiveStreamsKey(
  options: Parameters<typeof client.youtube.v3.liveStreams.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['youtube', '/youtube/v3/liveStreams', keyArgs] as const
}

export function useGetYoutubeV3LiveStreams<
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.liveStreams.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.youtube.v3.liveStreams.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.youtube.v3.liveStreams.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetYoutubeV3LiveStreamsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.youtube.v3.liveStreams.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.youtube.v3.liveStreams.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetYoutubeV3LiveStreams<
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.liveStreams.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.youtube.v3.liveStreams.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.youtube.v3.liveStreams.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetYoutubeV3LiveStreamsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.youtube.v3.liveStreams.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.youtube.v3.liveStreams.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutYoutubeV3LiveStreamsKey() {
  return ['youtube', '/youtube/v3/liveStreams', 'PUT'] as const
}

export function usePutYoutubeV3LiveStreams<
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.liveStreams.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.youtube.v3.liveStreams.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.youtube.v3.liveStreams.put>[0]
      options: Parameters<typeof client.youtube.v3.liveStreams.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutYoutubeV3LiveStreamsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.youtube.v3.liveStreams.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.youtube.v3.liveStreams.put>[0]
        options: Parameters<typeof client.youtube.v3.liveStreams.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.youtube.v3.liveStreams.put>[0]
            options: Parameters<typeof client.youtube.v3.liveStreams.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.youtube.v3.liveStreams.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostYoutubeV3LiveStreamsKey() {
  return ['youtube', '/youtube/v3/liveStreams', 'POST'] as const
}

export function usePostYoutubeV3LiveStreams<
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.liveStreams.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.liveStreams.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.youtube.v3.liveStreams.post>[0]
      options: Parameters<typeof client.youtube.v3.liveStreams.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostYoutubeV3LiveStreamsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.youtube.v3.liveStreams.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.youtube.v3.liveStreams.post>[0]
        options: Parameters<typeof client.youtube.v3.liveStreams.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.youtube.v3.liveStreams.post>[0]
            options: Parameters<typeof client.youtube.v3.liveStreams.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.youtube.v3.liveStreams.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteYoutubeV3LiveStreamsKey() {
  return ['youtube', '/youtube/v3/liveStreams', 'DELETE'] as const
}

export function useDeleteYoutubeV3LiveStreams<
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.liveStreams.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.liveStreams.delete>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.youtube.v3.liveStreams.delete>[0]
      options: Parameters<typeof client.youtube.v3.liveStreams.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteYoutubeV3LiveStreamsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.youtube.v3.liveStreams.delete>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.youtube.v3.liveStreams.delete>[0]
        options: Parameters<typeof client.youtube.v3.liveStreams.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.youtube.v3.liveStreams.delete>[0]
            options: Parameters<typeof client.youtube.v3.liveStreams.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.youtube.v3.liveStreams.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetYoutubeV3MembersKey(
  options: Parameters<typeof client.youtube.v3.members.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['youtube', '/youtube/v3/members', keyArgs] as const
}

export function useGetYoutubeV3Members<
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.members.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.youtube.v3.members.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.youtube.v3.members.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetYoutubeV3MembersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.youtube.v3.members.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.youtube.v3.members.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetYoutubeV3Members<
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.members.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.youtube.v3.members.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.youtube.v3.members.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetYoutubeV3MembersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.youtube.v3.members.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.youtube.v3.members.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetYoutubeV3MembershipsLevelsKey(
  options: Parameters<typeof client.youtube.v3.membershipsLevels.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['youtube', '/youtube/v3/membershipsLevels', keyArgs] as const
}

export function useGetYoutubeV3MembershipsLevels<
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.membershipsLevels.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.membershipsLevels.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.youtube.v3.membershipsLevels.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetYoutubeV3MembershipsLevelsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.youtube.v3.membershipsLevels.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.youtube.v3.membershipsLevels.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetYoutubeV3MembershipsLevels<
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.membershipsLevels.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.membershipsLevels.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.youtube.v3.membershipsLevels.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetYoutubeV3MembershipsLevelsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.youtube.v3.membershipsLevels.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.youtube.v3.membershipsLevels.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetYoutubeV3PlaylistImagesKey(
  options?: Parameters<typeof client.youtube.v3.playlistImages.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['youtube', '/youtube/v3/playlistImages', keyArgs] as const
}

export function useGetYoutubeV3PlaylistImages<
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.playlistImages.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.playlistImages.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.youtube.v3.playlistImages.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetYoutubeV3PlaylistImagesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.youtube.v3.playlistImages.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.youtube.v3.playlistImages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetYoutubeV3PlaylistImages<
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.playlistImages.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.playlistImages.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.youtube.v3.playlistImages.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetYoutubeV3PlaylistImagesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.youtube.v3.playlistImages.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.youtube.v3.playlistImages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutYoutubeV3PlaylistImagesKey() {
  return ['youtube', '/youtube/v3/playlistImages', 'PUT'] as const
}

export function usePutYoutubeV3PlaylistImages<
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.playlistImages.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.playlistImages.put>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.youtube.v3.playlistImages.put>[0]
      options?: Parameters<typeof client.youtube.v3.playlistImages.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutYoutubeV3PlaylistImagesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.youtube.v3.playlistImages.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.youtube.v3.playlistImages.put>[0]
        options?: Parameters<typeof client.youtube.v3.playlistImages.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.youtube.v3.playlistImages.put>[0]
            options?: Parameters<typeof client.youtube.v3.playlistImages.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.youtube.v3.playlistImages.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostYoutubeV3PlaylistImagesKey() {
  return ['youtube', '/youtube/v3/playlistImages', 'POST'] as const
}

export function usePostYoutubeV3PlaylistImages<
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.playlistImages.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.playlistImages.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.youtube.v3.playlistImages.post>[0]
      options?: Parameters<typeof client.youtube.v3.playlistImages.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostYoutubeV3PlaylistImagesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.youtube.v3.playlistImages.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.youtube.v3.playlistImages.post>[0]
        options?: Parameters<typeof client.youtube.v3.playlistImages.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.youtube.v3.playlistImages.post>[0]
            options?: Parameters<typeof client.youtube.v3.playlistImages.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.youtube.v3.playlistImages.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteYoutubeV3PlaylistImagesKey() {
  return ['youtube', '/youtube/v3/playlistImages', 'DELETE'] as const
}

export function useDeleteYoutubeV3PlaylistImages<
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.playlistImages.delete>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.playlistImages.delete>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.youtube.v3.playlistImages.delete>[0]
      options?: Parameters<typeof client.youtube.v3.playlistImages.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteYoutubeV3PlaylistImagesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.youtube.v3.playlistImages.delete>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.youtube.v3.playlistImages.delete>[0]
        options?: Parameters<typeof client.youtube.v3.playlistImages.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.youtube.v3.playlistImages.delete>[0]
            options?: Parameters<typeof client.youtube.v3.playlistImages.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.youtube.v3.playlistImages.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetYoutubeV3PlaylistItemsKey(
  options: Parameters<typeof client.youtube.v3.playlistItems.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['youtube', '/youtube/v3/playlistItems', keyArgs] as const
}

export function useGetYoutubeV3PlaylistItems<
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.playlistItems.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.playlistItems.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.youtube.v3.playlistItems.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetYoutubeV3PlaylistItemsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.youtube.v3.playlistItems.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.youtube.v3.playlistItems.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetYoutubeV3PlaylistItems<
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.playlistItems.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.playlistItems.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.youtube.v3.playlistItems.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetYoutubeV3PlaylistItemsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.youtube.v3.playlistItems.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.youtube.v3.playlistItems.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutYoutubeV3PlaylistItemsKey() {
  return ['youtube', '/youtube/v3/playlistItems', 'PUT'] as const
}

export function usePutYoutubeV3PlaylistItems<
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.playlistItems.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.playlistItems.put>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.youtube.v3.playlistItems.put>[0]
      options: Parameters<typeof client.youtube.v3.playlistItems.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutYoutubeV3PlaylistItemsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.youtube.v3.playlistItems.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.youtube.v3.playlistItems.put>[0]
        options: Parameters<typeof client.youtube.v3.playlistItems.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.youtube.v3.playlistItems.put>[0]
            options: Parameters<typeof client.youtube.v3.playlistItems.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.youtube.v3.playlistItems.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostYoutubeV3PlaylistItemsKey() {
  return ['youtube', '/youtube/v3/playlistItems', 'POST'] as const
}

export function usePostYoutubeV3PlaylistItems<
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.playlistItems.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.playlistItems.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.youtube.v3.playlistItems.post>[0]
      options: Parameters<typeof client.youtube.v3.playlistItems.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostYoutubeV3PlaylistItemsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.youtube.v3.playlistItems.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.youtube.v3.playlistItems.post>[0]
        options: Parameters<typeof client.youtube.v3.playlistItems.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.youtube.v3.playlistItems.post>[0]
            options: Parameters<typeof client.youtube.v3.playlistItems.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.youtube.v3.playlistItems.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteYoutubeV3PlaylistItemsKey() {
  return ['youtube', '/youtube/v3/playlistItems', 'DELETE'] as const
}

export function useDeleteYoutubeV3PlaylistItems<
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.playlistItems.delete>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.playlistItems.delete>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.youtube.v3.playlistItems.delete>[0]
      options: Parameters<typeof client.youtube.v3.playlistItems.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteYoutubeV3PlaylistItemsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.youtube.v3.playlistItems.delete>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.youtube.v3.playlistItems.delete>[0]
        options: Parameters<typeof client.youtube.v3.playlistItems.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.youtube.v3.playlistItems.delete>[0]
            options: Parameters<typeof client.youtube.v3.playlistItems.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.youtube.v3.playlistItems.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetYoutubeV3PlaylistsKey(
  options: Parameters<typeof client.youtube.v3.playlists.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['youtube', '/youtube/v3/playlists', keyArgs] as const
}

export function useGetYoutubeV3Playlists<
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.playlists.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.youtube.v3.playlists.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.youtube.v3.playlists.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetYoutubeV3PlaylistsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.youtube.v3.playlists.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.youtube.v3.playlists.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetYoutubeV3Playlists<
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.playlists.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.youtube.v3.playlists.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.youtube.v3.playlists.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetYoutubeV3PlaylistsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.youtube.v3.playlists.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.youtube.v3.playlists.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutYoutubeV3PlaylistsKey() {
  return ['youtube', '/youtube/v3/playlists', 'PUT'] as const
}

export function usePutYoutubeV3Playlists<
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.playlists.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.youtube.v3.playlists.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.youtube.v3.playlists.put>[0]
      options: Parameters<typeof client.youtube.v3.playlists.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutYoutubeV3PlaylistsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.youtube.v3.playlists.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.youtube.v3.playlists.put>[0]
        options: Parameters<typeof client.youtube.v3.playlists.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.youtube.v3.playlists.put>[0]
            options: Parameters<typeof client.youtube.v3.playlists.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.youtube.v3.playlists.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostYoutubeV3PlaylistsKey() {
  return ['youtube', '/youtube/v3/playlists', 'POST'] as const
}

export function usePostYoutubeV3Playlists<
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.playlists.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.youtube.v3.playlists.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.youtube.v3.playlists.post>[0]
      options: Parameters<typeof client.youtube.v3.playlists.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostYoutubeV3PlaylistsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.youtube.v3.playlists.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.youtube.v3.playlists.post>[0]
        options: Parameters<typeof client.youtube.v3.playlists.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.youtube.v3.playlists.post>[0]
            options: Parameters<typeof client.youtube.v3.playlists.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.youtube.v3.playlists.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteYoutubeV3PlaylistsKey() {
  return ['youtube', '/youtube/v3/playlists', 'DELETE'] as const
}

export function useDeleteYoutubeV3Playlists<
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.playlists.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.playlists.delete>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.youtube.v3.playlists.delete>[0]
      options: Parameters<typeof client.youtube.v3.playlists.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteYoutubeV3PlaylistsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.youtube.v3.playlists.delete>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.youtube.v3.playlists.delete>[0]
        options: Parameters<typeof client.youtube.v3.playlists.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.youtube.v3.playlists.delete>[0]
            options: Parameters<typeof client.youtube.v3.playlists.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.youtube.v3.playlists.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetYoutubeV3SearchKey(
  options: Parameters<typeof client.youtube.v3.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['youtube', '/youtube/v3/search', keyArgs] as const
}

export function useGetYoutubeV3Search<
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.search.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.youtube.v3.search.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.youtube.v3.search.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetYoutubeV3SearchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.youtube.v3.search.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.youtube.v3.search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetYoutubeV3Search<
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.search.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.youtube.v3.search.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.youtube.v3.search.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetYoutubeV3SearchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.youtube.v3.search.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.youtube.v3.search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetYoutubeV3SubscriptionsKey(
  options: Parameters<typeof client.youtube.v3.subscriptions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['youtube', '/youtube/v3/subscriptions', keyArgs] as const
}

export function useGetYoutubeV3Subscriptions<
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.subscriptions.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.subscriptions.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.youtube.v3.subscriptions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetYoutubeV3SubscriptionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.youtube.v3.subscriptions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.youtube.v3.subscriptions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetYoutubeV3Subscriptions<
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.subscriptions.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.subscriptions.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.youtube.v3.subscriptions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetYoutubeV3SubscriptionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.youtube.v3.subscriptions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.youtube.v3.subscriptions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostYoutubeV3SubscriptionsKey() {
  return ['youtube', '/youtube/v3/subscriptions', 'POST'] as const
}

export function usePostYoutubeV3Subscriptions<
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.subscriptions.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.subscriptions.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.youtube.v3.subscriptions.post>[0]
      options: Parameters<typeof client.youtube.v3.subscriptions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostYoutubeV3SubscriptionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.youtube.v3.subscriptions.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.youtube.v3.subscriptions.post>[0]
        options: Parameters<typeof client.youtube.v3.subscriptions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.youtube.v3.subscriptions.post>[0]
            options: Parameters<typeof client.youtube.v3.subscriptions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.youtube.v3.subscriptions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteYoutubeV3SubscriptionsKey() {
  return ['youtube', '/youtube/v3/subscriptions', 'DELETE'] as const
}

export function useDeleteYoutubeV3Subscriptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.subscriptions.delete>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.subscriptions.delete>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.youtube.v3.subscriptions.delete>[0]
      options: Parameters<typeof client.youtube.v3.subscriptions.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteYoutubeV3SubscriptionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.youtube.v3.subscriptions.delete>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.youtube.v3.subscriptions.delete>[0]
        options: Parameters<typeof client.youtube.v3.subscriptions.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.youtube.v3.subscriptions.delete>[0]
            options: Parameters<typeof client.youtube.v3.subscriptions.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.youtube.v3.subscriptions.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetYoutubeV3SuperChatEventsKey(
  options: Parameters<typeof client.youtube.v3.superChatEvents.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['youtube', '/youtube/v3/superChatEvents', keyArgs] as const
}

export function useGetYoutubeV3SuperChatEvents<
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.superChatEvents.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.superChatEvents.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.youtube.v3.superChatEvents.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetYoutubeV3SuperChatEventsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.youtube.v3.superChatEvents.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.youtube.v3.superChatEvents.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetYoutubeV3SuperChatEvents<
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.superChatEvents.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.superChatEvents.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.youtube.v3.superChatEvents.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetYoutubeV3SuperChatEventsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.youtube.v3.superChatEvents.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.youtube.v3.superChatEvents.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostYoutubeV3TestsKey() {
  return ['youtube', '/youtube/v3/tests', 'POST'] as const
}

export function usePostYoutubeV3Tests<
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.tests.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.youtube.v3.tests.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.youtube.v3.tests.post>[0]
      options: Parameters<typeof client.youtube.v3.tests.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostYoutubeV3TestsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.youtube.v3.tests.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.youtube.v3.tests.post>[0]
        options: Parameters<typeof client.youtube.v3.tests.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.youtube.v3.tests.post>[0]
            options: Parameters<typeof client.youtube.v3.tests.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.youtube.v3.tests.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetYoutubeV3ThirdPartyLinksKey(
  options: Parameters<typeof client.youtube.v3.thirdPartyLinks.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['youtube', '/youtube/v3/thirdPartyLinks', keyArgs] as const
}

export function useGetYoutubeV3ThirdPartyLinks<
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.thirdPartyLinks.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.thirdPartyLinks.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.youtube.v3.thirdPartyLinks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetYoutubeV3ThirdPartyLinksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.youtube.v3.thirdPartyLinks.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.youtube.v3.thirdPartyLinks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetYoutubeV3ThirdPartyLinks<
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.thirdPartyLinks.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.thirdPartyLinks.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.youtube.v3.thirdPartyLinks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetYoutubeV3ThirdPartyLinksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.youtube.v3.thirdPartyLinks.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.youtube.v3.thirdPartyLinks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutYoutubeV3ThirdPartyLinksKey() {
  return ['youtube', '/youtube/v3/thirdPartyLinks', 'PUT'] as const
}

export function usePutYoutubeV3ThirdPartyLinks<
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.thirdPartyLinks.put>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.thirdPartyLinks.put>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.youtube.v3.thirdPartyLinks.put>[0]
      options: Parameters<typeof client.youtube.v3.thirdPartyLinks.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutYoutubeV3ThirdPartyLinksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.youtube.v3.thirdPartyLinks.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.youtube.v3.thirdPartyLinks.put>[0]
        options: Parameters<typeof client.youtube.v3.thirdPartyLinks.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.youtube.v3.thirdPartyLinks.put>[0]
            options: Parameters<typeof client.youtube.v3.thirdPartyLinks.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.youtube.v3.thirdPartyLinks.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostYoutubeV3ThirdPartyLinksKey() {
  return ['youtube', '/youtube/v3/thirdPartyLinks', 'POST'] as const
}

export function usePostYoutubeV3ThirdPartyLinks<
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.thirdPartyLinks.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.thirdPartyLinks.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.youtube.v3.thirdPartyLinks.post>[0]
      options: Parameters<typeof client.youtube.v3.thirdPartyLinks.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostYoutubeV3ThirdPartyLinksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.youtube.v3.thirdPartyLinks.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.youtube.v3.thirdPartyLinks.post>[0]
        options: Parameters<typeof client.youtube.v3.thirdPartyLinks.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.youtube.v3.thirdPartyLinks.post>[0]
            options: Parameters<typeof client.youtube.v3.thirdPartyLinks.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.youtube.v3.thirdPartyLinks.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteYoutubeV3ThirdPartyLinksKey() {
  return ['youtube', '/youtube/v3/thirdPartyLinks', 'DELETE'] as const
}

export function useDeleteYoutubeV3ThirdPartyLinks<
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.thirdPartyLinks.delete>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.thirdPartyLinks.delete>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.youtube.v3.thirdPartyLinks.delete>[0]
      options: Parameters<typeof client.youtube.v3.thirdPartyLinks.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteYoutubeV3ThirdPartyLinksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.youtube.v3.thirdPartyLinks.delete>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.youtube.v3.thirdPartyLinks.delete>[0]
        options: Parameters<typeof client.youtube.v3.thirdPartyLinks.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.youtube.v3.thirdPartyLinks.delete>[0]
            options: Parameters<typeof client.youtube.v3.thirdPartyLinks.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.youtube.v3.thirdPartyLinks.delete(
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

export function getPostYoutubeV3ThumbnailsSetKey() {
  return ['youtube', '/youtube/v3/thumbnails/set', 'POST'] as const
}

export function usePostYoutubeV3ThumbnailsSet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.thumbnails.set.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.thumbnails.set.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.youtube.v3.thumbnails.set.post>[0]
      options: Parameters<typeof client.youtube.v3.thumbnails.set.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostYoutubeV3ThumbnailsSetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.youtube.v3.thumbnails.set.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.youtube.v3.thumbnails.set.post>[0]
        options: Parameters<typeof client.youtube.v3.thumbnails.set.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.youtube.v3.thumbnails.set.post>[0]
            options: Parameters<typeof client.youtube.v3.thumbnails.set.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.youtube.v3.thumbnails.set.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetYoutubeV3VideoAbuseReportReasonsKey(
  options: Parameters<typeof client.youtube.v3.videoAbuseReportReasons.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['youtube', '/youtube/v3/videoAbuseReportReasons', keyArgs] as const
}

export function useGetYoutubeV3VideoAbuseReportReasons<
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.videoAbuseReportReasons.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.videoAbuseReportReasons.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.youtube.v3.videoAbuseReportReasons.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetYoutubeV3VideoAbuseReportReasonsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.youtube.v3.videoAbuseReportReasons.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.youtube.v3.videoAbuseReportReasons.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetYoutubeV3VideoAbuseReportReasons<
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.videoAbuseReportReasons.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.videoAbuseReportReasons.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.youtube.v3.videoAbuseReportReasons.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetYoutubeV3VideoAbuseReportReasonsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.youtube.v3.videoAbuseReportReasons.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.youtube.v3.videoAbuseReportReasons.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetYoutubeV3VideoCategoriesKey(
  options: Parameters<typeof client.youtube.v3.videoCategories.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['youtube', '/youtube/v3/videoCategories', keyArgs] as const
}

export function useGetYoutubeV3VideoCategories<
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.videoCategories.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.videoCategories.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.youtube.v3.videoCategories.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetYoutubeV3VideoCategoriesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.youtube.v3.videoCategories.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.youtube.v3.videoCategories.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetYoutubeV3VideoCategories<
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.videoCategories.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.videoCategories.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.youtube.v3.videoCategories.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetYoutubeV3VideoCategoriesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.youtube.v3.videoCategories.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.youtube.v3.videoCategories.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetYoutubeV3VideosKey(
  options: Parameters<typeof client.youtube.v3.videos.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['youtube', '/youtube/v3/videos', keyArgs] as const
}

export function useGetYoutubeV3Videos<
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.videos.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.youtube.v3.videos.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.youtube.v3.videos.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetYoutubeV3VideosKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.youtube.v3.videos.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.youtube.v3.videos.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetYoutubeV3Videos<
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.videos.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.youtube.v3.videos.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.youtube.v3.videos.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetYoutubeV3VideosKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.youtube.v3.videos.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.youtube.v3.videos.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutYoutubeV3VideosKey() {
  return ['youtube', '/youtube/v3/videos', 'PUT'] as const
}

export function usePutYoutubeV3Videos<
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.videos.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.youtube.v3.videos.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.youtube.v3.videos.put>[0]
      options: Parameters<typeof client.youtube.v3.videos.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutYoutubeV3VideosKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.youtube.v3.videos.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.youtube.v3.videos.put>[0]
        options: Parameters<typeof client.youtube.v3.videos.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.youtube.v3.videos.put>[0]
            options: Parameters<typeof client.youtube.v3.videos.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.youtube.v3.videos.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostYoutubeV3VideosKey() {
  return ['youtube', '/youtube/v3/videos', 'POST'] as const
}

export function usePostYoutubeV3Videos<
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.videos.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.youtube.v3.videos.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.youtube.v3.videos.post>[0]
      options: Parameters<typeof client.youtube.v3.videos.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostYoutubeV3VideosKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.youtube.v3.videos.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.youtube.v3.videos.post>[0]
        options: Parameters<typeof client.youtube.v3.videos.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.youtube.v3.videos.post>[0]
            options: Parameters<typeof client.youtube.v3.videos.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.youtube.v3.videos.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteYoutubeV3VideosKey() {
  return ['youtube', '/youtube/v3/videos', 'DELETE'] as const
}

export function useDeleteYoutubeV3Videos<
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.videos.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.youtube.v3.videos.delete>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.youtube.v3.videos.delete>[0]
      options: Parameters<typeof client.youtube.v3.videos.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteYoutubeV3VideosKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.youtube.v3.videos.delete>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.youtube.v3.videos.delete>[0]
        options: Parameters<typeof client.youtube.v3.videos.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.youtube.v3.videos.delete>[0]
            options: Parameters<typeof client.youtube.v3.videos.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.youtube.v3.videos.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetYoutubeV3VideosGetRatingKey(
  options: Parameters<typeof client.youtube.v3.videos.getRating.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['youtube', '/youtube/v3/videos/getRating', keyArgs] as const
}

export function useGetYoutubeV3VideosGetRating<
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.videos.getRating.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.videos.getRating.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.youtube.v3.videos.getRating.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetYoutubeV3VideosGetRatingKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.youtube.v3.videos.getRating.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.youtube.v3.videos.getRating.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetYoutubeV3VideosGetRating<
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.videos.getRating.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.videos.getRating.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.youtube.v3.videos.getRating.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetYoutubeV3VideosGetRatingKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.youtube.v3.videos.getRating.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.youtube.v3.videos.getRating.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostYoutubeV3VideosRateKey() {
  return ['youtube', '/youtube/v3/videos/rate', 'POST'] as const
}

export function usePostYoutubeV3VideosRate<
  TError = Exclude<Awaited<ReturnType<typeof client.youtube.v3.videos.rate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.videos.rate.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.youtube.v3.videos.rate.post>[0]
      options: Parameters<typeof client.youtube.v3.videos.rate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostYoutubeV3VideosRateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.youtube.v3.videos.rate.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.youtube.v3.videos.rate.post>[0]
        options: Parameters<typeof client.youtube.v3.videos.rate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.youtube.v3.videos.rate.post>[0]
            options: Parameters<typeof client.youtube.v3.videos.rate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.youtube.v3.videos.rate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostYoutubeV3VideosReportAbuseKey() {
  return ['youtube', '/youtube/v3/videos/reportAbuse', 'POST'] as const
}

export function usePostYoutubeV3VideosReportAbuse<
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.videos.reportAbuse.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.videos.reportAbuse.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.youtube.v3.videos.reportAbuse.post>[0]
      options?: Parameters<typeof client.youtube.v3.videos.reportAbuse.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostYoutubeV3VideosReportAbuseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.youtube.v3.videos.reportAbuse.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.youtube.v3.videos.reportAbuse.post>[0]
        options?: Parameters<typeof client.youtube.v3.videos.reportAbuse.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.youtube.v3.videos.reportAbuse.post>[0]
            options?: Parameters<typeof client.youtube.v3.videos.reportAbuse.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.youtube.v3.videos.reportAbuse.post(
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

export function getPostYoutubeV3WatermarksSetKey() {
  return ['youtube', '/youtube/v3/watermarks/set', 'POST'] as const
}

export function usePostYoutubeV3WatermarksSet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.watermarks.set.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.watermarks.set.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.youtube.v3.watermarks.set.post>[0]
      options: Parameters<typeof client.youtube.v3.watermarks.set.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostYoutubeV3WatermarksSetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.youtube.v3.watermarks.set.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.youtube.v3.watermarks.set.post>[0]
        options: Parameters<typeof client.youtube.v3.watermarks.set.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.youtube.v3.watermarks.set.post>[0]
            options: Parameters<typeof client.youtube.v3.watermarks.set.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.youtube.v3.watermarks.set.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostYoutubeV3WatermarksUnsetKey() {
  return ['youtube', '/youtube/v3/watermarks/unset', 'POST'] as const
}

export function usePostYoutubeV3WatermarksUnset<
  TError = Exclude<
    Awaited<ReturnType<typeof client.youtube.v3.watermarks.unset.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.youtube.v3.watermarks.unset.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.youtube.v3.watermarks.unset.post>[0]
      options: Parameters<typeof client.youtube.v3.watermarks.unset.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostYoutubeV3WatermarksUnsetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.youtube.v3.watermarks.unset.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.youtube.v3.watermarks.unset.post>[0]
        options: Parameters<typeof client.youtube.v3.watermarks.unset.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.youtube.v3.watermarks.unset.post>[0]
            options: Parameters<typeof client.youtube.v3.watermarks.unset.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.youtube.v3.watermarks.unset.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
