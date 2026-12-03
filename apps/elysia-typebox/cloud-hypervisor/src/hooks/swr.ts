import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getGetVmmPingKey() {
  return ['vmm.ping', '/vmm.ping'] as const
}

export function useGetVmmPing<
  TError = Exclude<Awaited<ReturnType<(typeof client)['vmm.ping']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['vmm.ping']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['vmm.ping']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetVmmPingKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<(typeof client)['vmm.ping']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['vmm.ping'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetVmmPing<
  TError = Exclude<Awaited<ReturnType<(typeof client)['vmm.ping']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['vmm.ping']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['vmm.ping']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetVmmPingKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<(typeof client)['vmm.ping']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['vmm.ping'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutVmmShutdownKey() {
  return ['vmm.shutdown', '/vmm.shutdown', 'PUT'] as const
}

export function usePutVmmShutdown<
  TError = Exclude<Awaited<ReturnType<(typeof client)['vmm.shutdown']['put']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['vmm.shutdown']['put']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client)['vmm.shutdown']['put']>[0]
      options?: Parameters<(typeof client)['vmm.shutdown']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutVmmShutdownKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<(typeof client)['vmm.shutdown']['put']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client)['vmm.shutdown']['put']>[0]
        options?: Parameters<(typeof client)['vmm.shutdown']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client)['vmm.shutdown']['put']>[0]
            options?: Parameters<(typeof client)['vmm.shutdown']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['vmm.shutdown'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetVmInfoKey() {
  return ['vm.info', '/vm.info'] as const
}

export function useGetVmInfo<
  TError = Exclude<Awaited<ReturnType<(typeof client)['vm.info']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['vm.info']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['vm.info']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetVmInfoKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<(typeof client)['vm.info']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['vm.info'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetVmInfo<
  TError = Exclude<Awaited<ReturnType<(typeof client)['vm.info']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['vm.info']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['vm.info']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetVmInfoKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<(typeof client)['vm.info']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['vm.info'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetVmCountersKey() {
  return ['vm.counters', '/vm.counters'] as const
}

export function useGetVmCounters<
  TError = Exclude<Awaited<ReturnType<(typeof client)['vm.counters']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['vm.counters']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['vm.counters']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetVmCountersKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<(typeof client)['vm.counters']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['vm.counters'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetVmCounters<
  TError = Exclude<Awaited<ReturnType<(typeof client)['vm.counters']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['vm.counters']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['vm.counters']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetVmCountersKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<(typeof client)['vm.counters']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['vm.counters'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetVmBalloonStatsKey() {
  return ['vm.balloon-stats', '/vm.balloon-stats'] as const
}

export function useGetVmBalloonStats<
  TError = Exclude<Awaited<ReturnType<(typeof client)['vm.balloon-stats']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['vm.balloon-stats']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['vm.balloon-stats']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetVmBalloonStatsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['vm.balloon-stats']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['vm.balloon-stats'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetVmBalloonStats<
  TError = Exclude<Awaited<ReturnType<(typeof client)['vm.balloon-stats']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['vm.balloon-stats']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['vm.balloon-stats']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetVmBalloonStatsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['vm.balloon-stats']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['vm.balloon-stats'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutVmCreateKey() {
  return ['vm.create', '/vm.create', 'PUT'] as const
}

export function usePutVmCreate<
  TError = Exclude<Awaited<ReturnType<(typeof client)['vm.create']['put']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['vm.create']['put']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['vm.create']['put']>[0]
      options?: Parameters<(typeof client)['vm.create']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutVmCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<(typeof client)['vm.create']['put']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['vm.create']['put']>[0]
        options?: Parameters<(typeof client)['vm.create']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['vm.create']['put']>[0]
            options?: Parameters<(typeof client)['vm.create']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['vm.create'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutVmDeleteKey() {
  return ['vm.delete', '/vm.delete', 'PUT'] as const
}

export function usePutVmDelete<
  TError = Exclude<Awaited<ReturnType<(typeof client)['vm.delete']['put']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['vm.delete']['put']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client)['vm.delete']['put']>[0]
      options?: Parameters<(typeof client)['vm.delete']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutVmDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<(typeof client)['vm.delete']['put']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client)['vm.delete']['put']>[0]
        options?: Parameters<(typeof client)['vm.delete']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client)['vm.delete']['put']>[0]
            options?: Parameters<(typeof client)['vm.delete']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['vm.delete'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutVmBootKey() {
  return ['vm.boot', '/vm.boot', 'PUT'] as const
}

export function usePutVmBoot<
  TError = Exclude<Awaited<ReturnType<(typeof client)['vm.boot']['put']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['vm.boot']['put']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client)['vm.boot']['put']>[0]
      options?: Parameters<(typeof client)['vm.boot']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutVmBootKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<(typeof client)['vm.boot']['put']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client)['vm.boot']['put']>[0]
        options?: Parameters<(typeof client)['vm.boot']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client)['vm.boot']['put']>[0]
            options?: Parameters<(typeof client)['vm.boot']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['vm.boot'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutVmPauseKey() {
  return ['vm.pause', '/vm.pause', 'PUT'] as const
}

export function usePutVmPause<
  TError = Exclude<Awaited<ReturnType<(typeof client)['vm.pause']['put']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['vm.pause']['put']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client)['vm.pause']['put']>[0]
      options?: Parameters<(typeof client)['vm.pause']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutVmPauseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<(typeof client)['vm.pause']['put']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client)['vm.pause']['put']>[0]
        options?: Parameters<(typeof client)['vm.pause']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client)['vm.pause']['put']>[0]
            options?: Parameters<(typeof client)['vm.pause']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['vm.pause'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutVmResumeKey() {
  return ['vm.resume', '/vm.resume', 'PUT'] as const
}

export function usePutVmResume<
  TError = Exclude<Awaited<ReturnType<(typeof client)['vm.resume']['put']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['vm.resume']['put']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client)['vm.resume']['put']>[0]
      options?: Parameters<(typeof client)['vm.resume']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutVmResumeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<(typeof client)['vm.resume']['put']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client)['vm.resume']['put']>[0]
        options?: Parameters<(typeof client)['vm.resume']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client)['vm.resume']['put']>[0]
            options?: Parameters<(typeof client)['vm.resume']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['vm.resume'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutVmShutdownKey() {
  return ['vm.shutdown', '/vm.shutdown', 'PUT'] as const
}

export function usePutVmShutdown<
  TError = Exclude<Awaited<ReturnType<(typeof client)['vm.shutdown']['put']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['vm.shutdown']['put']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client)['vm.shutdown']['put']>[0]
      options?: Parameters<(typeof client)['vm.shutdown']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutVmShutdownKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<(typeof client)['vm.shutdown']['put']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client)['vm.shutdown']['put']>[0]
        options?: Parameters<(typeof client)['vm.shutdown']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client)['vm.shutdown']['put']>[0]
            options?: Parameters<(typeof client)['vm.shutdown']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['vm.shutdown'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutVmRebootKey() {
  return ['vm.reboot', '/vm.reboot', 'PUT'] as const
}

export function usePutVmReboot<
  TError = Exclude<Awaited<ReturnType<(typeof client)['vm.reboot']['put']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['vm.reboot']['put']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client)['vm.reboot']['put']>[0]
      options?: Parameters<(typeof client)['vm.reboot']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutVmRebootKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<(typeof client)['vm.reboot']['put']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client)['vm.reboot']['put']>[0]
        options?: Parameters<(typeof client)['vm.reboot']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client)['vm.reboot']['put']>[0]
            options?: Parameters<(typeof client)['vm.reboot']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['vm.reboot'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutVmPowerButtonKey() {
  return ['vm.power-button', '/vm.power-button', 'PUT'] as const
}

export function usePutVmPowerButton<
  TError = Exclude<Awaited<ReturnType<(typeof client)['vm.power-button']['put']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['vm.power-button']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client)['vm.power-button']['put']>[0]
      options?: Parameters<(typeof client)['vm.power-button']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutVmPowerButtonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['vm.power-button']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client)['vm.power-button']['put']>[0]
        options?: Parameters<(typeof client)['vm.power-button']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client)['vm.power-button']['put']>[0]
            options?: Parameters<(typeof client)['vm.power-button']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['vm.power-button'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutVmResizeKey() {
  return ['vm.resize', '/vm.resize', 'PUT'] as const
}

export function usePutVmResize<
  TError = Exclude<Awaited<ReturnType<(typeof client)['vm.resize']['put']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['vm.resize']['put']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['vm.resize']['put']>[0]
      options?: Parameters<(typeof client)['vm.resize']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutVmResizeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<(typeof client)['vm.resize']['put']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['vm.resize']['put']>[0]
        options?: Parameters<(typeof client)['vm.resize']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['vm.resize']['put']>[0]
            options?: Parameters<(typeof client)['vm.resize']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['vm.resize'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutVmResizeDiskKey() {
  return ['vm.resize-disk', '/vm.resize-disk', 'PUT'] as const
}

export function usePutVmResizeDisk<
  TError = Exclude<Awaited<ReturnType<(typeof client)['vm.resize-disk']['put']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['vm.resize-disk']['put']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['vm.resize-disk']['put']>[0]
      options?: Parameters<(typeof client)['vm.resize-disk']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutVmResizeDiskKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['vm.resize-disk']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['vm.resize-disk']['put']>[0]
        options?: Parameters<(typeof client)['vm.resize-disk']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['vm.resize-disk']['put']>[0]
            options?: Parameters<(typeof client)['vm.resize-disk']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['vm.resize-disk'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutVmResizeZoneKey() {
  return ['vm.resize-zone', '/vm.resize-zone', 'PUT'] as const
}

export function usePutVmResizeZone<
  TError = Exclude<Awaited<ReturnType<(typeof client)['vm.resize-zone']['put']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['vm.resize-zone']['put']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['vm.resize-zone']['put']>[0]
      options?: Parameters<(typeof client)['vm.resize-zone']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutVmResizeZoneKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['vm.resize-zone']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['vm.resize-zone']['put']>[0]
        options?: Parameters<(typeof client)['vm.resize-zone']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['vm.resize-zone']['put']>[0]
            options?: Parameters<(typeof client)['vm.resize-zone']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['vm.resize-zone'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutVmAddDeviceKey() {
  return ['vm.add-device', '/vm.add-device', 'PUT'] as const
}

export function usePutVmAddDevice<
  TError = Exclude<Awaited<ReturnType<(typeof client)['vm.add-device']['put']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['vm.add-device']['put']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['vm.add-device']['put']>[0]
      options?: Parameters<(typeof client)['vm.add-device']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutVmAddDeviceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['vm.add-device']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['vm.add-device']['put']>[0]
        options?: Parameters<(typeof client)['vm.add-device']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['vm.add-device']['put']>[0]
            options?: Parameters<(typeof client)['vm.add-device']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['vm.add-device'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutVmRemoveDeviceKey() {
  return ['vm.remove-device', '/vm.remove-device', 'PUT'] as const
}

export function usePutVmRemoveDevice<
  TError = Exclude<Awaited<ReturnType<(typeof client)['vm.remove-device']['put']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['vm.remove-device']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['vm.remove-device']['put']>[0]
      options?: Parameters<(typeof client)['vm.remove-device']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutVmRemoveDeviceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['vm.remove-device']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['vm.remove-device']['put']>[0]
        options?: Parameters<(typeof client)['vm.remove-device']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['vm.remove-device']['put']>[0]
            options?: Parameters<(typeof client)['vm.remove-device']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['vm.remove-device'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutVmAddDiskKey() {
  return ['vm.add-disk', '/vm.add-disk', 'PUT'] as const
}

export function usePutVmAddDisk<
  TError = Exclude<Awaited<ReturnType<(typeof client)['vm.add-disk']['put']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['vm.add-disk']['put']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['vm.add-disk']['put']>[0]
      options?: Parameters<(typeof client)['vm.add-disk']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutVmAddDiskKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<(typeof client)['vm.add-disk']['put']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['vm.add-disk']['put']>[0]
        options?: Parameters<(typeof client)['vm.add-disk']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['vm.add-disk']['put']>[0]
            options?: Parameters<(typeof client)['vm.add-disk']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['vm.add-disk'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutVmAddFsKey() {
  return ['vm.add-fs', '/vm.add-fs', 'PUT'] as const
}

export function usePutVmAddFs<
  TError = Exclude<Awaited<ReturnType<(typeof client)['vm.add-fs']['put']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['vm.add-fs']['put']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['vm.add-fs']['put']>[0]
      options?: Parameters<(typeof client)['vm.add-fs']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutVmAddFsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<(typeof client)['vm.add-fs']['put']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['vm.add-fs']['put']>[0]
        options?: Parameters<(typeof client)['vm.add-fs']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['vm.add-fs']['put']>[0]
            options?: Parameters<(typeof client)['vm.add-fs']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['vm.add-fs'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutVmAddGenericVhostUserKey() {
  return ['vm.add-generic-vhost-user', '/vm.add-generic-vhost-user', 'PUT'] as const
}

export function usePutVmAddGenericVhostUser<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['vm.add-generic-vhost-user']['put']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['vm.add-generic-vhost-user']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['vm.add-generic-vhost-user']['put']>[0]
      options?: Parameters<(typeof client)['vm.add-generic-vhost-user']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutVmAddGenericVhostUserKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['vm.add-generic-vhost-user']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['vm.add-generic-vhost-user']['put']>[0]
        options?: Parameters<(typeof client)['vm.add-generic-vhost-user']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['vm.add-generic-vhost-user']['put']>[0]
            options?: Parameters<(typeof client)['vm.add-generic-vhost-user']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['vm.add-generic-vhost-user'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutVmAddPmemKey() {
  return ['vm.add-pmem', '/vm.add-pmem', 'PUT'] as const
}

export function usePutVmAddPmem<
  TError = Exclude<Awaited<ReturnType<(typeof client)['vm.add-pmem']['put']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['vm.add-pmem']['put']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['vm.add-pmem']['put']>[0]
      options?: Parameters<(typeof client)['vm.add-pmem']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutVmAddPmemKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<(typeof client)['vm.add-pmem']['put']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['vm.add-pmem']['put']>[0]
        options?: Parameters<(typeof client)['vm.add-pmem']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['vm.add-pmem']['put']>[0]
            options?: Parameters<(typeof client)['vm.add-pmem']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['vm.add-pmem'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutVmAddNetKey() {
  return ['vm.add-net', '/vm.add-net', 'PUT'] as const
}

export function usePutVmAddNet<
  TError = Exclude<Awaited<ReturnType<(typeof client)['vm.add-net']['put']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['vm.add-net']['put']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['vm.add-net']['put']>[0]
      options?: Parameters<(typeof client)['vm.add-net']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutVmAddNetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<(typeof client)['vm.add-net']['put']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['vm.add-net']['put']>[0]
        options?: Parameters<(typeof client)['vm.add-net']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['vm.add-net']['put']>[0]
            options?: Parameters<(typeof client)['vm.add-net']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['vm.add-net'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutVmAddVsockKey() {
  return ['vm.add-vsock', '/vm.add-vsock', 'PUT'] as const
}

export function usePutVmAddVsock<
  TError = Exclude<Awaited<ReturnType<(typeof client)['vm.add-vsock']['put']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['vm.add-vsock']['put']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['vm.add-vsock']['put']>[0]
      options?: Parameters<(typeof client)['vm.add-vsock']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutVmAddVsockKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<(typeof client)['vm.add-vsock']['put']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['vm.add-vsock']['put']>[0]
        options?: Parameters<(typeof client)['vm.add-vsock']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['vm.add-vsock']['put']>[0]
            options?: Parameters<(typeof client)['vm.add-vsock']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['vm.add-vsock'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutVmAddVdpaKey() {
  return ['vm.add-vdpa', '/vm.add-vdpa', 'PUT'] as const
}

export function usePutVmAddVdpa<
  TError = Exclude<Awaited<ReturnType<(typeof client)['vm.add-vdpa']['put']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['vm.add-vdpa']['put']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['vm.add-vdpa']['put']>[0]
      options?: Parameters<(typeof client)['vm.add-vdpa']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutVmAddVdpaKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<(typeof client)['vm.add-vdpa']['put']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['vm.add-vdpa']['put']>[0]
        options?: Parameters<(typeof client)['vm.add-vdpa']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['vm.add-vdpa']['put']>[0]
            options?: Parameters<(typeof client)['vm.add-vdpa']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['vm.add-vdpa'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutVmAddUserDeviceKey() {
  return ['vm.add-user-device', '/vm.add-user-device', 'PUT'] as const
}

export function usePutVmAddUserDevice<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['vm.add-user-device']['put']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['vm.add-user-device']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['vm.add-user-device']['put']>[0]
      options?: Parameters<(typeof client)['vm.add-user-device']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutVmAddUserDeviceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['vm.add-user-device']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['vm.add-user-device']['put']>[0]
        options?: Parameters<(typeof client)['vm.add-user-device']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['vm.add-user-device']['put']>[0]
            options?: Parameters<(typeof client)['vm.add-user-device']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['vm.add-user-device'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutVmSnapshotKey() {
  return ['vm.snapshot', '/vm.snapshot', 'PUT'] as const
}

export function usePutVmSnapshot<
  TError = Exclude<Awaited<ReturnType<(typeof client)['vm.snapshot']['put']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['vm.snapshot']['put']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['vm.snapshot']['put']>[0]
      options?: Parameters<(typeof client)['vm.snapshot']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutVmSnapshotKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<(typeof client)['vm.snapshot']['put']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['vm.snapshot']['put']>[0]
        options?: Parameters<(typeof client)['vm.snapshot']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['vm.snapshot']['put']>[0]
            options?: Parameters<(typeof client)['vm.snapshot']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['vm.snapshot'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutVmCoredumpKey() {
  return ['vm.coredump', '/vm.coredump', 'PUT'] as const
}

export function usePutVmCoredump<
  TError = Exclude<Awaited<ReturnType<(typeof client)['vm.coredump']['put']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['vm.coredump']['put']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['vm.coredump']['put']>[0]
      options?: Parameters<(typeof client)['vm.coredump']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutVmCoredumpKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<(typeof client)['vm.coredump']['put']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['vm.coredump']['put']>[0]
        options?: Parameters<(typeof client)['vm.coredump']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['vm.coredump']['put']>[0]
            options?: Parameters<(typeof client)['vm.coredump']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['vm.coredump'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutVmNmiKey() {
  return ['vm.nmi', '/vm.nmi', 'PUT'] as const
}

export function usePutVmNmi<
  TError = Exclude<Awaited<ReturnType<(typeof client)['vm.nmi']['put']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['vm.nmi']['put']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client)['vm.nmi']['put']>[0]
      options?: Parameters<(typeof client)['vm.nmi']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutVmNmiKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<(typeof client)['vm.nmi']['put']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client)['vm.nmi']['put']>[0]
        options?: Parameters<(typeof client)['vm.nmi']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client)['vm.nmi']['put']>[0]
            options?: Parameters<(typeof client)['vm.nmi']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['vm.nmi'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutVmRestoreKey() {
  return ['vm.restore', '/vm.restore', 'PUT'] as const
}

export function usePutVmRestore<
  TError = Exclude<Awaited<ReturnType<(typeof client)['vm.restore']['put']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['vm.restore']['put']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['vm.restore']['put']>[0]
      options?: Parameters<(typeof client)['vm.restore']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutVmRestoreKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<(typeof client)['vm.restore']['put']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['vm.restore']['put']>[0]
        options?: Parameters<(typeof client)['vm.restore']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['vm.restore']['put']>[0]
            options?: Parameters<(typeof client)['vm.restore']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['vm.restore'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutVmReceiveMigrationKey() {
  return ['vm.receive-migration', '/vm.receive-migration', 'PUT'] as const
}

export function usePutVmReceiveMigration<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['vm.receive-migration']['put']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['vm.receive-migration']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['vm.receive-migration']['put']>[0]
      options?: Parameters<(typeof client)['vm.receive-migration']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutVmReceiveMigrationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['vm.receive-migration']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['vm.receive-migration']['put']>[0]
        options?: Parameters<(typeof client)['vm.receive-migration']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['vm.receive-migration']['put']>[0]
            options?: Parameters<(typeof client)['vm.receive-migration']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['vm.receive-migration'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutVmSendMigrationKey() {
  return ['vm.send-migration', '/vm.send-migration', 'PUT'] as const
}

export function usePutVmSendMigration<
  TError = Exclude<Awaited<ReturnType<(typeof client)['vm.send-migration']['put']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['vm.send-migration']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['vm.send-migration']['put']>[0]
      options?: Parameters<(typeof client)['vm.send-migration']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutVmSendMigrationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['vm.send-migration']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['vm.send-migration']['put']>[0]
        options?: Parameters<(typeof client)['vm.send-migration']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['vm.send-migration']['put']>[0]
            options?: Parameters<(typeof client)['vm.send-migration']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['vm.send-migration'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutVmCancelMigrationKey() {
  return ['vm.cancel-migration', '/vm.cancel-migration', 'PUT'] as const
}

export function usePutVmCancelMigration<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['vm.cancel-migration']['put']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['vm.cancel-migration']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client)['vm.cancel-migration']['put']>[0]
      options?: Parameters<(typeof client)['vm.cancel-migration']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutVmCancelMigrationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['vm.cancel-migration']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client)['vm.cancel-migration']['put']>[0]
        options?: Parameters<(typeof client)['vm.cancel-migration']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client)['vm.cancel-migration']['put']>[0]
            options?: Parameters<(typeof client)['vm.cancel-migration']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['vm.cancel-migration'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
