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

export function get_20150201Key() {
  return ['2015-02-01'] as const
}

export function get20150201AccessPointsQueryKey(
  options?: Parameters<(typeof client)['2015-02-01']['access-points']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2015-02-01', '/2015-02-01/access-points', keyArgs] as const
}

export function get20150201AccessPointsQueryOptions(
  options?: Parameters<(typeof client)['2015-02-01']['access-points']['get']>[0],
) {
  return {
    queryKey: get20150201AccessPointsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2015-02-01']['access-points'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function use20150201AccessPoints<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2015-02-01']['access-points']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2015-02-01']['access-points']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['2015-02-01']['access-points']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['2015-02-01']['access-points']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get20150201AccessPointsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2015-02-01']['access-points']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: get20150201AccessPointsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2015-02-01']['access-points'].get({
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

export function usePost20150201AccessPoints<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2015-02-01']['access-points']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost20150201AccessPointsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get20150201FileSystemsQueryKey(
  options?: Parameters<(typeof client)['2015-02-01']['file-systems']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2015-02-01', '/2015-02-01/file-systems', keyArgs] as const
}

export function get20150201FileSystemsQueryOptions(
  options?: Parameters<(typeof client)['2015-02-01']['file-systems']['get']>[0],
) {
  return {
    queryKey: get20150201FileSystemsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2015-02-01']['file-systems'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function use20150201FileSystems<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2015-02-01']['file-systems']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2015-02-01']['file-systems']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['2015-02-01']['file-systems']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['2015-02-01']['file-systems']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get20150201FileSystemsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2015-02-01']['file-systems']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: get20150201FileSystemsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2015-02-01']['file-systems'].get({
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

export function usePost20150201FileSystems<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2015-02-01']['file-systems']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost20150201FileSystemsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get20150201MountTargetsQueryKey(
  options?: Parameters<(typeof client)['2015-02-01']['mount-targets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2015-02-01', '/2015-02-01/mount-targets', keyArgs] as const
}

export function get20150201MountTargetsQueryOptions(
  options?: Parameters<(typeof client)['2015-02-01']['mount-targets']['get']>[0],
) {
  return {
    queryKey: get20150201MountTargetsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2015-02-01']['mount-targets'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function use20150201MountTargets<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2015-02-01']['mount-targets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2015-02-01']['mount-targets']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['2015-02-01']['mount-targets']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['2015-02-01']['mount-targets']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get20150201MountTargetsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2015-02-01']['mount-targets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: get20150201MountTargetsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2015-02-01']['mount-targets'].get({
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

export function usePost20150201MountTargets<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2015-02-01']['mount-targets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost20150201MountTargetsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<(typeof client)['2015-02-01']['file-systems']>[0]>) {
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
        ['file-systems'](toValue(params))
        ['replication-configuration'].post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2015-02-01']['file-systems']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getPost20150201FileSystemsSourceFileSystemIdReplicationConfigurationMutationOptions<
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
>(params: MaybeRefOrGetter<Parameters<(typeof client)['2015-02-01']['file-systems']>[0]>) {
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
        ['file-systems'](toValue(params))
        ['replication-configuration'].delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2015-02-01']['file-systems']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getDelete20150201FileSystemsSourceFileSystemIdReplicationConfigurationMutationOptions<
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

export function getPost20150201CreateTagsFileSystemIdMutationKey() {
  return ['2015-02-01', '/2015-02-01/create-tags/{FileSystemId}', 'POST'] as const
}

export function getPost20150201CreateTagsFileSystemIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2015-02-01']['create-tags']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['2015-02-01']['create-tags']>[0]>) {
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
      const { data, error } = await client['2015-02-01']
        ['create-tags'](toValue(params))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20150201CreateTagsFileSystemId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2015-02-01']['create-tags']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2015-02-01']['create-tags']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost20150201CreateTagsFileSystemIdMutationOptions<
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
>(params: MaybeRefOrGetter<Parameters<(typeof client)['2015-02-01']['access-points']>[0]>) {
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
        ['access-points'](toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete20150201AccessPointsAccessPointId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-02-01']['access-points']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2015-02-01']['access-points']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDelete20150201AccessPointsAccessPointIdMutationOptions<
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

export function getPut20150201FileSystemsFileSystemIdMutationKey() {
  return ['2015-02-01', '/2015-02-01/file-systems/{FileSystemId}', 'PUT'] as const
}

export function getPut20150201FileSystemsFileSystemIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2015-02-01']['file-systems']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['2015-02-01']['file-systems']>[0]>) {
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
      const { data, error } = await client['2015-02-01']
        ['file-systems'](toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePut20150201FileSystemsFileSystemId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2015-02-01']['file-systems']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2015-02-01']['file-systems']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPut20150201FileSystemsFileSystemIdMutationOptions<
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
>(params: MaybeRefOrGetter<Parameters<(typeof client)['2015-02-01']['file-systems']>[0]>) {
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
        ['file-systems'](toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete20150201FileSystemsFileSystemId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-02-01']['file-systems']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2015-02-01']['file-systems']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDelete20150201FileSystemsFileSystemIdMutationOptions<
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

export function get20150201FileSystemsFileSystemIdPolicyQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2015-02-01']['file-systems']>[0]>,
) {
  return ['2015-02-01', '/2015-02-01/file-systems/{FileSystemId}/policy', toValue(params)] as const
}

export function get20150201FileSystemsFileSystemIdPolicyQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2015-02-01']['file-systems']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['2015-02-01']['file-systems']>['policy']['get']
  >[0],
) {
  return {
    queryKey: computed(() => get20150201FileSystemsFileSystemIdPolicyQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2015-02-01']
        ['file-systems'](toValue(params))
        .policy.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20150201FileSystemsFileSystemIdPolicy<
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['2015-02-01']['file-systems']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['2015-02-01']['file-systems']>['policy']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['2015-02-01']['file-systems']>['policy']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get20150201FileSystemsFileSystemIdPolicyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2015-02-01']['file-systems']>['policy']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => get20150201FileSystemsFileSystemIdPolicyQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2015-02-01']
          ['file-systems'](toValue(params))
          .policy.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<(typeof client)['2015-02-01']['file-systems']>[0]>) {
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
        ['file-systems'](toValue(params))
        .policy.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePut20150201FileSystemsFileSystemIdPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-02-01']['file-systems']>['policy']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2015-02-01']['file-systems']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPut20150201FileSystemsFileSystemIdPolicyMutationOptions<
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
>(params: MaybeRefOrGetter<Parameters<(typeof client)['2015-02-01']['file-systems']>[0]>) {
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
        ['file-systems'](toValue(params))
        .policy.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete20150201FileSystemsFileSystemIdPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-02-01']['file-systems']>['policy']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2015-02-01']['file-systems']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDelete20150201FileSystemsFileSystemIdPolicyMutationOptions<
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
>(params: MaybeRefOrGetter<Parameters<(typeof client)['2015-02-01']['mount-targets']>[0]>) {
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
        ['mount-targets'](toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete20150201MountTargetsMountTargetId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-02-01']['mount-targets']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2015-02-01']['mount-targets']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDelete20150201MountTargetsMountTargetIdMutationOptions<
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

export function getPost20150201DeleteTagsFileSystemIdMutationKey() {
  return ['2015-02-01', '/2015-02-01/delete-tags/{FileSystemId}', 'POST'] as const
}

export function getPost20150201DeleteTagsFileSystemIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2015-02-01']['delete-tags']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['2015-02-01']['delete-tags']>[0]>) {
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
      const { data, error } = await client['2015-02-01']
        ['delete-tags'](toValue(params))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20150201DeleteTagsFileSystemId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2015-02-01']['delete-tags']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2015-02-01']['delete-tags']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost20150201DeleteTagsFileSystemIdMutationOptions<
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

export function get20150201AccountPreferencesQueryKey() {
  return ['2015-02-01', '/2015-02-01/account-preferences'] as const
}

export function get20150201AccountPreferencesQueryOptions(
  options?: Parameters<(typeof client)['2015-02-01']['account-preferences']['get']>[0],
) {
  return {
    queryKey: get20150201AccountPreferencesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2015-02-01']['account-preferences'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function use20150201AccountPreferences<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2015-02-01']['account-preferences']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2015-02-01']['account-preferences']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['2015-02-01']['account-preferences']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['2015-02-01']['account-preferences']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get20150201AccountPreferencesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2015-02-01']['account-preferences']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: get20150201AccountPreferencesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2015-02-01']['account-preferences'].get({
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

export function usePut20150201AccountPreferences<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2015-02-01']['account-preferences']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPut20150201AccountPreferencesMutationOptions<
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

export function get20150201FileSystemsFileSystemIdBackupPolicyQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2015-02-01']['file-systems']>[0]>,
) {
  return [
    '2015-02-01',
    '/2015-02-01/file-systems/{FileSystemId}/backup-policy',
    toValue(params),
  ] as const
}

export function get20150201FileSystemsFileSystemIdBackupPolicyQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2015-02-01']['file-systems']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['2015-02-01']['file-systems']>['backup-policy']['get']
  >[0],
) {
  return {
    queryKey: computed(() => get20150201FileSystemsFileSystemIdBackupPolicyQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2015-02-01']
        ['file-systems'](toValue(params))
        ['backup-policy'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20150201FileSystemsFileSystemIdBackupPolicy<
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['2015-02-01']['file-systems']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['2015-02-01']['file-systems']>['backup-policy']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get20150201FileSystemsFileSystemIdBackupPolicyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2015-02-01']['file-systems']>['backup-policy']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => get20150201FileSystemsFileSystemIdBackupPolicyQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2015-02-01']
          ['file-systems'](toValue(params))
          ['backup-policy'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<(typeof client)['2015-02-01']['file-systems']>[0]>) {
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
        ['file-systems'](toValue(params))
        ['backup-policy'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePut20150201FileSystemsFileSystemIdBackupPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-02-01']['file-systems']>['backup-policy']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2015-02-01']['file-systems']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPut20150201FileSystemsFileSystemIdBackupPolicyMutationOptions<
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

export function get20150201FileSystemsFileSystemIdLifecycleConfigurationQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2015-02-01']['file-systems']>[0]>,
) {
  return [
    '2015-02-01',
    '/2015-02-01/file-systems/{FileSystemId}/lifecycle-configuration',
    toValue(params),
  ] as const
}

export function get20150201FileSystemsFileSystemIdLifecycleConfigurationQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2015-02-01']['file-systems']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['2015-02-01']['file-systems']>['lifecycle-configuration']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      get20150201FileSystemsFileSystemIdLifecycleConfigurationQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2015-02-01']
        ['file-systems'](toValue(params))
        ['lifecycle-configuration'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20150201FileSystemsFileSystemIdLifecycleConfiguration<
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['2015-02-01']['file-systems']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof get20150201FileSystemsFileSystemIdLifecycleConfigurationQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2015-02-01']['file-systems']>['lifecycle-configuration']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        get20150201FileSystemsFileSystemIdLifecycleConfigurationQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2015-02-01']
          ['file-systems'](toValue(params))
          ['lifecycle-configuration'].get({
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
>(params: MaybeRefOrGetter<Parameters<(typeof client)['2015-02-01']['file-systems']>[0]>) {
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
        ['file-systems'](toValue(params))
        ['lifecycle-configuration'].put(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2015-02-01']['file-systems']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getPut20150201FileSystemsFileSystemIdLifecycleConfigurationMutationOptions<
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

export function get20150201MountTargetsMountTargetIdSecurityGroupsQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2015-02-01']['mount-targets']>[0]>,
) {
  return [
    '2015-02-01',
    '/2015-02-01/mount-targets/{MountTargetId}/security-groups',
    toValue(params),
  ] as const
}

export function get20150201MountTargetsMountTargetIdSecurityGroupsQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2015-02-01']['mount-targets']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client)['2015-02-01']['mount-targets']>['security-groups']['get']
  >[0],
) {
  return {
    queryKey: computed(() => get20150201MountTargetsMountTargetIdSecurityGroupsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2015-02-01']
        ['mount-targets'](toValue(params))
        ['security-groups'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20150201MountTargetsMountTargetIdSecurityGroups<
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['2015-02-01']['mount-targets']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['2015-02-01']['mount-targets']>['security-groups']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get20150201MountTargetsMountTargetIdSecurityGroupsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2015-02-01']['mount-targets']>['security-groups']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => get20150201MountTargetsMountTargetIdSecurityGroupsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2015-02-01']
          ['mount-targets'](toValue(params))
          ['security-groups'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<(typeof client)['2015-02-01']['mount-targets']>[0]>) {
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
        ['mount-targets'](toValue(params))
        ['security-groups'].put(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2015-02-01']['mount-targets']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPut20150201MountTargetsMountTargetIdSecurityGroupsMutationOptions<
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

export function get20150201FileSystemsReplicationConfigurationsQueryKey(
  options?: Parameters<
    (typeof client)['2015-02-01']['file-systems']['replication-configurations']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2015-02-01', '/2015-02-01/file-systems/replication-configurations', keyArgs] as const
}

export function get20150201FileSystemsReplicationConfigurationsQueryOptions(
  options?: Parameters<
    (typeof client)['2015-02-01']['file-systems']['replication-configurations']['get']
  >[0],
) {
  return {
    queryKey: get20150201FileSystemsReplicationConfigurationsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2015-02-01']['file-systems'][
        'replication-configurations'
      ].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20150201FileSystemsReplicationConfigurations<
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
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['2015-02-01']['file-systems']['replication-configurations']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get20150201FileSystemsReplicationConfigurationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client)['2015-02-01']['file-systems']['replication-configurations']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: get20150201FileSystemsReplicationConfigurationsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2015-02-01']['file-systems'][
          'replication-configurations'
        ].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get20150201TagsFileSystemIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2015-02-01']['tags']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['2015-02-01']['tags']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2015-02-01', '/2015-02-01/tags/{FileSystemId}/', toValue(params), keyArgs] as const
}

export function get20150201TagsFileSystemIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2015-02-01']['tags']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['2015-02-01']['tags']>['get']>[0],
) {
  return {
    queryKey: computed(() => get20150201TagsFileSystemIdIndexQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2015-02-01']
        .tags(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20150201TagsFileSystemIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2015-02-01']['tags']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2015-02-01']['tags']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2015-02-01']['tags']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['2015-02-01']['tags']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['2015-02-01']['tags']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get20150201TagsFileSystemIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2015-02-01']['tags']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => get20150201TagsFileSystemIdIndexQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2015-02-01']
          .tags(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get20150201ResourceTagsResourceIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2015-02-01']['resource-tags']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['2015-02-01']['resource-tags']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2015-02-01', '/2015-02-01/resource-tags/{ResourceId}', toValue(params), keyArgs] as const
}

export function get20150201ResourceTagsResourceIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2015-02-01']['resource-tags']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['2015-02-01']['resource-tags']>['get']>[0],
) {
  return {
    queryKey: computed(() => get20150201ResourceTagsResourceIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2015-02-01']
        ['resource-tags'](toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20150201ResourceTagsResourceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2015-02-01']['resource-tags']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2015-02-01']['resource-tags']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2015-02-01']['resource-tags']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['2015-02-01']['resource-tags']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['2015-02-01']['resource-tags']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get20150201ResourceTagsResourceIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2015-02-01']['resource-tags']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => get20150201ResourceTagsResourceIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2015-02-01']
          ['resource-tags'](toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<(typeof client)['2015-02-01']['resource-tags']>[0]>) {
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
        ['resource-tags'](toValue(params))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20150201ResourceTagsResourceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2015-02-01']['resource-tags']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2015-02-01']['resource-tags']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost20150201ResourceTagsResourceIdMutationOptions<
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
