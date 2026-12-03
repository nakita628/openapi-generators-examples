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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.detectors.delete.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.detectors.delete.post>[0]
          options?: Parameters<typeof client.detectors.delete.post>[1]
        },
        TOnMutateResult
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.alarms.disable.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.alarms.disable.post>[0]
          options?: Parameters<typeof client.alarms.disable.post>[1]
        },
        TOnMutateResult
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.alarms.enable.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.alarms.enable.post>[0]
          options?: Parameters<typeof client.alarms.enable.post>[1]
        },
        TOnMutateResult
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.inputs.messages.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.inputs.messages.post>[0]
          options?: Parameters<typeof client.inputs.messages.post>[1]
        },
        TOnMutateResult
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.alarms.reset.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.alarms.reset.post>[0]
          options?: Parameters<typeof client.alarms.reset.post>[1]
        },
        TOnMutateResult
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.alarms.snooze.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.alarms.snooze.post>[0]
          options?: Parameters<typeof client.alarms.snooze.post>[1]
        },
        TOnMutateResult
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.detectors.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.detectors.post>[0]
          options?: Parameters<typeof client.detectors.post>[1]
        },
        TOnMutateResult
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
  params: Parameters<typeof client.alarms>[0],
  options?: Parameters<ReturnType<typeof client.alarms>['keyValues']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['alarms', '/alarms/{alarmModelName}/keyValues/', params, keyArgs] as const
}

export function getAlarmsAlarmModelNameKeyValuesIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.alarms>['keyValues']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.alarms>['keyValues']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.alarms>[0],
  options?: Parameters<ReturnType<typeof client.alarms>['keyValues']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.alarms>['keyValues']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAlarmsAlarmModelNameKeyValuesIndexQueryKey>
  >({
    queryKey: getAlarmsAlarmModelNameKeyValuesIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .alarms(params)
        .keyValues.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.alarms>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.alarms>['keyValues']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAlarmsAlarmModelNameKeyValuesIndexQueryKey>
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
      ...getAlarmsAlarmModelNameKeyValuesIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAlarmsAlarmModelNameKeyValuesIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.alarms>['keyValues']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.alarms>['keyValues']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.alarms>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.alarms>['keyValues']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAlarmsAlarmModelNameKeyValuesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.alarms>['keyValues']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAlarmsAlarmModelNameKeyValuesIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDetectorsDetectorModelNameKeyValuesIndexQueryKey(
  params: Parameters<typeof client.detectors>[0],
  options?: Parameters<ReturnType<typeof client.detectors>['keyValues']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['detectors', '/detectors/{detectorModelName}/keyValues/', params, keyArgs] as const
}

export function getDetectorsDetectorModelNameKeyValuesIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.detectors>['keyValues']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.detectors>['keyValues']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.detectors>[0],
  options?: Parameters<ReturnType<typeof client.detectors>['keyValues']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.detectors>['keyValues']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDetectorsDetectorModelNameKeyValuesIndexQueryKey>
  >({
    queryKey: getDetectorsDetectorModelNameKeyValuesIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .detectors(params)
        .keyValues.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.detectors>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.detectors>['keyValues']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDetectorsDetectorModelNameKeyValuesIndexQueryKey>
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
      ...getDetectorsDetectorModelNameKeyValuesIndexQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDetectorsDetectorModelNameKeyValuesIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.detectors>['keyValues']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.detectors>['keyValues']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.detectors>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.detectors>['keyValues']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDetectorsDetectorModelNameKeyValuesIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.detectors>['keyValues']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDetectorsDetectorModelNameKeyValuesIndexQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAlarmsAlarmModelNameQueryKey(
  params: Parameters<typeof client.alarms>[0],
  options?: Parameters<ReturnType<typeof client.alarms>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['alarms', '/alarms/{alarmModelName}', params, keyArgs] as const
}

export function getAlarmsAlarmModelNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.alarms>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.alarms>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.alarms>[0],
  options?: Parameters<ReturnType<typeof client.alarms>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.alarms>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAlarmsAlarmModelNameQueryKey>
  >({
    queryKey: getAlarmsAlarmModelNameQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .alarms(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAlarmsAlarmModelName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.alarms>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.alarms>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.alarms>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.alarms>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAlarmsAlarmModelNameQueryKey>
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
      ...getAlarmsAlarmModelNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAlarmsAlarmModelName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.alarms>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.alarms>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.alarms>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.alarms>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAlarmsAlarmModelNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.alarms>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAlarmsAlarmModelNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDetectorsDetectorModelNameQueryKey(
  params: Parameters<typeof client.detectors>[0],
  options?: Parameters<ReturnType<typeof client.detectors>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['detectors', '/detectors/{detectorModelName}', params, keyArgs] as const
}

export function getDetectorsDetectorModelNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.detectors>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.detectors>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.detectors>[0],
  options?: Parameters<ReturnType<typeof client.detectors>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.detectors>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDetectorsDetectorModelNameQueryKey>
  >({
    queryKey: getDetectorsDetectorModelNameQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .detectors(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDetectorsDetectorModelName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.detectors>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.detectors>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.detectors>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.detectors>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDetectorsDetectorModelNameQueryKey>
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
      ...getDetectorsDetectorModelNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDetectorsDetectorModelName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.detectors>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.detectors>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.detectors>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.detectors>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDetectorsDetectorModelNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.detectors>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDetectorsDetectorModelNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}
