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

export function getVmAddDeviceKey() {
  return ['vm.add-device'] as const
}

export function getVmAddDiskKey() {
  return ['vm.add-disk'] as const
}

export function getVmAddFsKey() {
  return ['vm.add-fs'] as const
}

export function getVmAddGenericVhostUserKey() {
  return ['vm.add-generic-vhost-user'] as const
}

export function getVmAddNetKey() {
  return ['vm.add-net'] as const
}

export function getVmAddPmemKey() {
  return ['vm.add-pmem'] as const
}

export function getVmAddUserDeviceKey() {
  return ['vm.add-user-device'] as const
}

export function getVmAddVdpaKey() {
  return ['vm.add-vdpa'] as const
}

export function getVmAddVsockKey() {
  return ['vm.add-vsock'] as const
}

export function getVmBalloonStatsKey() {
  return ['vm.balloon-stats'] as const
}

export function getVmBootKey() {
  return ['vm.boot'] as const
}

export function getVmCancelMigrationKey() {
  return ['vm.cancel-migration'] as const
}

export function getVmCoredumpKey() {
  return ['vm.coredump'] as const
}

export function getVmCountersKey() {
  return ['vm.counters'] as const
}

export function getVmCreateKey() {
  return ['vm.create'] as const
}

export function getVmDeleteKey() {
  return ['vm.delete'] as const
}

export function getVmInfoKey() {
  return ['vm.info'] as const
}

export function getVmNmiKey() {
  return ['vm.nmi'] as const
}

export function getVmPauseKey() {
  return ['vm.pause'] as const
}

export function getVmPowerButtonKey() {
  return ['vm.power-button'] as const
}

export function getVmRebootKey() {
  return ['vm.reboot'] as const
}

export function getVmReceiveMigrationKey() {
  return ['vm.receive-migration'] as const
}

export function getVmRemoveDeviceKey() {
  return ['vm.remove-device'] as const
}

export function getVmResizeKey() {
  return ['vm.resize'] as const
}

export function getVmResizeDiskKey() {
  return ['vm.resize-disk'] as const
}

export function getVmResizeZoneKey() {
  return ['vm.resize-zone'] as const
}

export function getVmRestoreKey() {
  return ['vm.restore'] as const
}

export function getVmResumeKey() {
  return ['vm.resume'] as const
}

export function getVmSendMigrationKey() {
  return ['vm.send-migration'] as const
}

export function getVmShutdownKey() {
  return ['vm.shutdown'] as const
}

export function getVmSnapshotKey() {
  return ['vm.snapshot'] as const
}

export function getVmmPingKey() {
  return ['vmm.ping'] as const
}

export function getVmmShutdownKey() {
  return ['vmm.shutdown'] as const
}

export function getVmmPingQueryKey() {
  return ['vmm.ping', '/vmm.ping'] as const
}

export function getVmmPingQueryOptions<
  TData = Extract<Awaited<ReturnType<(typeof client)['vmm.ping']['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['vmm.ping']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['vmm.ping']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['vmm.ping']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getVmmPingQueryKey>
  >({
    queryKey: getVmmPingQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['vmm.ping'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useVmmPing<
  TData = Extract<Awaited<ReturnType<(typeof client)['vmm.ping']['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['vmm.ping']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client)['vmm.ping']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getVmmPingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['vmm.ping']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getVmmPingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseVmmPing<
  TData = Extract<Awaited<ReturnType<(typeof client)['vmm.ping']['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['vmm.ping']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client)['vmm.ping']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getVmmPingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['vmm.ping']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getVmmPingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutVmmShutdownMutationKey() {
  return ['vmm.shutdown', '/vmm.shutdown', 'PUT'] as const
}

export function getPutVmmShutdownMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['vmm.shutdown']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['vmm.shutdown']['put']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<(typeof client)['vmm.shutdown']['put']>[0]
      options?: Parameters<(typeof client)['vmm.shutdown']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutVmmShutdownMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['vmm.shutdown'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutVmmShutdown<
  TError = Exclude<Awaited<ReturnType<(typeof client)['vmm.shutdown']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['vmm.shutdown']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client)['vmm.shutdown']['put']>[0]
          options?: Parameters<(typeof client)['vmm.shutdown']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutVmmShutdownMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getVmInfoQueryKey() {
  return ['vm.info', '/vm.info'] as const
}

export function getVmInfoQueryOptions<
  TData = Extract<Awaited<ReturnType<(typeof client)['vm.info']['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['vm.info']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['vm.info']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['vm.info']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getVmInfoQueryKey>
  >({
    queryKey: getVmInfoQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['vm.info'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useVmInfo<
  TData = Extract<Awaited<ReturnType<(typeof client)['vm.info']['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['vm.info']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client)['vm.info']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getVmInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['vm.info']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getVmInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseVmInfo<
  TData = Extract<Awaited<ReturnType<(typeof client)['vm.info']['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['vm.info']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<(typeof client)['vm.info']['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getVmInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['vm.info']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getVmInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getVmCountersQueryKey() {
  return ['vm.counters', '/vm.counters'] as const
}

export function getVmCountersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['vm.counters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['vm.counters']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['vm.counters']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['vm.counters']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getVmCountersQueryKey>
  >({
    queryKey: getVmCountersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['vm.counters'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useVmCounters<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['vm.counters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['vm.counters']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['vm.counters']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVmCountersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['vm.counters']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getVmCountersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseVmCounters<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['vm.counters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['vm.counters']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['vm.counters']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVmCountersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['vm.counters']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getVmCountersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getVmBalloonStatsQueryKey() {
  return ['vm.balloon-stats', '/vm.balloon-stats'] as const
}

export function getVmBalloonStatsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['vm.balloon-stats']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['vm.balloon-stats']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['vm.balloon-stats']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['vm.balloon-stats']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVmBalloonStatsQueryKey>
  >({
    queryKey: getVmBalloonStatsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['vm.balloon-stats'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useVmBalloonStats<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['vm.balloon-stats']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['vm.balloon-stats']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['vm.balloon-stats']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVmBalloonStatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['vm.balloon-stats']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getVmBalloonStatsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseVmBalloonStats<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['vm.balloon-stats']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['vm.balloon-stats']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['vm.balloon-stats']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVmBalloonStatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['vm.balloon-stats']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getVmBalloonStatsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutVmCreateMutationKey() {
  return ['vm.create', '/vm.create', 'PUT'] as const
}

export function getPutVmCreateMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['vm.create']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['vm.create']['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['vm.create']['put']>[0]
      options?: Parameters<(typeof client)['vm.create']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutVmCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['vm.create'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutVmCreate<
  TError = Exclude<Awaited<ReturnType<(typeof client)['vm.create']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<(typeof client)['vm.create']['put']>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<(typeof client)['vm.create']['put']>[0]
          options?: Parameters<(typeof client)['vm.create']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutVmCreateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutVmDeleteMutationKey() {
  return ['vm.delete', '/vm.delete', 'PUT'] as const
}

export function getPutVmDeleteMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['vm.delete']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['vm.delete']['put']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<(typeof client)['vm.delete']['put']>[0]
      options?: Parameters<(typeof client)['vm.delete']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutVmDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['vm.delete'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutVmDelete<
  TError = Exclude<Awaited<ReturnType<(typeof client)['vm.delete']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<(typeof client)['vm.delete']['put']>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<(typeof client)['vm.delete']['put']>[0]
          options?: Parameters<(typeof client)['vm.delete']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutVmDeleteMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutVmBootMutationKey() {
  return ['vm.boot', '/vm.boot', 'PUT'] as const
}

export function getPutVmBootMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['vm.boot']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['vm.boot']['put']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<(typeof client)['vm.boot']['put']>[0]
      options?: Parameters<(typeof client)['vm.boot']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutVmBootMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['vm.boot'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutVmBoot<
  TError = Exclude<Awaited<ReturnType<(typeof client)['vm.boot']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<(typeof client)['vm.boot']['put']>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<(typeof client)['vm.boot']['put']>[0]
          options?: Parameters<(typeof client)['vm.boot']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutVmBootMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutVmPauseMutationKey() {
  return ['vm.pause', '/vm.pause', 'PUT'] as const
}

export function getPutVmPauseMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['vm.pause']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['vm.pause']['put']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<(typeof client)['vm.pause']['put']>[0]
      options?: Parameters<(typeof client)['vm.pause']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutVmPauseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['vm.pause'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutVmPause<
  TError = Exclude<Awaited<ReturnType<(typeof client)['vm.pause']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<(typeof client)['vm.pause']['put']>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<(typeof client)['vm.pause']['put']>[0]
          options?: Parameters<(typeof client)['vm.pause']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutVmPauseMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutVmResumeMutationKey() {
  return ['vm.resume', '/vm.resume', 'PUT'] as const
}

export function getPutVmResumeMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['vm.resume']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['vm.resume']['put']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<(typeof client)['vm.resume']['put']>[0]
      options?: Parameters<(typeof client)['vm.resume']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutVmResumeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['vm.resume'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutVmResume<
  TError = Exclude<Awaited<ReturnType<(typeof client)['vm.resume']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<(typeof client)['vm.resume']['put']>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<(typeof client)['vm.resume']['put']>[0]
          options?: Parameters<(typeof client)['vm.resume']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutVmResumeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutVmShutdownMutationKey() {
  return ['vm.shutdown', '/vm.shutdown', 'PUT'] as const
}

export function getPutVmShutdownMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['vm.shutdown']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['vm.shutdown']['put']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<(typeof client)['vm.shutdown']['put']>[0]
      options?: Parameters<(typeof client)['vm.shutdown']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutVmShutdownMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['vm.shutdown'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutVmShutdown<
  TError = Exclude<Awaited<ReturnType<(typeof client)['vm.shutdown']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['vm.shutdown']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client)['vm.shutdown']['put']>[0]
          options?: Parameters<(typeof client)['vm.shutdown']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutVmShutdownMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutVmRebootMutationKey() {
  return ['vm.reboot', '/vm.reboot', 'PUT'] as const
}

export function getPutVmRebootMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['vm.reboot']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['vm.reboot']['put']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<(typeof client)['vm.reboot']['put']>[0]
      options?: Parameters<(typeof client)['vm.reboot']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutVmRebootMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['vm.reboot'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutVmReboot<
  TError = Exclude<Awaited<ReturnType<(typeof client)['vm.reboot']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<(typeof client)['vm.reboot']['put']>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<(typeof client)['vm.reboot']['put']>[0]
          options?: Parameters<(typeof client)['vm.reboot']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutVmRebootMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutVmPowerButtonMutationKey() {
  return ['vm.power-button', '/vm.power-button', 'PUT'] as const
}

export function getPutVmPowerButtonMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['vm.power-button']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['vm.power-button']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['vm.power-button']['put']>[0]
      options?: Parameters<(typeof client)['vm.power-button']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutVmPowerButtonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['vm.power-button'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutVmPowerButton<
  TError = Exclude<Awaited<ReturnType<(typeof client)['vm.power-button']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['vm.power-button']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client)['vm.power-button']['put']>[0]
          options?: Parameters<(typeof client)['vm.power-button']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutVmPowerButtonMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutVmResizeMutationKey() {
  return ['vm.resize', '/vm.resize', 'PUT'] as const
}

export function getPutVmResizeMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['vm.resize']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['vm.resize']['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['vm.resize']['put']>[0]
      options?: Parameters<(typeof client)['vm.resize']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutVmResizeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['vm.resize'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutVmResize<
  TError = Exclude<Awaited<ReturnType<(typeof client)['vm.resize']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<(typeof client)['vm.resize']['put']>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<(typeof client)['vm.resize']['put']>[0]
          options?: Parameters<(typeof client)['vm.resize']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutVmResizeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutVmResizeDiskMutationKey() {
  return ['vm.resize-disk', '/vm.resize-disk', 'PUT'] as const
}

export function getPutVmResizeDiskMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['vm.resize-disk']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['vm.resize-disk']['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['vm.resize-disk']['put']>[0]
      options?: Parameters<(typeof client)['vm.resize-disk']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutVmResizeDiskMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['vm.resize-disk'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutVmResizeDisk<
  TError = Exclude<Awaited<ReturnType<(typeof client)['vm.resize-disk']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['vm.resize-disk']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['vm.resize-disk']['put']>[0]
          options?: Parameters<(typeof client)['vm.resize-disk']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutVmResizeDiskMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutVmResizeZoneMutationKey() {
  return ['vm.resize-zone', '/vm.resize-zone', 'PUT'] as const
}

export function getPutVmResizeZoneMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['vm.resize-zone']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['vm.resize-zone']['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['vm.resize-zone']['put']>[0]
      options?: Parameters<(typeof client)['vm.resize-zone']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutVmResizeZoneMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['vm.resize-zone'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutVmResizeZone<
  TError = Exclude<Awaited<ReturnType<(typeof client)['vm.resize-zone']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['vm.resize-zone']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['vm.resize-zone']['put']>[0]
          options?: Parameters<(typeof client)['vm.resize-zone']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutVmResizeZoneMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutVmAddDeviceMutationKey() {
  return ['vm.add-device', '/vm.add-device', 'PUT'] as const
}

export function getPutVmAddDeviceMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['vm.add-device']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['vm.add-device']['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['vm.add-device']['put']>[0]
      options?: Parameters<(typeof client)['vm.add-device']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutVmAddDeviceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['vm.add-device'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutVmAddDevice<
  TError = Exclude<Awaited<ReturnType<(typeof client)['vm.add-device']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['vm.add-device']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['vm.add-device']['put']>[0]
          options?: Parameters<(typeof client)['vm.add-device']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutVmAddDeviceMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutVmRemoveDeviceMutationKey() {
  return ['vm.remove-device', '/vm.remove-device', 'PUT'] as const
}

export function getPutVmRemoveDeviceMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['vm.remove-device']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['vm.remove-device']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['vm.remove-device']['put']>[0]
      options?: Parameters<(typeof client)['vm.remove-device']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutVmRemoveDeviceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['vm.remove-device'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutVmRemoveDevice<
  TError = Exclude<Awaited<ReturnType<(typeof client)['vm.remove-device']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['vm.remove-device']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['vm.remove-device']['put']>[0]
          options?: Parameters<(typeof client)['vm.remove-device']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutVmRemoveDeviceMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutVmAddDiskMutationKey() {
  return ['vm.add-disk', '/vm.add-disk', 'PUT'] as const
}

export function getPutVmAddDiskMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['vm.add-disk']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['vm.add-disk']['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['vm.add-disk']['put']>[0]
      options?: Parameters<(typeof client)['vm.add-disk']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutVmAddDiskMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['vm.add-disk'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutVmAddDisk<
  TError = Exclude<Awaited<ReturnType<(typeof client)['vm.add-disk']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['vm.add-disk']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['vm.add-disk']['put']>[0]
          options?: Parameters<(typeof client)['vm.add-disk']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutVmAddDiskMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutVmAddFsMutationKey() {
  return ['vm.add-fs', '/vm.add-fs', 'PUT'] as const
}

export function getPutVmAddFsMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['vm.add-fs']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['vm.add-fs']['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['vm.add-fs']['put']>[0]
      options?: Parameters<(typeof client)['vm.add-fs']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutVmAddFsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['vm.add-fs'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutVmAddFs<
  TError = Exclude<Awaited<ReturnType<(typeof client)['vm.add-fs']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<(typeof client)['vm.add-fs']['put']>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<(typeof client)['vm.add-fs']['put']>[0]
          options?: Parameters<(typeof client)['vm.add-fs']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutVmAddFsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutVmAddGenericVhostUserMutationKey() {
  return ['vm.add-generic-vhost-user', '/vm.add-generic-vhost-user', 'PUT'] as const
}

export function getPutVmAddGenericVhostUserMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['vm.add-generic-vhost-user']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['vm.add-generic-vhost-user']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['vm.add-generic-vhost-user']['put']>[0]
      options?: Parameters<(typeof client)['vm.add-generic-vhost-user']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutVmAddGenericVhostUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['vm.add-generic-vhost-user'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutVmAddGenericVhostUser<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['vm.add-generic-vhost-user']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['vm.add-generic-vhost-user']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['vm.add-generic-vhost-user']['put']>[0]
          options?: Parameters<(typeof client)['vm.add-generic-vhost-user']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutVmAddGenericVhostUserMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutVmAddPmemMutationKey() {
  return ['vm.add-pmem', '/vm.add-pmem', 'PUT'] as const
}

export function getPutVmAddPmemMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['vm.add-pmem']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['vm.add-pmem']['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['vm.add-pmem']['put']>[0]
      options?: Parameters<(typeof client)['vm.add-pmem']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutVmAddPmemMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['vm.add-pmem'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutVmAddPmem<
  TError = Exclude<Awaited<ReturnType<(typeof client)['vm.add-pmem']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['vm.add-pmem']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['vm.add-pmem']['put']>[0]
          options?: Parameters<(typeof client)['vm.add-pmem']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutVmAddPmemMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutVmAddNetMutationKey() {
  return ['vm.add-net', '/vm.add-net', 'PUT'] as const
}

export function getPutVmAddNetMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['vm.add-net']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['vm.add-net']['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['vm.add-net']['put']>[0]
      options?: Parameters<(typeof client)['vm.add-net']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutVmAddNetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['vm.add-net'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutVmAddNet<
  TError = Exclude<Awaited<ReturnType<(typeof client)['vm.add-net']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<(typeof client)['vm.add-net']['put']>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<(typeof client)['vm.add-net']['put']>[0]
          options?: Parameters<(typeof client)['vm.add-net']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutVmAddNetMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutVmAddVsockMutationKey() {
  return ['vm.add-vsock', '/vm.add-vsock', 'PUT'] as const
}

export function getPutVmAddVsockMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['vm.add-vsock']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['vm.add-vsock']['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['vm.add-vsock']['put']>[0]
      options?: Parameters<(typeof client)['vm.add-vsock']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutVmAddVsockMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['vm.add-vsock'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutVmAddVsock<
  TError = Exclude<Awaited<ReturnType<(typeof client)['vm.add-vsock']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['vm.add-vsock']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['vm.add-vsock']['put']>[0]
          options?: Parameters<(typeof client)['vm.add-vsock']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutVmAddVsockMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutVmAddVdpaMutationKey() {
  return ['vm.add-vdpa', '/vm.add-vdpa', 'PUT'] as const
}

export function getPutVmAddVdpaMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['vm.add-vdpa']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['vm.add-vdpa']['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['vm.add-vdpa']['put']>[0]
      options?: Parameters<(typeof client)['vm.add-vdpa']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutVmAddVdpaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['vm.add-vdpa'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutVmAddVdpa<
  TError = Exclude<Awaited<ReturnType<(typeof client)['vm.add-vdpa']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['vm.add-vdpa']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['vm.add-vdpa']['put']>[0]
          options?: Parameters<(typeof client)['vm.add-vdpa']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutVmAddVdpaMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutVmAddUserDeviceMutationKey() {
  return ['vm.add-user-device', '/vm.add-user-device', 'PUT'] as const
}

export function getPutVmAddUserDeviceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['vm.add-user-device']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['vm.add-user-device']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['vm.add-user-device']['put']>[0]
      options?: Parameters<(typeof client)['vm.add-user-device']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutVmAddUserDeviceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['vm.add-user-device'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutVmAddUserDevice<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['vm.add-user-device']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['vm.add-user-device']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['vm.add-user-device']['put']>[0]
          options?: Parameters<(typeof client)['vm.add-user-device']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutVmAddUserDeviceMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutVmSnapshotMutationKey() {
  return ['vm.snapshot', '/vm.snapshot', 'PUT'] as const
}

export function getPutVmSnapshotMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['vm.snapshot']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['vm.snapshot']['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['vm.snapshot']['put']>[0]
      options?: Parameters<(typeof client)['vm.snapshot']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutVmSnapshotMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['vm.snapshot'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutVmSnapshot<
  TError = Exclude<Awaited<ReturnType<(typeof client)['vm.snapshot']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['vm.snapshot']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['vm.snapshot']['put']>[0]
          options?: Parameters<(typeof client)['vm.snapshot']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutVmSnapshotMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutVmCoredumpMutationKey() {
  return ['vm.coredump', '/vm.coredump', 'PUT'] as const
}

export function getPutVmCoredumpMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['vm.coredump']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['vm.coredump']['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['vm.coredump']['put']>[0]
      options?: Parameters<(typeof client)['vm.coredump']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutVmCoredumpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['vm.coredump'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutVmCoredump<
  TError = Exclude<Awaited<ReturnType<(typeof client)['vm.coredump']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['vm.coredump']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['vm.coredump']['put']>[0]
          options?: Parameters<(typeof client)['vm.coredump']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutVmCoredumpMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutVmNmiMutationKey() {
  return ['vm.nmi', '/vm.nmi', 'PUT'] as const
}

export function getPutVmNmiMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['vm.nmi']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['vm.nmi']['put']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<(typeof client)['vm.nmi']['put']>[0]
      options?: Parameters<(typeof client)['vm.nmi']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutVmNmiMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['vm.nmi'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutVmNmi<
  TError = Exclude<Awaited<ReturnType<(typeof client)['vm.nmi']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<(typeof client)['vm.nmi']['put']>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<(typeof client)['vm.nmi']['put']>[0]
          options?: Parameters<(typeof client)['vm.nmi']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutVmNmiMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutVmRestoreMutationKey() {
  return ['vm.restore', '/vm.restore', 'PUT'] as const
}

export function getPutVmRestoreMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['vm.restore']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['vm.restore']['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['vm.restore']['put']>[0]
      options?: Parameters<(typeof client)['vm.restore']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutVmRestoreMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['vm.restore'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutVmRestore<
  TError = Exclude<Awaited<ReturnType<(typeof client)['vm.restore']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<(typeof client)['vm.restore']['put']>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<(typeof client)['vm.restore']['put']>[0]
          options?: Parameters<(typeof client)['vm.restore']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutVmRestoreMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutVmReceiveMigrationMutationKey() {
  return ['vm.receive-migration', '/vm.receive-migration', 'PUT'] as const
}

export function getPutVmReceiveMigrationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['vm.receive-migration']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['vm.receive-migration']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['vm.receive-migration']['put']>[0]
      options?: Parameters<(typeof client)['vm.receive-migration']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutVmReceiveMigrationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['vm.receive-migration'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutVmReceiveMigration<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['vm.receive-migration']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['vm.receive-migration']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['vm.receive-migration']['put']>[0]
          options?: Parameters<(typeof client)['vm.receive-migration']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutVmReceiveMigrationMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutVmSendMigrationMutationKey() {
  return ['vm.send-migration', '/vm.send-migration', 'PUT'] as const
}

export function getPutVmSendMigrationMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['vm.send-migration']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['vm.send-migration']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['vm.send-migration']['put']>[0]
      options?: Parameters<(typeof client)['vm.send-migration']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutVmSendMigrationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['vm.send-migration'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutVmSendMigration<
  TError = Exclude<Awaited<ReturnType<(typeof client)['vm.send-migration']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['vm.send-migration']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['vm.send-migration']['put']>[0]
          options?: Parameters<(typeof client)['vm.send-migration']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutVmSendMigrationMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutVmCancelMigrationMutationKey() {
  return ['vm.cancel-migration', '/vm.cancel-migration', 'PUT'] as const
}

export function getPutVmCancelMigrationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['vm.cancel-migration']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['vm.cancel-migration']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['vm.cancel-migration']['put']>[0]
      options?: Parameters<(typeof client)['vm.cancel-migration']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutVmCancelMigrationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['vm.cancel-migration'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutVmCancelMigration<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['vm.cancel-migration']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['vm.cancel-migration']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client)['vm.cancel-migration']['put']>[0]
          options?: Parameters<(typeof client)['vm.cancel-migration']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutVmCancelMigrationMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
