import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function get_20200801Key() {
  return ['2020-08-01'] as const
}

export function getGet20200801StudiosStudioIdEulaAcceptancesKey(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2020-08-01']['studios']>['eula-acceptances']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2020-08-01', '/2020-08-01/studios/{studioId}/eula-acceptances', params, keyArgs] as const
}

export function useGet20200801StudiosStudioIdEulaAcceptances<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['eula-acceptances']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['eula-acceptances']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2020-08-01']['studios']>['eula-acceptances']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200801StudiosStudioIdEulaAcceptancesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['eula-acceptances']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-08-01']
          .studios(params)
          ['eula-acceptances'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20200801StudiosStudioIdEulaAcceptances<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['eula-acceptances']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['eula-acceptances']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2020-08-01']['studios']>['eula-acceptances']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200801StudiosStudioIdEulaAcceptancesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['eula-acceptances']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-08-01']
          .studios(params)
          ['eula-acceptances'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost20200801StudiosStudioIdEulaAcceptancesKey() {
  return ['2020-08-01', '/2020-08-01/studios/{studioId}/eula-acceptances', 'POST'] as const
}

export function usePost20200801StudiosStudioIdEulaAcceptances<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['eula-acceptances']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['eula-acceptances']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2020-08-01']['studios']>['eula-acceptances']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2020-08-01']['studios']>['eula-acceptances']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20200801StudiosStudioIdEulaAcceptancesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['eula-acceptances']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2020-08-01']['studios']>['eula-acceptances']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2020-08-01']['studios']>['eula-acceptances']['post']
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
              ReturnType<(typeof client)['2020-08-01']['studios']>['eula-acceptances']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2020-08-01']['studios']>['eula-acceptances']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2020-08-01']
          .studios(params)
          ['eula-acceptances'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20200801StudiosStudioIdLaunchProfilesKey(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2020-08-01', '/2020-08-01/studios/{studioId}/launch-profiles', params, keyArgs] as const
}

export function useGet20200801StudiosStudioIdLaunchProfiles<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200801StudiosStudioIdLaunchProfilesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-08-01']
          .studios(params)
          ['launch-profiles'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20200801StudiosStudioIdLaunchProfiles<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200801StudiosStudioIdLaunchProfilesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-08-01']
          .studios(params)
          ['launch-profiles'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost20200801StudiosStudioIdLaunchProfilesKey() {
  return ['2020-08-01', '/2020-08-01/studios/{studioId}/launch-profiles', 'POST'] as const
}

export function usePost20200801StudiosStudioIdLaunchProfiles<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20200801StudiosStudioIdLaunchProfilesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']['post']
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
              ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2020-08-01']
          .studios(params)
          ['launch-profiles'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20200801StudiosStudioIdStreamingImagesKey(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2020-08-01', '/2020-08-01/studios/{studioId}/streaming-images', params, keyArgs] as const
}

export function useGet20200801StudiosStudioIdStreamingImages<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200801StudiosStudioIdStreamingImagesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-08-01']
          .studios(params)
          ['streaming-images'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20200801StudiosStudioIdStreamingImages<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200801StudiosStudioIdStreamingImagesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-08-01']
          .studios(params)
          ['streaming-images'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost20200801StudiosStudioIdStreamingImagesKey() {
  return ['2020-08-01', '/2020-08-01/studios/{studioId}/streaming-images', 'POST'] as const
}

export function usePost20200801StudiosStudioIdStreamingImages<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20200801StudiosStudioIdStreamingImagesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']['post']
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
              ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2020-08-01']
          .studios(params)
          ['streaming-images'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20200801StudiosStudioIdStreamingSessionsKey(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2020-08-01',
    '/2020-08-01/studios/{studioId}/streaming-sessions',
    params,
    keyArgs,
  ] as const
}

export function useGet20200801StudiosStudioIdStreamingSessions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200801StudiosStudioIdStreamingSessionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-08-01']
          .studios(params)
          ['streaming-sessions'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20200801StudiosStudioIdStreamingSessions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200801StudiosStudioIdStreamingSessionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-08-01']
          .studios(params)
          ['streaming-sessions'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost20200801StudiosStudioIdStreamingSessionsKey() {
  return ['2020-08-01', '/2020-08-01/studios/{studioId}/streaming-sessions', 'POST'] as const
}

export function usePost20200801StudiosStudioIdStreamingSessions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20200801StudiosStudioIdStreamingSessionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']['post']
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
              ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2020-08-01']
          .studios(params)
          ['streaming-sessions'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost20200801StudiosStudioIdStreamingSessionsSessionIdStreamsKey() {
  return [
    '2020-08-01',
    '/2020-08-01/studios/{studioId}/streaming-sessions/{sessionId}/streams',
    'POST',
  ] as const
}

export function usePost20200801StudiosStudioIdStreamingSessionsSessionIdStreams<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
        >['streams']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
            >['streams']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
          >['streams']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
          >['streams']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20200801StudiosStudioIdStreamingSessionsSessionIdStreamsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
            >['streams']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
          >['streams']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
          >['streams']['post']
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
              ReturnType<
                ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
              >['streams']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
              >['streams']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2020-08-01']
          .studios(params)
          ['streaming-sessions'](params2)
          .streams.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20200801StudiosKey(
  options?: Parameters<(typeof client)['2020-08-01']['studios']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2020-08-01', '/2020-08-01/studios', keyArgs] as const
}

export function useGet20200801Studios<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2020-08-01']['studios']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2020-08-01']['studios']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2020-08-01']['studios']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200801StudiosKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2020-08-01']['studios']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-08-01'].studios.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20200801Studios<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2020-08-01']['studios']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2020-08-01']['studios']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2020-08-01']['studios']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200801StudiosKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2020-08-01']['studios']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-08-01'].studios.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost20200801StudiosKey() {
  return ['2020-08-01', '/2020-08-01/studios', 'POST'] as const
}

export function usePost20200801Studios<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2020-08-01']['studios']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2020-08-01']['studios']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['2020-08-01']['studios']['post']>[0]
      options?: Parameters<(typeof client)['2020-08-01']['studios']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20200801StudiosKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['2020-08-01']['studios']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['2020-08-01']['studios']['post']>[0]
        options?: Parameters<(typeof client)['2020-08-01']['studios']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['2020-08-01']['studios']['post']>[0]
            options?: Parameters<(typeof client)['2020-08-01']['studios']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2020-08-01'].studios.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20200801StudiosStudioIdStudioComponentsKey(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2020-08-01',
    '/2020-08-01/studios/{studioId}/studio-components',
    params,
    keyArgs,
  ] as const
}

export function useGet20200801StudiosStudioIdStudioComponents<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200801StudiosStudioIdStudioComponentsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-08-01']
          .studios(params)
          ['studio-components'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20200801StudiosStudioIdStudioComponents<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200801StudiosStudioIdStudioComponentsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-08-01']
          .studios(params)
          ['studio-components'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost20200801StudiosStudioIdStudioComponentsKey() {
  return ['2020-08-01', '/2020-08-01/studios/{studioId}/studio-components', 'POST'] as const
}

export function usePost20200801StudiosStudioIdStudioComponents<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20200801StudiosStudioIdStudioComponentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']['post']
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
              ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2020-08-01']
          .studios(params)
          ['studio-components'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20200801StudiosStudioIdLaunchProfilesLaunchProfileIdKey(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']>[0],
) {
  return [
    '2020-08-01',
    '/2020-08-01/studios/{studioId}/launch-profiles/{launchProfileId}',
    params,
    params2,
  ] as const
}

export function useGet20200801StudiosStudioIdLaunchProfilesLaunchProfileId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200801StudiosStudioIdLaunchProfilesLaunchProfileIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-08-01']
          .studios(params)
          ['launch-profiles'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20200801StudiosStudioIdLaunchProfilesLaunchProfileId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200801StudiosStudioIdLaunchProfilesLaunchProfileIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-08-01']
          .studios(params)
          ['launch-profiles'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDelete20200801StudiosStudioIdLaunchProfilesLaunchProfileIdKey() {
  return [
    '2020-08-01',
    '/2020-08-01/studios/{studioId}/launch-profiles/{launchProfileId}',
    'DELETE',
  ] as const
}

export function useDelete20200801StudiosStudioIdLaunchProfilesLaunchProfileId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete20200801StudiosStudioIdLaunchProfilesLaunchProfileIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
          >['delete']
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
              ReturnType<
                ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2020-08-01']
          .studios(params)
          ['launch-profiles'](params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatch20200801StudiosStudioIdLaunchProfilesLaunchProfileIdKey() {
  return [
    '2020-08-01',
    '/2020-08-01/studios/{studioId}/launch-profiles/{launchProfileId}',
    'PATCH',
  ] as const
}

export function usePatch20200801StudiosStudioIdLaunchProfilesLaunchProfileId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']>['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
          >['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatch20200801StudiosStudioIdLaunchProfilesLaunchProfileIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
          >['patch']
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
              ReturnType<
                ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2020-08-01']
          .studios(params)
          ['launch-profiles'](params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembershipPrincipalIdKey(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
    >['membership']
  >[0],
) {
  return [
    '2020-08-01',
    '/2020-08-01/studios/{studioId}/launch-profiles/{launchProfileId}/membership/{principalId}',
    params,
    params2,
    params3,
  ] as const
}

export function useGet20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembershipPrincipalId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
          >['membership']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
    >['membership']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
              >['membership']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
        >['membership']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembershipPrincipalIdKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
              >['membership']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-08-01']
          .studios(params)
          ['launch-profiles'](params2)
          .membership(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembershipPrincipalId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
          >['membership']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
    >['membership']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
              >['membership']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
        >['membership']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembershipPrincipalIdKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
              >['membership']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-08-01']
          .studios(params)
          ['launch-profiles'](params2)
          .membership(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDelete20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembershipPrincipalIdKey() {
  return [
    '2020-08-01',
    '/2020-08-01/studios/{studioId}/launch-profiles/{launchProfileId}/membership/{principalId}',
    'DELETE',
  ] as const
}

export function useDelete20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembershipPrincipalId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
          >['membership']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
    >['membership']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
              >['membership']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
            >['membership']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
            >['membership']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getDelete20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembershipPrincipalIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
              >['membership']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
            >['membership']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
            >['membership']
          >['delete']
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
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
                >['membership']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
                >['membership']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2020-08-01']
          .studios(params)
          ['launch-profiles'](params2)
          .membership(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatch20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembershipPrincipalIdKey() {
  return [
    '2020-08-01',
    '/2020-08-01/studios/{studioId}/launch-profiles/{launchProfileId}/membership/{principalId}',
    'PATCH',
  ] as const
}

export function usePatch20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembershipPrincipalId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
          >['membership']
        >['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
    >['membership']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
              >['membership']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
            >['membership']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
            >['membership']
          >['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPatch20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembershipPrincipalIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
              >['membership']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
            >['membership']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
            >['membership']
          >['patch']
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
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
                >['membership']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
                >['membership']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2020-08-01']
          .studios(params)
          ['launch-profiles'](params2)
          .membership(params3)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20200801StudiosStudioIdStreamingImagesStreamingImageIdKey(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']>[0],
) {
  return [
    '2020-08-01',
    '/2020-08-01/studios/{studioId}/streaming-images/{streamingImageId}',
    params,
    params2,
  ] as const
}

export function useGet20200801StudiosStudioIdStreamingImagesStreamingImageId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200801StudiosStudioIdStreamingImagesStreamingImageIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-08-01']
          .studios(params)
          ['streaming-images'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20200801StudiosStudioIdStreamingImagesStreamingImageId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200801StudiosStudioIdStreamingImagesStreamingImageIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-08-01']
          .studios(params)
          ['streaming-images'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDelete20200801StudiosStudioIdStreamingImagesStreamingImageIdKey() {
  return [
    '2020-08-01',
    '/2020-08-01/studios/{studioId}/streaming-images/{streamingImageId}',
    'DELETE',
  ] as const
}

export function useDelete20200801StudiosStudioIdStreamingImagesStreamingImageId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete20200801StudiosStudioIdStreamingImagesStreamingImageIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']
          >['delete']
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
              ReturnType<
                ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2020-08-01']
          .studios(params)
          ['streaming-images'](params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatch20200801StudiosStudioIdStreamingImagesStreamingImageIdKey() {
  return [
    '2020-08-01',
    '/2020-08-01/studios/{studioId}/streaming-images/{streamingImageId}',
    'PATCH',
  ] as const
}

export function usePatch20200801StudiosStudioIdStreamingImagesStreamingImageId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']
        >['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']
          >['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatch20200801StudiosStudioIdStreamingImagesStreamingImageIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']
          >['patch']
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
              ReturnType<
                ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-images']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2020-08-01']
          .studios(params)
          ['streaming-images'](params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20200801StudiosStudioIdStreamingSessionsSessionIdKey(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
  >[0],
) {
  return [
    '2020-08-01',
    '/2020-08-01/studios/{studioId}/streaming-sessions/{sessionId}',
    params,
    params2,
  ] as const
}

export function useGet20200801StudiosStudioIdStreamingSessionsSessionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200801StudiosStudioIdStreamingSessionsSessionIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-08-01']
          .studios(params)
          ['streaming-sessions'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20200801StudiosStudioIdStreamingSessionsSessionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200801StudiosStudioIdStreamingSessionsSessionIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-08-01']
          .studios(params)
          ['streaming-sessions'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDelete20200801StudiosStudioIdStreamingSessionsSessionIdKey() {
  return [
    '2020-08-01',
    '/2020-08-01/studios/{studioId}/streaming-sessions/{sessionId}',
    'DELETE',
  ] as const
}

export function useDelete20200801StudiosStudioIdStreamingSessionsSessionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete20200801StudiosStudioIdStreamingSessionsSessionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
          >['delete']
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
              ReturnType<
                ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2020-08-01']
          .studios(params)
          ['streaming-sessions'](params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20200801StudiosStudioIdKey(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
) {
  return ['2020-08-01', '/2020-08-01/studios/{studioId}', params] as const
}

export function useGet20200801StudiosStudioId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200801StudiosStudioIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-08-01'].studios(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20200801StudiosStudioId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200801StudiosStudioIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-08-01'].studios(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDelete20200801StudiosStudioIdKey() {
  return ['2020-08-01', '/2020-08-01/studios/{studioId}', 'DELETE'] as const
}

export function useDelete20200801StudiosStudioId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete20200801StudiosStudioIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2020-08-01']
          .studios(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatch20200801StudiosStudioIdKey() {
  return ['2020-08-01', '/2020-08-01/studios/{studioId}', 'PATCH'] as const
}

export function usePatch20200801StudiosStudioId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatch20200801StudiosStudioIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['patch']>[0]
            options?: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2020-08-01']
          .studios(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20200801StudiosStudioIdStudioComponentsStudioComponentIdKey(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']>[0],
) {
  return [
    '2020-08-01',
    '/2020-08-01/studios/{studioId}/studio-components/{studioComponentId}',
    params,
    params2,
  ] as const
}

export function useGet20200801StudiosStudioIdStudioComponentsStudioComponentId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200801StudiosStudioIdStudioComponentsStudioComponentIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-08-01']
          .studios(params)
          ['studio-components'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20200801StudiosStudioIdStudioComponentsStudioComponentId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200801StudiosStudioIdStudioComponentsStudioComponentIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-08-01']
          .studios(params)
          ['studio-components'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDelete20200801StudiosStudioIdStudioComponentsStudioComponentIdKey() {
  return [
    '2020-08-01',
    '/2020-08-01/studios/{studioId}/studio-components/{studioComponentId}',
    'DELETE',
  ] as const
}

export function useDelete20200801StudiosStudioIdStudioComponentsStudioComponentId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete20200801StudiosStudioIdStudioComponentsStudioComponentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']
          >['delete']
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
              ReturnType<
                ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2020-08-01']
          .studios(params)
          ['studio-components'](params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatch20200801StudiosStudioIdStudioComponentsStudioComponentIdKey() {
  return [
    '2020-08-01',
    '/2020-08-01/studios/{studioId}/studio-components/{studioComponentId}',
    'PATCH',
  ] as const
}

export function usePatch20200801StudiosStudioIdStudioComponentsStudioComponentId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']
        >['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']
          >['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatch20200801StudiosStudioIdStudioComponentsStudioComponentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']
          >['patch']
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
              ReturnType<
                ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client)['2020-08-01']['studios']>['studio-components']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2020-08-01']
          .studios(params)
          ['studio-components'](params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20200801StudiosStudioIdMembershipPrincipalIdKey(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['membership']>[0],
) {
  return [
    '2020-08-01',
    '/2020-08-01/studios/{studioId}/membership/{principalId}',
    params,
    params2,
  ] as const
}

export function useGet20200801StudiosStudioIdMembershipPrincipalId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['membership']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['membership']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['membership']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['membership']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200801StudiosStudioIdMembershipPrincipalIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['membership']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-08-01']
          .studios(params)
          .membership(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20200801StudiosStudioIdMembershipPrincipalId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['membership']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['membership']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['membership']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['membership']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200801StudiosStudioIdMembershipPrincipalIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['membership']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-08-01']
          .studios(params)
          .membership(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDelete20200801StudiosStudioIdMembershipPrincipalIdKey() {
  return [
    '2020-08-01',
    '/2020-08-01/studios/{studioId}/membership/{principalId}',
    'DELETE',
  ] as const
}

export function useDelete20200801StudiosStudioIdMembershipPrincipalId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['membership']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['membership']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['membership']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['membership']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['membership']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete20200801StudiosStudioIdMembershipPrincipalIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['membership']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['membership']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['membership']>['delete']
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
              ReturnType<
                ReturnType<(typeof client)['2020-08-01']['studios']>['membership']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client)['2020-08-01']['studios']>['membership']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2020-08-01']
          .studios(params)
          .membership(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20200801EulasEulaIdKey(
  params: Parameters<(typeof client)['2020-08-01']['eulas']>[0],
) {
  return ['2020-08-01', '/2020-08-01/eulas/{eulaId}', params] as const
}

export function useGet20200801EulasEulaId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2020-08-01']['eulas']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['eulas']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2020-08-01']['eulas']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2020-08-01']['eulas']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200801EulasEulaIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2020-08-01']['eulas']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-08-01'].eulas(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20200801EulasEulaId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2020-08-01']['eulas']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['eulas']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2020-08-01']['eulas']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2020-08-01']['eulas']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200801EulasEulaIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2020-08-01']['eulas']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-08-01'].eulas(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet20200801StudiosStudioIdLaunchProfilesLaunchProfileIdDetailsKey(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']>[0],
) {
  return [
    '2020-08-01',
    '/2020-08-01/studios/{studioId}/launch-profiles/{launchProfileId}/details',
    params,
    params2,
  ] as const
}

export function useGet20200801StudiosStudioIdLaunchProfilesLaunchProfileIdDetails<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
        >['details']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
            >['details']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
      >['details']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200801StudiosStudioIdLaunchProfilesLaunchProfileIdDetailsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
            >['details']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-08-01']
          .studios(params)
          ['launch-profiles'](params2)
          .details.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20200801StudiosStudioIdLaunchProfilesLaunchProfileIdDetails<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
        >['details']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
            >['details']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
      >['details']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200801StudiosStudioIdLaunchProfilesLaunchProfileIdDetailsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
            >['details']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-08-01']
          .studios(params)
          ['launch-profiles'](params2)
          .details.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet20200801StudiosStudioIdLaunchProfilesLaunchProfileIdInitLaunchProfileProtocolVersionsLaunchPurposePlatformKey(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']>[0],
  options: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
    >['init#launchProfileProtocolVersions&launchPurpose&platform']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2020-08-01',
    '/2020-08-01/studios/{studioId}/launch-profiles/{launchProfileId}/init#launchProfileProtocolVersions&launchPurpose&platform',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGet20200801StudiosStudioIdLaunchProfilesLaunchProfileIdInitLaunchProfileProtocolVersionsLaunchPurposePlatform<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
        >['init#launchProfileProtocolVersions&launchPurpose&platform']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
            >['init#launchProfileProtocolVersions&launchPurpose&platform']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
      >['init#launchProfileProtocolVersions&launchPurpose&platform']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200801StudiosStudioIdLaunchProfilesLaunchProfileIdInitLaunchProfileProtocolVersionsLaunchPurposePlatformKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
            >['init#launchProfileProtocolVersions&launchPurpose&platform']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-08-01']
          .studios(params)
          ['launch-profiles'](params2)
          ['init#launchProfileProtocolVersions&launchPurpose&platform'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20200801StudiosStudioIdLaunchProfilesLaunchProfileIdInitLaunchProfileProtocolVersionsLaunchPurposePlatform<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
        >['init#launchProfileProtocolVersions&launchPurpose&platform']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
            >['init#launchProfileProtocolVersions&launchPurpose&platform']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
      >['init#launchProfileProtocolVersions&launchPurpose&platform']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200801StudiosStudioIdLaunchProfilesLaunchProfileIdInitLaunchProfileProtocolVersionsLaunchPurposePlatformKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
            >['init#launchProfileProtocolVersions&launchPurpose&platform']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-08-01']
          .studios(params)
          ['launch-profiles'](params2)
          ['init#launchProfileProtocolVersions&launchPurpose&platform'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet20200801StudiosStudioIdStreamingSessionBackupsBackupIdKey(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-session-backups']
  >[0],
) {
  return [
    '2020-08-01',
    '/2020-08-01/studios/{studioId}/streaming-session-backups/{backupId}',
    params,
    params2,
  ] as const
}

export function useGet20200801StudiosStudioIdStreamingSessionBackupsBackupId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-session-backups']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-session-backups']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-session-backups']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-session-backups']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200801StudiosStudioIdStreamingSessionBackupsBackupIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-session-backups']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-08-01']
          .studios(params)
          ['streaming-session-backups'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20200801StudiosStudioIdStreamingSessionBackupsBackupId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-session-backups']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-session-backups']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-session-backups']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-session-backups']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200801StudiosStudioIdStreamingSessionBackupsBackupIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-session-backups']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-08-01']
          .studios(params)
          ['streaming-session-backups'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet20200801StudiosStudioIdStreamingSessionsSessionIdStreamsStreamIdKey(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
  >[0],
  params3: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
    >['streams']
  >[0],
) {
  return [
    '2020-08-01',
    '/2020-08-01/studios/{studioId}/streaming-sessions/{sessionId}/streams/{streamId}',
    params,
    params2,
    params3,
  ] as const
}

export function useGet20200801StudiosStudioIdStreamingSessionsSessionIdStreamsStreamId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
          >['streams']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
  >[0],
  params3: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
    >['streams']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
              >['streams']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
        >['streams']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200801StudiosStudioIdStreamingSessionsSessionIdStreamsStreamIdKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
              >['streams']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-08-01']
          .studios(params)
          ['streaming-sessions'](params2)
          .streams(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20200801StudiosStudioIdStreamingSessionsSessionIdStreamsStreamId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
          >['streams']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
  >[0],
  params3: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
    >['streams']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
              >['streams']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
        >['streams']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200801StudiosStudioIdStreamingSessionsSessionIdStreamsStreamIdKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
              >['streams']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-08-01']
          .studios(params)
          ['streaming-sessions'](params2)
          .streams(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet20200801EulasKey(
  options?: Parameters<(typeof client)['2020-08-01']['eulas']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2020-08-01', '/2020-08-01/eulas', keyArgs] as const
}

export function useGet20200801Eulas<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2020-08-01']['eulas']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2020-08-01']['eulas']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2020-08-01']['eulas']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200801EulasKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2020-08-01']['eulas']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-08-01'].eulas.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20200801Eulas<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2020-08-01']['eulas']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2020-08-01']['eulas']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2020-08-01']['eulas']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200801EulasKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2020-08-01']['eulas']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-08-01'].eulas.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembershipKey(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
    >['membership']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2020-08-01',
    '/2020-08-01/studios/{studioId}/launch-profiles/{launchProfileId}/membership',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGet20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembership<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
        >['membership']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
            >['membership']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
      >['membership']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembershipKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
            >['membership']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-08-01']
          .studios(params)
          ['launch-profiles'](params2)
          .membership.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembership<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
        >['membership']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
            >['membership']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
      >['membership']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembershipKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
            >['membership']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-08-01']
          .studios(params)
          ['launch-profiles'](params2)
          .membership.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembershipKey() {
  return [
    '2020-08-01',
    '/2020-08-01/studios/{studioId}/launch-profiles/{launchProfileId}/membership',
    'POST',
  ] as const
}

export function usePost20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembership<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
        >['membership']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
            >['membership']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
          >['membership']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
          >['membership']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPost20200801StudiosStudioIdLaunchProfilesLaunchProfileIdMembershipKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
            >['membership']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
          >['membership']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
          >['membership']['post']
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
              ReturnType<
                ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
              >['membership']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client)['2020-08-01']['studios']>['launch-profiles']
              >['membership']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2020-08-01']
          .studios(params)
          ['launch-profiles'](params2)
          .membership.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20200801StudiosStudioIdStreamingSessionBackupsKey(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-session-backups']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2020-08-01',
    '/2020-08-01/studios/{studioId}/streaming-session-backups',
    params,
    keyArgs,
  ] as const
}

export function useGet20200801StudiosStudioIdStreamingSessionBackups<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-session-backups']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-session-backups']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-session-backups']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200801StudiosStudioIdStreamingSessionBackupsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-session-backups']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-08-01']
          .studios(params)
          ['streaming-session-backups'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20200801StudiosStudioIdStreamingSessionBackups<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-session-backups']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-session-backups']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-session-backups']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200801StudiosStudioIdStreamingSessionBackupsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-session-backups']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-08-01']
          .studios(params)
          ['streaming-session-backups'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet20200801StudiosStudioIdMembershipKey(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2020-08-01']['studios']>['membership']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2020-08-01', '/2020-08-01/studios/{studioId}/membership', params, keyArgs] as const
}

export function useGet20200801StudiosStudioIdMembership<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['membership']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['membership']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2020-08-01']['studios']>['membership']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200801StudiosStudioIdMembershipKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['membership']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-08-01']
          .studios(params)
          .membership.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20200801StudiosStudioIdMembership<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['membership']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['membership']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2020-08-01']['studios']>['membership']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200801StudiosStudioIdMembershipKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['membership']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-08-01']
          .studios(params)
          .membership.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost20200801StudiosStudioIdMembershipKey() {
  return ['2020-08-01', '/2020-08-01/studios/{studioId}/membership', 'POST'] as const
}

export function usePost20200801StudiosStudioIdMembership<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['membership']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['membership']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2020-08-01']['studios']>['membership']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2020-08-01']['studios']>['membership']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20200801StudiosStudioIdMembershipKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['membership']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2020-08-01']['studios']>['membership']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2020-08-01']['studios']>['membership']['post']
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
              ReturnType<(typeof client)['2020-08-01']['studios']>['membership']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2020-08-01']['studios']>['membership']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2020-08-01']
          .studios(params)
          .membership.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20200801TagsResourceArnKey(
  params: Parameters<(typeof client)['2020-08-01']['tags']>[0],
) {
  return ['2020-08-01', '/2020-08-01/tags/{resourceArn}', params] as const
}

export function useGet20200801TagsResourceArn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2020-08-01']['tags']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['tags']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2020-08-01']['tags']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2020-08-01']['tags']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200801TagsResourceArnKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2020-08-01']['tags']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-08-01'].tags(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20200801TagsResourceArn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2020-08-01']['tags']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['tags']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2020-08-01']['tags']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2020-08-01']['tags']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20200801TagsResourceArnKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2020-08-01']['tags']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2020-08-01'].tags(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost20200801TagsResourceArnKey() {
  return ['2020-08-01', '/2020-08-01/tags/{resourceArn}', 'POST'] as const
}

export function usePost20200801TagsResourceArn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2020-08-01']['tags']>['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['tags']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2020-08-01']['tags']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2020-08-01']['tags']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['2020-08-01']['tags']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20200801TagsResourceArnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2020-08-01']['tags']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2020-08-01']['tags']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['2020-08-01']['tags']>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['2020-08-01']['tags']>['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['2020-08-01']['tags']>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2020-08-01'].tags(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost20200801StudiosStudioIdStreamingSessionsSessionIdStartKey() {
  return [
    '2020-08-01',
    '/2020-08-01/studios/{studioId}/streaming-sessions/{sessionId}/start',
    'POST',
  ] as const
}

export function usePost20200801StudiosStudioIdStreamingSessionsSessionIdStart<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
        >['start']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
            >['start']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
          >['start']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
          >['start']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20200801StudiosStudioIdStreamingSessionsSessionIdStartKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
            >['start']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
          >['start']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
          >['start']['post']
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
              ReturnType<
                ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
              >['start']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
              >['start']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2020-08-01']
          .studios(params)
          ['streaming-sessions'](params2)
          .start.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPut20200801StudiosStudioIdSsoConfigurationKey() {
  return ['2020-08-01', '/2020-08-01/studios/{studioId}/sso-configuration', 'PUT'] as const
}

export function usePut20200801StudiosStudioIdSsoConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2020-08-01']['studios']>['sso-configuration']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['sso-configuration']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['2020-08-01']['studios']>['sso-configuration']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2020-08-01']['studios']>['sso-configuration']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPut20200801StudiosStudioIdSsoConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['sso-configuration']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['2020-08-01']['studios']>['sso-configuration']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2020-08-01']['studios']>['sso-configuration']['put']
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
              ReturnType<(typeof client)['2020-08-01']['studios']>['sso-configuration']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2020-08-01']['studios']>['sso-configuration']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2020-08-01']
          .studios(params)
          ['sso-configuration'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost20200801StudiosStudioIdStreamingSessionsSessionIdStopKey() {
  return [
    '2020-08-01',
    '/2020-08-01/studios/{studioId}/streaming-sessions/{sessionId}/stop',
    'POST',
  ] as const
}

export function usePost20200801StudiosStudioIdStreamingSessionsSessionIdStop<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
        >['stop']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2020-08-01']['studios']>[0],
  params2: Parameters<
    ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
            >['stop']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
          >['stop']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
          >['stop']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20200801StudiosStudioIdStreamingSessionsSessionIdStopKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
            >['stop']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
          >['stop']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
          >['stop']['post']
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
              ReturnType<
                ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
              >['stop']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client)['2020-08-01']['studios']>['streaming-sessions']
              >['stop']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2020-08-01']
          .studios(params)
          ['streaming-sessions'](params2)
          .stop.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
