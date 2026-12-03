import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function get_20150201Key() {
  return ['2015-02-01'] as const
}

export function get20150201AccessPointsQueryKey(
  options?: Parameters<(typeof client)['2015-02-01']['access-points']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2015-02-01', '/2015-02-01/access-points', keyArgs] as const
}

export function get20150201AccessPointsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2015-02-01']['access-points']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2015-02-01']['access-points']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['2015-02-01']['access-points']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2015-02-01']['access-points']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20150201AccessPointsQueryKey>
  >({
    queryKey: get20150201AccessPointsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2015-02-01']['access-points'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function create20150201AccessPoints<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2015-02-01']['access-points']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2015-02-01']['access-points']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['2015-02-01']['access-points']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof get20150201AccessPointsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2015-02-01']['access-points']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...get20150201AccessPointsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPost20150201AccessPointsMutationKey() {
  return ['2015-02-01', '/2015-02-01/access-points', 'POST'] as const
}

export function getPost20150201AccessPointsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2015-02-01']['access-points']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2015-02-01']['access-points']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['2015-02-01']['access-points']['post']>[0]
      options?: Parameters<(typeof client)['2015-02-01']['access-points']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20150201AccessPointsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2015-02-01']['access-points'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPost20150201AccessPoints<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2015-02-01']['access-points']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['2015-02-01']['access-points']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['2015-02-01']['access-points']['post']>[0]
            options?: Parameters<(typeof client)['2015-02-01']['access-points']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPost20150201AccessPointsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function get20150201FileSystemsQueryKey(
  options?: Parameters<(typeof client)['2015-02-01']['file-systems']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2015-02-01', '/2015-02-01/file-systems', keyArgs] as const
}

export function get20150201FileSystemsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2015-02-01']['file-systems']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2015-02-01']['file-systems']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['2015-02-01']['file-systems']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2015-02-01']['file-systems']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20150201FileSystemsQueryKey>
  >({
    queryKey: get20150201FileSystemsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2015-02-01']['file-systems'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function create20150201FileSystems<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2015-02-01']['file-systems']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2015-02-01']['file-systems']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['2015-02-01']['file-systems']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof get20150201FileSystemsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2015-02-01']['file-systems']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...get20150201FileSystemsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPost20150201FileSystemsMutationKey() {
  return ['2015-02-01', '/2015-02-01/file-systems', 'POST'] as const
}

export function getPost20150201FileSystemsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2015-02-01']['file-systems']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2015-02-01']['file-systems']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['2015-02-01']['file-systems']['post']>[0]
      options?: Parameters<(typeof client)['2015-02-01']['file-systems']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20150201FileSystemsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2015-02-01']['file-systems'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPost20150201FileSystems<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2015-02-01']['file-systems']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['2015-02-01']['file-systems']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['2015-02-01']['file-systems']['post']>[0]
            options?: Parameters<(typeof client)['2015-02-01']['file-systems']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPost20150201FileSystemsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function get20150201MountTargetsQueryKey(
  options?: Parameters<(typeof client)['2015-02-01']['mount-targets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2015-02-01', '/2015-02-01/mount-targets', keyArgs] as const
}

export function get20150201MountTargetsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2015-02-01']['mount-targets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2015-02-01']['mount-targets']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['2015-02-01']['mount-targets']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2015-02-01']['mount-targets']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20150201MountTargetsQueryKey>
  >({
    queryKey: get20150201MountTargetsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2015-02-01']['mount-targets'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function create20150201MountTargets<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2015-02-01']['mount-targets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2015-02-01']['mount-targets']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['2015-02-01']['mount-targets']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof get20150201MountTargetsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2015-02-01']['mount-targets']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...get20150201MountTargetsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPost20150201MountTargetsMutationKey() {
  return ['2015-02-01', '/2015-02-01/mount-targets', 'POST'] as const
}

export function getPost20150201MountTargetsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2015-02-01']['mount-targets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2015-02-01']['mount-targets']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['2015-02-01']['mount-targets']['post']>[0]
      options?: Parameters<(typeof client)['2015-02-01']['mount-targets']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20150201MountTargetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2015-02-01']['mount-targets'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPost20150201MountTargets<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2015-02-01']['mount-targets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['2015-02-01']['mount-targets']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['2015-02-01']['mount-targets']['post']>[0]
            options?: Parameters<(typeof client)['2015-02-01']['mount-targets']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPost20150201MountTargetsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPost20150201FileSystemsSourceFileSystemIdReplicationConfigurationMutationKey() {
  return [
    '2015-02-01',
    '/2015-02-01/file-systems/{SourceFileSystemId}/replication-configuration',
    'POST',
  ] as const
}

export function getPost20150201FileSystemsSourceFileSystemIdReplicationConfigurationMutationOptions<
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
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2015-02-01']['file-systems']>[0]) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPost20150201FileSystemsSourceFileSystemIdReplicationConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2015-02-01']
        ['file-systems'](params)
        ['replication-configuration'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPost20150201FileSystemsSourceFileSystemIdReplicationConfiguration<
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
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['2015-02-01']['file-systems']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPost20150201FileSystemsSourceFileSystemIdReplicationConfigurationMutationOptions<
        TError,
        TOnMutateResult
      >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDelete20150201FileSystemsSourceFileSystemIdReplicationConfigurationMutationKey() {
  return [
    '2015-02-01',
    '/2015-02-01/file-systems/{SourceFileSystemId}/replication-configuration',
    'DELETE',
  ] as const
}

export function getDelete20150201FileSystemsSourceFileSystemIdReplicationConfigurationMutationOptions<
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
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2015-02-01']['file-systems']>[0]) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getDelete20150201FileSystemsSourceFileSystemIdReplicationConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2015-02-01']
        ['file-systems'](params)
        ['replication-configuration'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDelete20150201FileSystemsSourceFileSystemIdReplicationConfiguration<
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
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['2015-02-01']['file-systems']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getDelete20150201FileSystemsSourceFileSystemIdReplicationConfigurationMutationOptions<
        TError,
        TOnMutateResult
      >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPost20150201CreateTagsFileSystemIdMutationKey() {
  return ['2015-02-01', '/2015-02-01/create-tags/{FileSystemId}', 'POST'] as const
}

export function getPost20150201CreateTagsFileSystemIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2015-02-01']['create-tags']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2015-02-01']['create-tags']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2015-02-01']['create-tags']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['2015-02-01']['create-tags']>['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['2015-02-01']['create-tags']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20150201CreateTagsFileSystemIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2015-02-01']['create-tags'](params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPost20150201CreateTagsFileSystemId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2015-02-01']['create-tags']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['2015-02-01']['create-tags']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['2015-02-01']['create-tags']>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['2015-02-01']['create-tags']>['post']>[0]
            options?: Parameters<
              ReturnType<(typeof client)['2015-02-01']['create-tags']>['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPost20150201CreateTagsFileSystemIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDelete20150201AccessPointsAccessPointIdMutationKey() {
  return ['2015-02-01', '/2015-02-01/access-points/{AccessPointId}', 'DELETE'] as const
}

export function getDelete20150201AccessPointsAccessPointIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-02-01']['access-points']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2015-02-01']['access-points']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2015-02-01']['access-points']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['2015-02-01']['access-points']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['2015-02-01']['access-points']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete20150201AccessPointsAccessPointIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2015-02-01']
        ['access-points'](params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDelete20150201AccessPointsAccessPointId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-02-01']['access-points']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['2015-02-01']['access-points']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['2015-02-01']['access-points']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client)['2015-02-01']['access-points']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2015-02-01']['access-points']>['delete']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDelete20150201AccessPointsAccessPointIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPut20150201FileSystemsFileSystemIdMutationKey() {
  return ['2015-02-01', '/2015-02-01/file-systems/{FileSystemId}', 'PUT'] as const
}

export function getPut20150201FileSystemsFileSystemIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2015-02-01']['file-systems']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2015-02-01']['file-systems']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2015-02-01']['file-systems']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['2015-02-01']['file-systems']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['2015-02-01']['file-systems']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPut20150201FileSystemsFileSystemIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2015-02-01']['file-systems'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPut20150201FileSystemsFileSystemId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2015-02-01']['file-systems']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['2015-02-01']['file-systems']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['2015-02-01']['file-systems']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['2015-02-01']['file-systems']>['put']>[0]
            options?: Parameters<
              ReturnType<(typeof client)['2015-02-01']['file-systems']>['put']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPut20150201FileSystemsFileSystemIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDelete20150201FileSystemsFileSystemIdMutationKey() {
  return ['2015-02-01', '/2015-02-01/file-systems/{FileSystemId}', 'DELETE'] as const
}

export function getDelete20150201FileSystemsFileSystemIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-02-01']['file-systems']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2015-02-01']['file-systems']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2015-02-01']['file-systems']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['2015-02-01']['file-systems']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['2015-02-01']['file-systems']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete20150201FileSystemsFileSystemIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2015-02-01']
        ['file-systems'](params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDelete20150201FileSystemsFileSystemId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-02-01']['file-systems']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['2015-02-01']['file-systems']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['2015-02-01']['file-systems']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client)['2015-02-01']['file-systems']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2015-02-01']['file-systems']>['delete']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDelete20150201FileSystemsFileSystemIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function get20150201FileSystemsFileSystemIdPolicyQueryKey(
  params: Parameters<(typeof client)['2015-02-01']['file-systems']>[0],
) {
  return ['2015-02-01', '/2015-02-01/file-systems/{FileSystemId}/policy', params] as const
}

export function get20150201FileSystemsFileSystemIdPolicyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2015-02-01']['file-systems']>['policy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-02-01']['file-systems']>['policy']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2015-02-01']['file-systems']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2015-02-01']['file-systems']>['policy']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['2015-02-01']['file-systems']>['policy']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20150201FileSystemsFileSystemIdPolicyQueryKey>
  >({
    queryKey: get20150201FileSystemsFileSystemIdPolicyQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2015-02-01']
        ['file-systems'](params)
        .policy.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function create20150201FileSystemsFileSystemIdPolicy<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2015-02-01']['file-systems']>['policy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-02-01']['file-systems']>['policy']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['2015-02-01']['file-systems']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['2015-02-01']['file-systems']>['policy']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof get20150201FileSystemsFileSystemIdPolicyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2015-02-01']['file-systems']>['policy']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...get20150201FileSystemsFileSystemIdPolicyQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPut20150201FileSystemsFileSystemIdPolicyMutationKey() {
  return ['2015-02-01', '/2015-02-01/file-systems/{FileSystemId}/policy', 'PUT'] as const
}

export function getPut20150201FileSystemsFileSystemIdPolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-02-01']['file-systems']>['policy']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2015-02-01']['file-systems']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['2015-02-01']['file-systems']>['policy']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['2015-02-01']['file-systems']>['policy']['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2015-02-01']['file-systems']>['policy']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPut20150201FileSystemsFileSystemIdPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2015-02-01']
        ['file-systems'](params)
        .policy.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPut20150201FileSystemsFileSystemIdPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-02-01']['file-systems']>['policy']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['2015-02-01']['file-systems']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['2015-02-01']['file-systems']>['policy']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client)['2015-02-01']['file-systems']>['policy']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2015-02-01']['file-systems']>['policy']['put']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPut20150201FileSystemsFileSystemIdPolicyMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDelete20150201FileSystemsFileSystemIdPolicyMutationKey() {
  return ['2015-02-01', '/2015-02-01/file-systems/{FileSystemId}/policy', 'DELETE'] as const
}

export function getDelete20150201FileSystemsFileSystemIdPolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-02-01']['file-systems']>['policy']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2015-02-01']['file-systems']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['2015-02-01']['file-systems']>['policy']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['2015-02-01']['file-systems']>['policy']['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2015-02-01']['file-systems']>['policy']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete20150201FileSystemsFileSystemIdPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2015-02-01']
        ['file-systems'](params)
        .policy.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDelete20150201FileSystemsFileSystemIdPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-02-01']['file-systems']>['policy']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['2015-02-01']['file-systems']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['2015-02-01']['file-systems']>['policy']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client)['2015-02-01']['file-systems']>['policy']['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2015-02-01']['file-systems']>['policy']['delete']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDelete20150201FileSystemsFileSystemIdPolicyMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDelete20150201MountTargetsMountTargetIdMutationKey() {
  return ['2015-02-01', '/2015-02-01/mount-targets/{MountTargetId}', 'DELETE'] as const
}

export function getDelete20150201MountTargetsMountTargetIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-02-01']['mount-targets']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2015-02-01']['mount-targets']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2015-02-01']['mount-targets']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['2015-02-01']['mount-targets']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['2015-02-01']['mount-targets']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete20150201MountTargetsMountTargetIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2015-02-01']
        ['mount-targets'](params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDelete20150201MountTargetsMountTargetId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-02-01']['mount-targets']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['2015-02-01']['mount-targets']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['2015-02-01']['mount-targets']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client)['2015-02-01']['mount-targets']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2015-02-01']['mount-targets']>['delete']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDelete20150201MountTargetsMountTargetIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPost20150201DeleteTagsFileSystemIdMutationKey() {
  return ['2015-02-01', '/2015-02-01/delete-tags/{FileSystemId}', 'POST'] as const
}

export function getPost20150201DeleteTagsFileSystemIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2015-02-01']['delete-tags']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2015-02-01']['delete-tags']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2015-02-01']['delete-tags']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['2015-02-01']['delete-tags']>['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['2015-02-01']['delete-tags']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20150201DeleteTagsFileSystemIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2015-02-01']['delete-tags'](params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPost20150201DeleteTagsFileSystemId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2015-02-01']['delete-tags']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['2015-02-01']['delete-tags']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['2015-02-01']['delete-tags']>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['2015-02-01']['delete-tags']>['post']>[0]
            options?: Parameters<
              ReturnType<(typeof client)['2015-02-01']['delete-tags']>['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPost20150201DeleteTagsFileSystemIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function get20150201AccountPreferencesQueryKey() {
  return ['2015-02-01', '/2015-02-01/account-preferences'] as const
}

export function get20150201AccountPreferencesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2015-02-01']['account-preferences']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2015-02-01']['account-preferences']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['2015-02-01']['account-preferences']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2015-02-01']['account-preferences']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20150201AccountPreferencesQueryKey>
  >({
    queryKey: get20150201AccountPreferencesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2015-02-01']['account-preferences'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function create20150201AccountPreferences<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2015-02-01']['account-preferences']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2015-02-01']['account-preferences']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['2015-02-01']['account-preferences']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof get20150201AccountPreferencesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2015-02-01']['account-preferences']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...get20150201AccountPreferencesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPut20150201AccountPreferencesMutationKey() {
  return ['2015-02-01', '/2015-02-01/account-preferences', 'PUT'] as const
}

export function getPut20150201AccountPreferencesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2015-02-01']['account-preferences']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2015-02-01']['account-preferences']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['2015-02-01']['account-preferences']['put']>[0]
      options?: Parameters<(typeof client)['2015-02-01']['account-preferences']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPut20150201AccountPreferencesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2015-02-01']['account-preferences'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPut20150201AccountPreferences<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2015-02-01']['account-preferences']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['2015-02-01']['account-preferences']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['2015-02-01']['account-preferences']['put']>[0]
            options?: Parameters<(typeof client)['2015-02-01']['account-preferences']['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPut20150201AccountPreferencesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function get20150201FileSystemsFileSystemIdBackupPolicyQueryKey(
  params: Parameters<(typeof client)['2015-02-01']['file-systems']>[0],
) {
  return ['2015-02-01', '/2015-02-01/file-systems/{FileSystemId}/backup-policy', params] as const
}

export function get20150201FileSystemsFileSystemIdBackupPolicyQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-02-01']['file-systems']>['backup-policy']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-02-01']['file-systems']>['backup-policy']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2015-02-01']['file-systems']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2015-02-01']['file-systems']>['backup-policy']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['2015-02-01']['file-systems']>['backup-policy']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20150201FileSystemsFileSystemIdBackupPolicyQueryKey>
  >({
    queryKey: get20150201FileSystemsFileSystemIdBackupPolicyQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2015-02-01']
        ['file-systems'](params)
        ['backup-policy'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function create20150201FileSystemsFileSystemIdBackupPolicy<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-02-01']['file-systems']>['backup-policy']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-02-01']['file-systems']>['backup-policy']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['2015-02-01']['file-systems']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['2015-02-01']['file-systems']>['backup-policy']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof get20150201FileSystemsFileSystemIdBackupPolicyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2015-02-01']['file-systems']>['backup-policy']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...get20150201FileSystemsFileSystemIdBackupPolicyQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPut20150201FileSystemsFileSystemIdBackupPolicyMutationKey() {
  return ['2015-02-01', '/2015-02-01/file-systems/{FileSystemId}/backup-policy', 'PUT'] as const
}

export function getPut20150201FileSystemsFileSystemIdBackupPolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-02-01']['file-systems']>['backup-policy']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2015-02-01']['file-systems']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['2015-02-01']['file-systems']>['backup-policy']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['2015-02-01']['file-systems']>['backup-policy']['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2015-02-01']['file-systems']>['backup-policy']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPut20150201FileSystemsFileSystemIdBackupPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2015-02-01']
        ['file-systems'](params)
        ['backup-policy'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPut20150201FileSystemsFileSystemIdBackupPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-02-01']['file-systems']>['backup-policy']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['2015-02-01']['file-systems']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['2015-02-01']['file-systems']>['backup-policy']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client)['2015-02-01']['file-systems']>['backup-policy']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2015-02-01']['file-systems']>['backup-policy']['put']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPut20150201FileSystemsFileSystemIdBackupPolicyMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function get20150201FileSystemsFileSystemIdLifecycleConfigurationQueryKey(
  params: Parameters<(typeof client)['2015-02-01']['file-systems']>[0],
) {
  return [
    '2015-02-01',
    '/2015-02-01/file-systems/{FileSystemId}/lifecycle-configuration',
    params,
  ] as const
}

export function get20150201FileSystemsFileSystemIdLifecycleConfigurationQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2015-02-01']['file-systems']>['lifecycle-configuration']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<(typeof client)['2015-02-01']['file-systems']>['lifecycle-configuration']['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<typeof get20150201FileSystemsFileSystemIdLifecycleConfigurationQueryKey>
  >({
    queryKey: get20150201FileSystemsFileSystemIdLifecycleConfigurationQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2015-02-01']
        ['file-systems'](params)
        ['lifecycle-configuration'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function create20150201FileSystemsFileSystemIdLifecycleConfiguration<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2015-02-01']['file-systems']>['lifecycle-configuration']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2015-02-01']['file-systems']>['lifecycle-configuration']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['2015-02-01']['file-systems']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          TError,
          TData,
          ReturnType<typeof get20150201FileSystemsFileSystemIdLifecycleConfigurationQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2015-02-01']['file-systems']>['lifecycle-configuration']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...get20150201FileSystemsFileSystemIdLifecycleConfigurationQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPut20150201FileSystemsFileSystemIdLifecycleConfigurationMutationKey() {
  return [
    '2015-02-01',
    '/2015-02-01/file-systems/{FileSystemId}/lifecycle-configuration',
    'PUT',
  ] as const
}

export function getPut20150201FileSystemsFileSystemIdLifecycleConfigurationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2015-02-01']['file-systems']>['lifecycle-configuration']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2015-02-01']['file-systems']>[0]) {
  return mutationOptions<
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
    {
      body: Parameters<
        ReturnType<(typeof client)['2015-02-01']['file-systems']>['lifecycle-configuration']['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2015-02-01']['file-systems']>['lifecycle-configuration']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPut20150201FileSystemsFileSystemIdLifecycleConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2015-02-01']
        ['file-systems'](params)
        ['lifecycle-configuration'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPut20150201FileSystemsFileSystemIdLifecycleConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2015-02-01']['file-systems']>['lifecycle-configuration']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['2015-02-01']['file-systems']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPut20150201FileSystemsFileSystemIdLifecycleConfigurationMutationOptions<
        TError,
        TOnMutateResult
      >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function get20150201MountTargetsMountTargetIdSecurityGroupsQueryKey(
  params: Parameters<(typeof client)['2015-02-01']['mount-targets']>[0],
) {
  return [
    '2015-02-01',
    '/2015-02-01/mount-targets/{MountTargetId}/security-groups',
    params,
  ] as const
}

export function get20150201MountTargetsMountTargetIdSecurityGroupsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2015-02-01']['mount-targets']>['security-groups']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<(typeof client)['2015-02-01']['mount-targets']>['security-groups']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['2015-02-01']['mount-targets']>['security-groups']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20150201MountTargetsMountTargetIdSecurityGroupsQueryKey>
  >({
    queryKey: get20150201MountTargetsMountTargetIdSecurityGroupsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2015-02-01']
        ['mount-targets'](params)
        ['security-groups'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function create20150201MountTargetsMountTargetIdSecurityGroups<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2015-02-01']['mount-targets']>['security-groups']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2015-02-01']['mount-targets']>['security-groups']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['2015-02-01']['mount-targets']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['2015-02-01']['mount-targets']>['security-groups']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof get20150201MountTargetsMountTargetIdSecurityGroupsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2015-02-01']['mount-targets']>['security-groups']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...get20150201MountTargetsMountTargetIdSecurityGroupsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPut20150201MountTargetsMountTargetIdSecurityGroupsMutationKey() {
  return ['2015-02-01', '/2015-02-01/mount-targets/{MountTargetId}/security-groups', 'PUT'] as const
}

export function getPut20150201MountTargetsMountTargetIdSecurityGroupsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2015-02-01']['mount-targets']>['security-groups']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2015-02-01']['mount-targets']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['2015-02-01']['mount-targets']>['security-groups']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['2015-02-01']['mount-targets']>['security-groups']['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2015-02-01']['mount-targets']>['security-groups']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPut20150201MountTargetsMountTargetIdSecurityGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2015-02-01']
        ['mount-targets'](params)
        ['security-groups'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPut20150201MountTargetsMountTargetIdSecurityGroups<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2015-02-01']['mount-targets']>['security-groups']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['2015-02-01']['mount-targets']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['2015-02-01']['mount-targets']>['security-groups']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client)['2015-02-01']['mount-targets']>['security-groups']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['2015-02-01']['mount-targets']>['security-groups']['put']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPut20150201MountTargetsMountTargetIdSecurityGroupsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function get20150201FileSystemsReplicationConfigurationsQueryKey(
  options?: Parameters<
    (typeof client)['2015-02-01']['file-systems']['replication-configurations']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2015-02-01', '/2015-02-01/file-systems/replication-configurations', keyArgs] as const
}

export function get20150201FileSystemsReplicationConfigurationsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client)['2015-02-01']['file-systems']['replication-configurations']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2015-02-01']['file-systems']['replication-configurations']['get']>
    >['error'],
    null
  >,
>(
  options?: Parameters<
    (typeof client)['2015-02-01']['file-systems']['replication-configurations']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['2015-02-01']['file-systems']['replication-configurations']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20150201FileSystemsReplicationConfigurationsQueryKey>
  >({
    queryKey: get20150201FileSystemsReplicationConfigurationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2015-02-01']['file-systems'][
        'replication-configurations'
      ].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function create20150201FileSystemsReplicationConfigurations<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client)['2015-02-01']['file-systems']['replication-configurations']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2015-02-01']['file-systems']['replication-configurations']['get']>
    >['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['2015-02-01']['file-systems']['replication-configurations']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof get20150201FileSystemsReplicationConfigurationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client)['2015-02-01']['file-systems']['replication-configurations']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...get20150201FileSystemsReplicationConfigurationsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function get20150201TagsFileSystemIdIndexQueryKey(
  params: Parameters<(typeof client)['2015-02-01']['tags']>[0],
  options?: Parameters<ReturnType<(typeof client)['2015-02-01']['tags']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2015-02-01', '/2015-02-01/tags/{FileSystemId}/', params, keyArgs] as const
}

export function get20150201TagsFileSystemIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2015-02-01']['tags']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2015-02-01']['tags']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2015-02-01']['tags']>[0],
  options?: Parameters<ReturnType<(typeof client)['2015-02-01']['tags']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2015-02-01']['tags']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20150201TagsFileSystemIdIndexQueryKey>
  >({
    queryKey: get20150201TagsFileSystemIdIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2015-02-01']
        .tags(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function create20150201TagsFileSystemIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2015-02-01']['tags']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2015-02-01']['tags']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['2015-02-01']['tags']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['2015-02-01']['tags']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof get20150201TagsFileSystemIdIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2015-02-01']['tags']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...get20150201TagsFileSystemIdIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function get20150201ResourceTagsResourceIdQueryKey(
  params: Parameters<(typeof client)['2015-02-01']['resource-tags']>[0],
  options?: Parameters<ReturnType<(typeof client)['2015-02-01']['resource-tags']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2015-02-01', '/2015-02-01/resource-tags/{ResourceId}', params, keyArgs] as const
}

export function get20150201ResourceTagsResourceIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2015-02-01']['resource-tags']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2015-02-01']['resource-tags']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2015-02-01']['resource-tags']>[0],
  options?: Parameters<ReturnType<(typeof client)['2015-02-01']['resource-tags']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2015-02-01']['resource-tags']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20150201ResourceTagsResourceIdQueryKey>
  >({
    queryKey: get20150201ResourceTagsResourceIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2015-02-01']
        ['resource-tags'](params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function create20150201ResourceTagsResourceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2015-02-01']['resource-tags']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2015-02-01']['resource-tags']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['2015-02-01']['resource-tags']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['2015-02-01']['resource-tags']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof get20150201ResourceTagsResourceIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2015-02-01']['resource-tags']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...get20150201ResourceTagsResourceIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPost20150201ResourceTagsResourceIdMutationKey() {
  return ['2015-02-01', '/2015-02-01/resource-tags/{ResourceId}', 'POST'] as const
}

export function getPost20150201ResourceTagsResourceIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-02-01']['resource-tags']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2015-02-01']['resource-tags']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2015-02-01']['resource-tags']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['2015-02-01']['resource-tags']>['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['2015-02-01']['resource-tags']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20150201ResourceTagsResourceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2015-02-01']
        ['resource-tags'](params)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPost20150201ResourceTagsResourceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-02-01']['resource-tags']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['2015-02-01']['resource-tags']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['2015-02-01']['resource-tags']>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['2015-02-01']['resource-tags']>['post']>[0]
            options?: Parameters<
              ReturnType<(typeof client)['2015-02-01']['resource-tags']>['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPost20150201ResourceTagsResourceIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
