import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getAlarmsKey() {
  return ['alarms'] as const
}

export function getDetectorsKey() {
  return ['detectors'] as const
}

export function getInputsKey() {
  return ['inputs'] as const
}

export function getPostAlarmsAcknowledgeKey() {
  return ['alarms', '/alarms/acknowledge', 'POST'] as const
}

export function usePostAlarmsAcknowledge<
  TError = Exclude<Awaited<ReturnType<typeof client.alarms.acknowledge.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.alarms.acknowledge.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.alarms.acknowledge.post>[0]
      options?: Parameters<typeof client.alarms.acknowledge.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAlarmsAcknowledgeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.alarms.acknowledge.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.alarms.acknowledge.post>[0]
        options?: Parameters<typeof client.alarms.acknowledge.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.alarms.acknowledge.post>[0]
            options?: Parameters<typeof client.alarms.acknowledge.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.alarms.acknowledge.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDetectorsDeleteKey() {
  return ['detectors', '/detectors/delete', 'POST'] as const
}

export function usePostDetectorsDelete<
  TError = Exclude<Awaited<ReturnType<typeof client.detectors.delete.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.detectors.delete.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.detectors.delete.post>[0]
      options?: Parameters<typeof client.detectors.delete.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDetectorsDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.detectors.delete.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.detectors.delete.post>[0]
        options?: Parameters<typeof client.detectors.delete.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.detectors.delete.post>[0]
            options?: Parameters<typeof client.detectors.delete.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.detectors.delete.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAlarmsDisableKey() {
  return ['alarms', '/alarms/disable', 'POST'] as const
}

export function usePostAlarmsDisable<
  TError = Exclude<Awaited<ReturnType<typeof client.alarms.disable.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.alarms.disable.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.alarms.disable.post>[0]
      options?: Parameters<typeof client.alarms.disable.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAlarmsDisableKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.alarms.disable.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.alarms.disable.post>[0]
        options?: Parameters<typeof client.alarms.disable.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.alarms.disable.post>[0]
            options?: Parameters<typeof client.alarms.disable.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.alarms.disable.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAlarmsEnableKey() {
  return ['alarms', '/alarms/enable', 'POST'] as const
}

export function usePostAlarmsEnable<
  TError = Exclude<Awaited<ReturnType<typeof client.alarms.enable.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.alarms.enable.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.alarms.enable.post>[0]
      options?: Parameters<typeof client.alarms.enable.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAlarmsEnableKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.alarms.enable.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.alarms.enable.post>[0]
        options?: Parameters<typeof client.alarms.enable.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.alarms.enable.post>[0]
            options?: Parameters<typeof client.alarms.enable.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.alarms.enable.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostInputsMessagesKey() {
  return ['inputs', '/inputs/messages', 'POST'] as const
}

export function usePostInputsMessages<
  TError = Exclude<Awaited<ReturnType<typeof client.inputs.messages.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.inputs.messages.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.inputs.messages.post>[0]
      options?: Parameters<typeof client.inputs.messages.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostInputsMessagesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.inputs.messages.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.inputs.messages.post>[0]
        options?: Parameters<typeof client.inputs.messages.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.inputs.messages.post>[0]
            options?: Parameters<typeof client.inputs.messages.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.inputs.messages.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAlarmsResetKey() {
  return ['alarms', '/alarms/reset', 'POST'] as const
}

export function usePostAlarmsReset<
  TError = Exclude<Awaited<ReturnType<typeof client.alarms.reset.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.alarms.reset.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.alarms.reset.post>[0]
      options?: Parameters<typeof client.alarms.reset.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAlarmsResetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.alarms.reset.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.alarms.reset.post>[0]
        options?: Parameters<typeof client.alarms.reset.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.alarms.reset.post>[0]
            options?: Parameters<typeof client.alarms.reset.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.alarms.reset.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAlarmsSnoozeKey() {
  return ['alarms', '/alarms/snooze', 'POST'] as const
}

export function usePostAlarmsSnooze<
  TError = Exclude<Awaited<ReturnType<typeof client.alarms.snooze.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.alarms.snooze.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.alarms.snooze.post>[0]
      options?: Parameters<typeof client.alarms.snooze.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAlarmsSnoozeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.alarms.snooze.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.alarms.snooze.post>[0]
        options?: Parameters<typeof client.alarms.snooze.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.alarms.snooze.post>[0]
            options?: Parameters<typeof client.alarms.snooze.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.alarms.snooze.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDetectorsKey() {
  return ['detectors', '/detectors', 'POST'] as const
}

export function usePostDetectors<
  TError = Exclude<Awaited<ReturnType<typeof client.detectors.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.detectors.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.detectors.post>[0]
      options?: Parameters<typeof client.detectors.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDetectorsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.detectors.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.detectors.post>[0]
        options?: Parameters<typeof client.detectors.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.detectors.post>[0]
            options?: Parameters<typeof client.detectors.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.detectors.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAlarmsAlarmModelNameKeyValuesIndexKey(
  params: Parameters<typeof client.alarms>[0],
  options?: Parameters<ReturnType<typeof client.alarms>['keyValues']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['alarms', '/alarms/{alarmModelName}/keyValues/', params, keyArgs] as const
}

export function useGetAlarmsAlarmModelNameKeyValuesIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.alarms>['keyValues']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.alarms>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.alarms>['keyValues']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.alarms>['keyValues']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAlarmsAlarmModelNameKeyValuesIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.alarms>['keyValues']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.alarms(params).keyValues.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAlarmsAlarmModelNameKeyValuesIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.alarms>['keyValues']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.alarms>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.alarms>['keyValues']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.alarms>['keyValues']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAlarmsAlarmModelNameKeyValuesIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.alarms>['keyValues']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.alarms(params).keyValues.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDetectorsDetectorModelNameKeyValuesIndexKey(
  params: Parameters<typeof client.detectors>[0],
  options?: Parameters<ReturnType<typeof client.detectors>['keyValues']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['detectors', '/detectors/{detectorModelName}/keyValues/', params, keyArgs] as const
}

export function useGetDetectorsDetectorModelNameKeyValuesIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.detectors>['keyValues']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.detectors>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.detectors>['keyValues']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.detectors>['keyValues']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDetectorsDetectorModelNameKeyValuesIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.detectors>['keyValues']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.detectors(params).keyValues.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDetectorsDetectorModelNameKeyValuesIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.detectors>['keyValues']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.detectors>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.detectors>['keyValues']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.detectors>['keyValues']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDetectorsDetectorModelNameKeyValuesIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.detectors>['keyValues']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.detectors(params).keyValues.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAlarmsAlarmModelNameKey(
  params: Parameters<typeof client.alarms>[0],
  options?: Parameters<ReturnType<typeof client.alarms>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['alarms', '/alarms/{alarmModelName}', params, keyArgs] as const
}

export function useGetAlarmsAlarmModelName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.alarms>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.alarms>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.alarms>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.alarms>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAlarmsAlarmModelNameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.alarms>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.alarms(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAlarmsAlarmModelName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.alarms>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.alarms>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.alarms>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.alarms>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAlarmsAlarmModelNameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.alarms>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.alarms(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDetectorsDetectorModelNameKey(
  params: Parameters<typeof client.detectors>[0],
  options?: Parameters<ReturnType<typeof client.detectors>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['detectors', '/detectors/{detectorModelName}', params, keyArgs] as const
}

export function useGetDetectorsDetectorModelName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.detectors>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.detectors>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.detectors>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.detectors>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDetectorsDetectorModelNameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.detectors>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.detectors(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDetectorsDetectorModelName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.detectors>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.detectors>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.detectors>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.detectors>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDetectorsDetectorModelNameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.detectors>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.detectors(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
