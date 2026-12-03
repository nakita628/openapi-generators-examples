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

export function getAlarmsKey() {
  return ['alarms'] as const
}

export function getDetectorsKey() {
  return ['detectors'] as const
}

export function getInputsKey() {
  return ['inputs'] as const
}

export function getPostAlarmsAcknowledgeMutationKey() {
  return ['alarms', '/alarms/acknowledge', 'POST'] as const
}

export function getPostAlarmsAcknowledgeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.alarms.acknowledge.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.alarms.acknowledge.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.alarms.acknowledge.post>[0]
      options?: Parameters<typeof client.alarms.acknowledge.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAlarmsAcknowledgeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.alarms.acknowledge.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAlarmsAcknowledge<
  TError = Exclude<Awaited<ReturnType<typeof client.alarms.acknowledge.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.alarms.acknowledge.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.alarms.acknowledge.post>[0]
            options?: Parameters<typeof client.alarms.acknowledge.post>[1]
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
  const mutationDefaults = getPostAlarmsAcknowledgeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostDetectorsDeleteMutationKey() {
  return ['detectors', '/detectors/delete', 'POST'] as const
}

export function getPostDetectorsDeleteMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.detectors.delete.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.detectors.delete.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.detectors.delete.post>[0]
      options?: Parameters<typeof client.detectors.delete.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDetectorsDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.detectors.delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDetectorsDelete<
  TError = Exclude<Awaited<ReturnType<typeof client.detectors.delete.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.detectors.delete.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.detectors.delete.post>[0]
            options?: Parameters<typeof client.detectors.delete.post>[1]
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
  const mutationDefaults = getPostDetectorsDeleteMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAlarmsDisableMutationKey() {
  return ['alarms', '/alarms/disable', 'POST'] as const
}

export function getPostAlarmsDisableMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.alarms.disable.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.alarms.disable.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.alarms.disable.post>[0]
      options?: Parameters<typeof client.alarms.disable.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAlarmsDisableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.alarms.disable.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAlarmsDisable<
  TError = Exclude<Awaited<ReturnType<typeof client.alarms.disable.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.alarms.disable.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.alarms.disable.post>[0]
            options?: Parameters<typeof client.alarms.disable.post>[1]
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
  const mutationDefaults = getPostAlarmsDisableMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAlarmsEnableMutationKey() {
  return ['alarms', '/alarms/enable', 'POST'] as const
}

export function getPostAlarmsEnableMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.alarms.enable.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.alarms.enable.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.alarms.enable.post>[0]
      options?: Parameters<typeof client.alarms.enable.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAlarmsEnableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.alarms.enable.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAlarmsEnable<
  TError = Exclude<Awaited<ReturnType<typeof client.alarms.enable.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.alarms.enable.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.alarms.enable.post>[0]
            options?: Parameters<typeof client.alarms.enable.post>[1]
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
  const mutationDefaults = getPostAlarmsEnableMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostInputsMessagesMutationKey() {
  return ['inputs', '/inputs/messages', 'POST'] as const
}

export function getPostInputsMessagesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.inputs.messages.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.inputs.messages.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.inputs.messages.post>[0]
      options?: Parameters<typeof client.inputs.messages.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInputsMessagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.inputs.messages.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostInputsMessages<
  TError = Exclude<Awaited<ReturnType<typeof client.inputs.messages.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.inputs.messages.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.inputs.messages.post>[0]
            options?: Parameters<typeof client.inputs.messages.post>[1]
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
  const mutationDefaults = getPostInputsMessagesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAlarmsResetMutationKey() {
  return ['alarms', '/alarms/reset', 'POST'] as const
}

export function getPostAlarmsResetMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.alarms.reset.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.alarms.reset.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.alarms.reset.post>[0]
      options?: Parameters<typeof client.alarms.reset.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAlarmsResetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.alarms.reset.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAlarmsReset<
  TError = Exclude<Awaited<ReturnType<typeof client.alarms.reset.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.alarms.reset.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.alarms.reset.post>[0]
            options?: Parameters<typeof client.alarms.reset.post>[1]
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
  const mutationDefaults = getPostAlarmsResetMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAlarmsSnoozeMutationKey() {
  return ['alarms', '/alarms/snooze', 'POST'] as const
}

export function getPostAlarmsSnoozeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.alarms.snooze.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.alarms.snooze.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.alarms.snooze.post>[0]
      options?: Parameters<typeof client.alarms.snooze.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAlarmsSnoozeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.alarms.snooze.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAlarmsSnooze<
  TError = Exclude<Awaited<ReturnType<typeof client.alarms.snooze.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.alarms.snooze.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.alarms.snooze.post>[0]
            options?: Parameters<typeof client.alarms.snooze.post>[1]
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
  const mutationDefaults = getPostAlarmsSnoozeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostDetectorsMutationKey() {
  return ['detectors', '/detectors', 'POST'] as const
}

export function getPostDetectorsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.detectors.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.detectors.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.detectors.post>[0]
      options?: Parameters<typeof client.detectors.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDetectorsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.detectors.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDetectors<
  TError = Exclude<Awaited<ReturnType<typeof client.detectors.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.detectors.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.detectors.post>[0]
            options?: Parameters<typeof client.detectors.post>[1]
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
  const mutationDefaults = getPostDetectorsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAlarmsAlarmModelNameKeyValuesIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.alarms>[0]>,
  options?: Parameters<ReturnType<typeof client.alarms>['keyValues']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['alarms', '/alarms/{alarmModelName}/keyValues/', toValue(params), keyArgs] as const
}

export function getAlarmsAlarmModelNameKeyValuesIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.alarms>[0]>,
  options?: Parameters<ReturnType<typeof client.alarms>['keyValues']['get']>[0],
) {
  return {
    queryKey: computed(() => getAlarmsAlarmModelNameKeyValuesIndexQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .alarms(toValue(params))
        .keyValues.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAlarmsAlarmModelNameKeyValuesIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.alarms>['keyValues']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.alarms>['keyValues']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.alarms>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.alarms>['keyValues']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.alarms>['keyValues']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAlarmsAlarmModelNameKeyValuesIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.alarms>['keyValues']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getAlarmsAlarmModelNameKeyValuesIndexQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .alarms(toValue(params))
          .keyValues.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDetectorsDetectorModelNameKeyValuesIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.detectors>[0]>,
  options?: Parameters<ReturnType<typeof client.detectors>['keyValues']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'detectors',
    '/detectors/{detectorModelName}/keyValues/',
    toValue(params),
    keyArgs,
  ] as const
}

export function getDetectorsDetectorModelNameKeyValuesIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.detectors>[0]>,
  options?: Parameters<ReturnType<typeof client.detectors>['keyValues']['get']>[0],
) {
  return {
    queryKey: computed(() => getDetectorsDetectorModelNameKeyValuesIndexQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .detectors(toValue(params))
        .keyValues.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDetectorsDetectorModelNameKeyValuesIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.detectors>['keyValues']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.detectors>['keyValues']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.detectors>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.detectors>['keyValues']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.detectors>['keyValues']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDetectorsDetectorModelNameKeyValuesIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.detectors>['keyValues']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getDetectorsDetectorModelNameKeyValuesIndexQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .detectors(toValue(params))
          .keyValues.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAlarmsAlarmModelNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.alarms>[0]>,
  options?: Parameters<ReturnType<typeof client.alarms>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['alarms', '/alarms/{alarmModelName}', toValue(params), keyArgs] as const
}

export function getAlarmsAlarmModelNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.alarms>[0]>,
  options?: Parameters<ReturnType<typeof client.alarms>['get']>[0],
) {
  return {
    queryKey: computed(() => getAlarmsAlarmModelNameQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .alarms(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAlarmsAlarmModelName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.alarms>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.alarms>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.alarms>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.alarms>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.alarms>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAlarmsAlarmModelNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.alarms>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAlarmsAlarmModelNameQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .alarms(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDetectorsDetectorModelNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.detectors>[0]>,
  options?: Parameters<ReturnType<typeof client.detectors>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['detectors', '/detectors/{detectorModelName}', toValue(params), keyArgs] as const
}

export function getDetectorsDetectorModelNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.detectors>[0]>,
  options?: Parameters<ReturnType<typeof client.detectors>['get']>[0],
) {
  return {
    queryKey: computed(() => getDetectorsDetectorModelNameQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .detectors(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDetectorsDetectorModelName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.detectors>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.detectors>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.detectors>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.detectors>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.detectors>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDetectorsDetectorModelNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.detectors>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDetectorsDetectorModelNameQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .detectors(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
