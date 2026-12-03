import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function get_20150201Key() {
  return ['2015-02-01'] as const
}

export function getGet20150201AccessPointsKey(
  options?: Parameters<(typeof client)['2015-02-01']['access-points']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2015-02-01', '/2015-02-01/access-points', keyArgs] as const
}

export function useGet20150201AccessPoints<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2015-02-01']['access-points']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2015-02-01']['access-points']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2015-02-01']['access-points']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20150201AccessPointsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2015-02-01']['access-points']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2015-02-01']['access-points'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20150201AccessPoints<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2015-02-01']['access-points']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2015-02-01']['access-points']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2015-02-01']['access-points']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20150201AccessPointsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2015-02-01']['access-points']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2015-02-01']['access-points'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost20150201AccessPointsKey() {
  return ['2015-02-01', '/2015-02-01/access-points', 'POST'] as const
}

export function usePost20150201AccessPoints<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2015-02-01']['access-points']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2015-02-01']['access-points']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['2015-02-01']['access-points']['post']>[0]
      options?: Parameters<(typeof client)['2015-02-01']['access-points']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20150201AccessPointsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['2015-02-01']['access-points']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['2015-02-01']['access-points']['post']>[0]
        options?: Parameters<(typeof client)['2015-02-01']['access-points']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['2015-02-01']['access-points']['post']>[0]
            options?: Parameters<(typeof client)['2015-02-01']['access-points']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2015-02-01']['access-points'].post(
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

export function getGet20150201FileSystemsKey(
  options?: Parameters<(typeof client)['2015-02-01']['file-systems']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2015-02-01', '/2015-02-01/file-systems', keyArgs] as const
}

export function useGet20150201FileSystems<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2015-02-01']['file-systems']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2015-02-01']['file-systems']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2015-02-01']['file-systems']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20150201FileSystemsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2015-02-01']['file-systems']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2015-02-01']['file-systems'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20150201FileSystems<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2015-02-01']['file-systems']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2015-02-01']['file-systems']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2015-02-01']['file-systems']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20150201FileSystemsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2015-02-01']['file-systems']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2015-02-01']['file-systems'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost20150201FileSystemsKey() {
  return ['2015-02-01', '/2015-02-01/file-systems', 'POST'] as const
}

export function usePost20150201FileSystems<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2015-02-01']['file-systems']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2015-02-01']['file-systems']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['2015-02-01']['file-systems']['post']>[0]
      options?: Parameters<(typeof client)['2015-02-01']['file-systems']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20150201FileSystemsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['2015-02-01']['file-systems']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['2015-02-01']['file-systems']['post']>[0]
        options?: Parameters<(typeof client)['2015-02-01']['file-systems']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['2015-02-01']['file-systems']['post']>[0]
            options?: Parameters<(typeof client)['2015-02-01']['file-systems']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2015-02-01']['file-systems'].post(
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

export function getGet20150201MountTargetsKey(
  options?: Parameters<(typeof client)['2015-02-01']['mount-targets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2015-02-01', '/2015-02-01/mount-targets', keyArgs] as const
}

export function useGet20150201MountTargets<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2015-02-01']['mount-targets']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2015-02-01']['mount-targets']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2015-02-01']['mount-targets']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20150201MountTargetsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2015-02-01']['mount-targets']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2015-02-01']['mount-targets'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20150201MountTargets<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2015-02-01']['mount-targets']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2015-02-01']['mount-targets']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2015-02-01']['mount-targets']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20150201MountTargetsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2015-02-01']['mount-targets']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2015-02-01']['mount-targets'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost20150201MountTargetsKey() {
  return ['2015-02-01', '/2015-02-01/mount-targets', 'POST'] as const
}

export function usePost20150201MountTargets<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2015-02-01']['mount-targets']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2015-02-01']['mount-targets']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['2015-02-01']['mount-targets']['post']>[0]
      options?: Parameters<(typeof client)['2015-02-01']['mount-targets']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20150201MountTargetsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['2015-02-01']['mount-targets']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['2015-02-01']['mount-targets']['post']>[0]
        options?: Parameters<(typeof client)['2015-02-01']['mount-targets']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['2015-02-01']['mount-targets']['post']>[0]
            options?: Parameters<(typeof client)['2015-02-01']['mount-targets']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2015-02-01']['mount-targets'].post(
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

export function getPost20150201FileSystemsSourceFileSystemIdReplicationConfigurationKey() {
  return [
    '2015-02-01',
    '/2015-02-01/file-systems/{SourceFileSystemId}/replication-configuration',
    'POST',
  ] as const
}

export function usePost20150201FileSystemsSourceFileSystemIdReplicationConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2015-02-01']['file-systems']
        >['replication-configuration']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2015-02-01']['file-systems']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2015-02-01']['file-systems']
            >['replication-configuration']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client)['2015-02-01']['file-systems']
          >['replication-configuration']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client)['2015-02-01']['file-systems']
          >['replication-configuration']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPost20150201FileSystemsSourceFileSystemIdReplicationConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2015-02-01']['file-systems']
            >['replication-configuration']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client)['2015-02-01']['file-systems']
          >['replication-configuration']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client)['2015-02-01']['file-systems']
          >['replication-configuration']['post']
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
                (typeof client)['2015-02-01']['file-systems']
              >['replication-configuration']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client)['2015-02-01']['file-systems']
              >['replication-configuration']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2015-02-01']
          ['file-systems'](params)
          ['replication-configuration'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDelete20150201FileSystemsSourceFileSystemIdReplicationConfigurationKey() {
  return [
    '2015-02-01',
    '/2015-02-01/file-systems/{SourceFileSystemId}/replication-configuration',
    'DELETE',
  ] as const
}

export function useDelete20150201FileSystemsSourceFileSystemIdReplicationConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['2015-02-01']['file-systems']
        >['replication-configuration']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2015-02-01']['file-systems']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2015-02-01']['file-systems']
            >['replication-configuration']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            (typeof client)['2015-02-01']['file-systems']
          >['replication-configuration']['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client)['2015-02-01']['file-systems']
          >['replication-configuration']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDelete20150201FileSystemsSourceFileSystemIdReplicationConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2015-02-01']['file-systems']
            >['replication-configuration']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            (typeof client)['2015-02-01']['file-systems']
          >['replication-configuration']['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client)['2015-02-01']['file-systems']
          >['replication-configuration']['delete']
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
                (typeof client)['2015-02-01']['file-systems']
              >['replication-configuration']['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client)['2015-02-01']['file-systems']
              >['replication-configuration']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2015-02-01']
          ['file-systems'](params)
          ['replication-configuration'].delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost20150201CreateTagsFileSystemIdKey() {
  return ['2015-02-01', '/2015-02-01/create-tags/{FileSystemId}', 'POST'] as const
}

export function usePost20150201CreateTagsFileSystemId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2015-02-01']['create-tags']>['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2015-02-01']['create-tags']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2015-02-01']['create-tags']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2015-02-01']['create-tags']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['2015-02-01']['create-tags']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20150201CreateTagsFileSystemIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2015-02-01']['create-tags']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2015-02-01']['create-tags']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['2015-02-01']['create-tags']>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['2015-02-01']['create-tags']>['post']>[0]
            options?: Parameters<
              ReturnType<(typeof client)['2015-02-01']['create-tags']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2015-02-01']
          ['create-tags'](params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDelete20150201AccessPointsAccessPointIdKey() {
  return ['2015-02-01', '/2015-02-01/access-points/{AccessPointId}', 'DELETE'] as const
}

export function useDelete20150201AccessPointsAccessPointId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-02-01']['access-points']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2015-02-01']['access-points']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2015-02-01']['access-points']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['2015-02-01']['access-points']>['delete']>[0]
        options?: Parameters<
          ReturnType<(typeof client)['2015-02-01']['access-points']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete20150201AccessPointsAccessPointIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2015-02-01']['access-points']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['2015-02-01']['access-points']>['delete']>[0]
        options?: Parameters<
          ReturnType<(typeof client)['2015-02-01']['access-points']>['delete']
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
              ReturnType<(typeof client)['2015-02-01']['access-points']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2015-02-01']['access-points']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2015-02-01']
          ['access-points'](params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPut20150201FileSystemsFileSystemIdKey() {
  return ['2015-02-01', '/2015-02-01/file-systems/{FileSystemId}', 'PUT'] as const
}

export function usePut20150201FileSystemsFileSystemId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2015-02-01']['file-systems']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2015-02-01']['file-systems']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2015-02-01']['file-systems']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2015-02-01']['file-systems']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['2015-02-01']['file-systems']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPut20150201FileSystemsFileSystemIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2015-02-01']['file-systems']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2015-02-01']['file-systems']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['2015-02-01']['file-systems']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['2015-02-01']['file-systems']>['put']>[0]
            options?: Parameters<
              ReturnType<(typeof client)['2015-02-01']['file-systems']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2015-02-01']
          ['file-systems'](params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDelete20150201FileSystemsFileSystemIdKey() {
  return ['2015-02-01', '/2015-02-01/file-systems/{FileSystemId}', 'DELETE'] as const
}

export function useDelete20150201FileSystemsFileSystemId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-02-01']['file-systems']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2015-02-01']['file-systems']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2015-02-01']['file-systems']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['2015-02-01']['file-systems']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['2015-02-01']['file-systems']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete20150201FileSystemsFileSystemIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2015-02-01']['file-systems']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['2015-02-01']['file-systems']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['2015-02-01']['file-systems']>['delete']>[1]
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
              ReturnType<(typeof client)['2015-02-01']['file-systems']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2015-02-01']['file-systems']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2015-02-01']
          ['file-systems'](params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20150201FileSystemsFileSystemIdPolicyKey(
  params: Parameters<(typeof client)['2015-02-01']['file-systems']>[0],
) {
  return ['2015-02-01', '/2015-02-01/file-systems/{FileSystemId}/policy', params] as const
}

export function useGet20150201FileSystemsFileSystemIdPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-02-01']['file-systems']>['policy']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2015-02-01']['file-systems']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2015-02-01']['file-systems']>['policy']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2015-02-01']['file-systems']>['policy']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20150201FileSystemsFileSystemIdPolicyKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2015-02-01']['file-systems']>['policy']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2015-02-01']
          ['file-systems'](params)
          .policy.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20150201FileSystemsFileSystemIdPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-02-01']['file-systems']>['policy']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2015-02-01']['file-systems']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2015-02-01']['file-systems']>['policy']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2015-02-01']['file-systems']>['policy']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20150201FileSystemsFileSystemIdPolicyKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2015-02-01']['file-systems']>['policy']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2015-02-01']
          ['file-systems'](params)
          .policy.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPut20150201FileSystemsFileSystemIdPolicyKey() {
  return ['2015-02-01', '/2015-02-01/file-systems/{FileSystemId}/policy', 'PUT'] as const
}

export function usePut20150201FileSystemsFileSystemIdPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-02-01']['file-systems']>['policy']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2015-02-01']['file-systems']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2015-02-01']['file-systems']>['policy']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2015-02-01']['file-systems']>['policy']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2015-02-01']['file-systems']>['policy']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPut20150201FileSystemsFileSystemIdPolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2015-02-01']['file-systems']>['policy']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2015-02-01']['file-systems']>['policy']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2015-02-01']['file-systems']>['policy']['put']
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
              ReturnType<(typeof client)['2015-02-01']['file-systems']>['policy']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2015-02-01']['file-systems']>['policy']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2015-02-01']
          ['file-systems'](params)
          .policy.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDelete20150201FileSystemsFileSystemIdPolicyKey() {
  return ['2015-02-01', '/2015-02-01/file-systems/{FileSystemId}/policy', 'DELETE'] as const
}

export function useDelete20150201FileSystemsFileSystemIdPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-02-01']['file-systems']>['policy']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2015-02-01']['file-systems']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2015-02-01']['file-systems']>['policy']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['2015-02-01']['file-systems']>['policy']['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2015-02-01']['file-systems']>['policy']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete20150201FileSystemsFileSystemIdPolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['2015-02-01']['file-systems']>['policy']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['2015-02-01']['file-systems']>['policy']['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2015-02-01']['file-systems']>['policy']['delete']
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
              ReturnType<(typeof client)['2015-02-01']['file-systems']>['policy']['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2015-02-01']['file-systems']>['policy']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2015-02-01']
          ['file-systems'](params)
          .policy.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDelete20150201MountTargetsMountTargetIdKey() {
  return ['2015-02-01', '/2015-02-01/mount-targets/{MountTargetId}', 'DELETE'] as const
}

export function useDelete20150201MountTargetsMountTargetId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-02-01']['mount-targets']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2015-02-01']['mount-targets']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2015-02-01']['mount-targets']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['2015-02-01']['mount-targets']>['delete']>[0]
        options?: Parameters<
          ReturnType<(typeof client)['2015-02-01']['mount-targets']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete20150201MountTargetsMountTargetIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2015-02-01']['mount-targets']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['2015-02-01']['mount-targets']>['delete']>[0]
        options?: Parameters<
          ReturnType<(typeof client)['2015-02-01']['mount-targets']>['delete']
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
              ReturnType<(typeof client)['2015-02-01']['mount-targets']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2015-02-01']['mount-targets']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2015-02-01']
          ['mount-targets'](params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost20150201DeleteTagsFileSystemIdKey() {
  return ['2015-02-01', '/2015-02-01/delete-tags/{FileSystemId}', 'POST'] as const
}

export function usePost20150201DeleteTagsFileSystemId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2015-02-01']['delete-tags']>['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2015-02-01']['delete-tags']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2015-02-01']['delete-tags']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2015-02-01']['delete-tags']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['2015-02-01']['delete-tags']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20150201DeleteTagsFileSystemIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2015-02-01']['delete-tags']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2015-02-01']['delete-tags']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['2015-02-01']['delete-tags']>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['2015-02-01']['delete-tags']>['post']>[0]
            options?: Parameters<
              ReturnType<(typeof client)['2015-02-01']['delete-tags']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2015-02-01']
          ['delete-tags'](params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20150201AccountPreferencesKey() {
  return ['2015-02-01', '/2015-02-01/account-preferences'] as const
}

export function useGet20150201AccountPreferences<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2015-02-01']['account-preferences']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2015-02-01']['account-preferences']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2015-02-01']['account-preferences']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20150201AccountPreferencesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['2015-02-01']['account-preferences']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2015-02-01']['account-preferences'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20150201AccountPreferences<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2015-02-01']['account-preferences']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2015-02-01']['account-preferences']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['2015-02-01']['account-preferences']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20150201AccountPreferencesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['2015-02-01']['account-preferences']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2015-02-01']['account-preferences'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPut20150201AccountPreferencesKey() {
  return ['2015-02-01', '/2015-02-01/account-preferences', 'PUT'] as const
}

export function usePut20150201AccountPreferences<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2015-02-01']['account-preferences']['put']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2015-02-01']['account-preferences']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['2015-02-01']['account-preferences']['put']>[0]
      options?: Parameters<(typeof client)['2015-02-01']['account-preferences']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPut20150201AccountPreferencesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['2015-02-01']['account-preferences']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['2015-02-01']['account-preferences']['put']>[0]
        options?: Parameters<(typeof client)['2015-02-01']['account-preferences']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['2015-02-01']['account-preferences']['put']>[0]
            options?: Parameters<(typeof client)['2015-02-01']['account-preferences']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['2015-02-01']['account-preferences'].put(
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

export function getGet20150201FileSystemsFileSystemIdBackupPolicyKey(
  params: Parameters<(typeof client)['2015-02-01']['file-systems']>[0],
) {
  return ['2015-02-01', '/2015-02-01/file-systems/{FileSystemId}/backup-policy', params] as const
}

export function useGet20150201FileSystemsFileSystemIdBackupPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-02-01']['file-systems']>['backup-policy']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2015-02-01']['file-systems']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2015-02-01']['file-systems']>['backup-policy']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2015-02-01']['file-systems']>['backup-policy']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20150201FileSystemsFileSystemIdBackupPolicyKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2015-02-01']['file-systems']>['backup-policy']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2015-02-01']
          ['file-systems'](params)
          ['backup-policy'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20150201FileSystemsFileSystemIdBackupPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-02-01']['file-systems']>['backup-policy']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2015-02-01']['file-systems']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2015-02-01']['file-systems']>['backup-policy']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2015-02-01']['file-systems']>['backup-policy']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20150201FileSystemsFileSystemIdBackupPolicyKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2015-02-01']['file-systems']>['backup-policy']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2015-02-01']
          ['file-systems'](params)
          ['backup-policy'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPut20150201FileSystemsFileSystemIdBackupPolicyKey() {
  return ['2015-02-01', '/2015-02-01/file-systems/{FileSystemId}/backup-policy', 'PUT'] as const
}

export function usePut20150201FileSystemsFileSystemIdBackupPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-02-01']['file-systems']>['backup-policy']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2015-02-01']['file-systems']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2015-02-01']['file-systems']>['backup-policy']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2015-02-01']['file-systems']>['backup-policy']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2015-02-01']['file-systems']>['backup-policy']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPut20150201FileSystemsFileSystemIdBackupPolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2015-02-01']['file-systems']>['backup-policy']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2015-02-01']['file-systems']>['backup-policy']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2015-02-01']['file-systems']>['backup-policy']['put']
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
              ReturnType<(typeof client)['2015-02-01']['file-systems']>['backup-policy']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2015-02-01']['file-systems']>['backup-policy']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2015-02-01']
          ['file-systems'](params)
          ['backup-policy'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20150201FileSystemsFileSystemIdLifecycleConfigurationKey(
  params: Parameters<(typeof client)['2015-02-01']['file-systems']>[0],
) {
  return [
    '2015-02-01',
    '/2015-02-01/file-systems/{FileSystemId}/lifecycle-configuration',
    params,
  ] as const
}

export function useGet20150201FileSystemsFileSystemIdLifecycleConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2015-02-01']['file-systems']>['lifecycle-configuration']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2015-02-01']['file-systems']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2015-02-01']['file-systems']
            >['lifecycle-configuration']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2015-02-01']['file-systems']>['lifecycle-configuration']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20150201FileSystemsFileSystemIdLifecycleConfigurationKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2015-02-01']['file-systems']
            >['lifecycle-configuration']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2015-02-01']
          ['file-systems'](params)
          ['lifecycle-configuration'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20150201FileSystemsFileSystemIdLifecycleConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2015-02-01']['file-systems']>['lifecycle-configuration']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2015-02-01']['file-systems']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2015-02-01']['file-systems']
            >['lifecycle-configuration']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2015-02-01']['file-systems']>['lifecycle-configuration']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20150201FileSystemsFileSystemIdLifecycleConfigurationKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2015-02-01']['file-systems']
            >['lifecycle-configuration']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2015-02-01']
          ['file-systems'](params)
          ['lifecycle-configuration'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPut20150201FileSystemsFileSystemIdLifecycleConfigurationKey() {
  return [
    '2015-02-01',
    '/2015-02-01/file-systems/{FileSystemId}/lifecycle-configuration',
    'PUT',
  ] as const
}

export function usePut20150201FileSystemsFileSystemIdLifecycleConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2015-02-01']['file-systems']>['lifecycle-configuration']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2015-02-01']['file-systems']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2015-02-01']['file-systems']
            >['lifecycle-configuration']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client)['2015-02-01']['file-systems']
          >['lifecycle-configuration']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client)['2015-02-01']['file-systems']
          >['lifecycle-configuration']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPut20150201FileSystemsFileSystemIdLifecycleConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client)['2015-02-01']['file-systems']
            >['lifecycle-configuration']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client)['2015-02-01']['file-systems']
          >['lifecycle-configuration']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client)['2015-02-01']['file-systems']
          >['lifecycle-configuration']['put']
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
                (typeof client)['2015-02-01']['file-systems']
              >['lifecycle-configuration']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client)['2015-02-01']['file-systems']
              >['lifecycle-configuration']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2015-02-01']
          ['file-systems'](params)
          ['lifecycle-configuration'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20150201MountTargetsMountTargetIdSecurityGroupsKey(
  params: Parameters<(typeof client)['2015-02-01']['mount-targets']>[0],
) {
  return [
    '2015-02-01',
    '/2015-02-01/mount-targets/{MountTargetId}/security-groups',
    params,
  ] as const
}

export function useGet20150201MountTargetsMountTargetIdSecurityGroups<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2015-02-01']['mount-targets']>['security-groups']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2015-02-01']['mount-targets']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2015-02-01']['mount-targets']>['security-groups']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2015-02-01']['mount-targets']>['security-groups']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20150201MountTargetsMountTargetIdSecurityGroupsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2015-02-01']['mount-targets']>['security-groups']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2015-02-01']
          ['mount-targets'](params)
          ['security-groups'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20150201MountTargetsMountTargetIdSecurityGroups<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2015-02-01']['mount-targets']>['security-groups']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2015-02-01']['mount-targets']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2015-02-01']['mount-targets']>['security-groups']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['2015-02-01']['mount-targets']>['security-groups']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20150201MountTargetsMountTargetIdSecurityGroupsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2015-02-01']['mount-targets']>['security-groups']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2015-02-01']
          ['mount-targets'](params)
          ['security-groups'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPut20150201MountTargetsMountTargetIdSecurityGroupsKey() {
  return ['2015-02-01', '/2015-02-01/mount-targets/{MountTargetId}/security-groups', 'PUT'] as const
}

export function usePut20150201MountTargetsMountTargetIdSecurityGroups<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2015-02-01']['mount-targets']>['security-groups']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2015-02-01']['mount-targets']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2015-02-01']['mount-targets']>['security-groups']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2015-02-01']['mount-targets']>['security-groups']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2015-02-01']['mount-targets']>['security-groups']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPut20150201MountTargetsMountTargetIdSecurityGroupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['2015-02-01']['mount-targets']>['security-groups']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['2015-02-01']['mount-targets']>['security-groups']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['2015-02-01']['mount-targets']>['security-groups']['put']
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
              ReturnType<(typeof client)['2015-02-01']['mount-targets']>['security-groups']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2015-02-01']['mount-targets']>['security-groups']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2015-02-01']
          ['mount-targets'](params)
          ['security-groups'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet20150201FileSystemsReplicationConfigurationsKey(
  options?: Parameters<
    (typeof client)['2015-02-01']['file-systems']['replication-configurations']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2015-02-01', '/2015-02-01/file-systems/replication-configurations', keyArgs] as const
}

export function useGet20150201FileSystemsReplicationConfigurations<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2015-02-01']['file-systems']['replication-configurations']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['2015-02-01']['file-systems']['replication-configurations']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client)['2015-02-01']['file-systems']['replication-configurations']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20150201FileSystemsReplicationConfigurationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['2015-02-01']['file-systems']['replication-configurations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['2015-02-01']['file-systems']['replication-configurations'].get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20150201FileSystemsReplicationConfigurations<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2015-02-01']['file-systems']['replication-configurations']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['2015-02-01']['file-systems']['replication-configurations']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client)['2015-02-01']['file-systems']['replication-configurations']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20150201FileSystemsReplicationConfigurationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['2015-02-01']['file-systems']['replication-configurations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['2015-02-01']['file-systems']['replication-configurations'].get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet20150201TagsFileSystemIdIndexKey(
  params: Parameters<(typeof client)['2015-02-01']['tags']>[0],
  options?: Parameters<ReturnType<(typeof client)['2015-02-01']['tags']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2015-02-01', '/2015-02-01/tags/{FileSystemId}/', params, keyArgs] as const
}

export function useGet20150201TagsFileSystemIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2015-02-01']['tags']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2015-02-01']['tags']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2015-02-01']['tags']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2015-02-01']['tags']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20150201TagsFileSystemIdIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2015-02-01']['tags']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2015-02-01'].tags(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20150201TagsFileSystemIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2015-02-01']['tags']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2015-02-01']['tags']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2015-02-01']['tags']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2015-02-01']['tags']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20150201TagsFileSystemIdIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2015-02-01']['tags']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2015-02-01'].tags(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet20150201ResourceTagsResourceIdKey(
  params: Parameters<(typeof client)['2015-02-01']['resource-tags']>[0],
  options?: Parameters<ReturnType<(typeof client)['2015-02-01']['resource-tags']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2015-02-01', '/2015-02-01/resource-tags/{ResourceId}', params, keyArgs] as const
}

export function useGet20150201ResourceTagsResourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2015-02-01']['resource-tags']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2015-02-01']['resource-tags']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2015-02-01']['resource-tags']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2015-02-01']['resource-tags']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20150201ResourceTagsResourceIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2015-02-01']['resource-tags']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2015-02-01']
          ['resource-tags'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20150201ResourceTagsResourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2015-02-01']['resource-tags']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2015-02-01']['resource-tags']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2015-02-01']['resource-tags']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2015-02-01']['resource-tags']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20150201ResourceTagsResourceIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2015-02-01']['resource-tags']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2015-02-01']
          ['resource-tags'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost20150201ResourceTagsResourceIdKey() {
  return ['2015-02-01', '/2015-02-01/resource-tags/{ResourceId}', 'POST'] as const
}

export function usePost20150201ResourceTagsResourceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-02-01']['resource-tags']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2015-02-01']['resource-tags']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2015-02-01']['resource-tags']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2015-02-01']['resource-tags']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['2015-02-01']['resource-tags']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20150201ResourceTagsResourceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2015-02-01']['resource-tags']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['2015-02-01']['resource-tags']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['2015-02-01']['resource-tags']>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['2015-02-01']['resource-tags']>['post']>[0]
            options?: Parameters<
              ReturnType<(typeof client)['2015-02-01']['resource-tags']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2015-02-01']
          ['resource-tags'](params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
