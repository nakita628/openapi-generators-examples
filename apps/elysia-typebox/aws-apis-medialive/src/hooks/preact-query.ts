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

export function getProdKey() {
  return ['prod'] as const
}

export function getPostProdInputDevicesInputDeviceIdAcceptMutationKey() {
  return ['prod', '/prod/inputDevices/{inputDeviceId}/accept', 'POST'] as const
}

export function getPostProdInputDevicesInputDeviceIdAcceptMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.inputDevices>['accept']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.prod.inputDevices>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.prod.inputDevices>['accept']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.prod.inputDevices>['accept']['post']>[0]
      options?: Parameters<ReturnType<typeof client.prod.inputDevices>['accept']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProdInputDevicesInputDeviceIdAcceptMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.prod.inputDevices(params).accept.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProdInputDevicesInputDeviceIdAccept<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.inputDevices>['accept']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.prod.inputDevices>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.prod.inputDevices>['accept']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.prod.inputDevices>['accept']['post']>[0]
          options?: Parameters<ReturnType<typeof client.prod.inputDevices>['accept']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProdInputDevicesInputDeviceIdAcceptMutationOptions<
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

export function getPostProdBatchDeleteMutationKey() {
  return ['prod', '/prod/batch/delete', 'POST'] as const
}

export function getPostProdBatchDeleteMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.prod.batch.delete.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.prod.batch.delete.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.prod.batch.delete.post>[0]
      options?: Parameters<typeof client.prod.batch.delete.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProdBatchDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.prod.batch.delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProdBatchDelete<
  TError = Exclude<Awaited<ReturnType<typeof client.prod.batch.delete.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.prod.batch.delete.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.prod.batch.delete.post>[0]
          options?: Parameters<typeof client.prod.batch.delete.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProdBatchDeleteMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostProdBatchStartMutationKey() {
  return ['prod', '/prod/batch/start', 'POST'] as const
}

export function getPostProdBatchStartMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.prod.batch.start.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.prod.batch.start.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.prod.batch.start.post>[0]
      options?: Parameters<typeof client.prod.batch.start.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProdBatchStartMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.prod.batch.start.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProdBatchStart<
  TError = Exclude<Awaited<ReturnType<typeof client.prod.batch.start.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.prod.batch.start.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.prod.batch.start.post>[0]
          options?: Parameters<typeof client.prod.batch.start.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProdBatchStartMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostProdBatchStopMutationKey() {
  return ['prod', '/prod/batch/stop', 'POST'] as const
}

export function getPostProdBatchStopMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.prod.batch.stop.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.prod.batch.stop.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.prod.batch.stop.post>[0]
      options?: Parameters<typeof client.prod.batch.stop.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProdBatchStopMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.prod.batch.stop.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProdBatchStop<
  TError = Exclude<Awaited<ReturnType<typeof client.prod.batch.stop.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.prod.batch.stop.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.prod.batch.stop.post>[0]
          options?: Parameters<typeof client.prod.batch.stop.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProdBatchStopMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getProdChannelsChannelIdScheduleQueryKey(
  params: Parameters<typeof client.prod.channels>[0],
  options?: Parameters<ReturnType<typeof client.prod.channels>['schedule']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['prod', '/prod/channels/{channelId}/schedule', params, keyArgs] as const
}

export function getProdChannelsChannelIdScheduleQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.prod.channels>['schedule']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.channels>['schedule']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.prod.channels>[0],
  options?: Parameters<ReturnType<typeof client.prod.channels>['schedule']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.prod.channels>['schedule']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProdChannelsChannelIdScheduleQueryKey>
  >({
    queryKey: getProdChannelsChannelIdScheduleQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.prod
        .channels(params)
        .schedule.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProdChannelsChannelIdSchedule<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.prod.channels>['schedule']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.channels>['schedule']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.prod.channels>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.prod.channels>['schedule']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProdChannelsChannelIdScheduleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.prod.channels>['schedule']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProdChannelsChannelIdScheduleQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProdChannelsChannelIdSchedule<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.prod.channels>['schedule']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.channels>['schedule']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.prod.channels>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.prod.channels>['schedule']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProdChannelsChannelIdScheduleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.prod.channels>['schedule']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProdChannelsChannelIdScheduleQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutProdChannelsChannelIdScheduleMutationKey() {
  return ['prod', '/prod/channels/{channelId}/schedule', 'PUT'] as const
}

export function getPutProdChannelsChannelIdScheduleMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.channels>['schedule']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.prod.channels>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.prod.channels>['schedule']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.prod.channels>['schedule']['put']>[0]
      options?: Parameters<ReturnType<typeof client.prod.channels>['schedule']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutProdChannelsChannelIdScheduleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.prod.channels(params).schedule.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutProdChannelsChannelIdSchedule<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.channels>['schedule']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.prod.channels>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.prod.channels>['schedule']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.prod.channels>['schedule']['put']>[0]
          options?: Parameters<ReturnType<typeof client.prod.channels>['schedule']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutProdChannelsChannelIdScheduleMutationOptions<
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

export function getDeleteProdChannelsChannelIdScheduleMutationKey() {
  return ['prod', '/prod/channels/{channelId}/schedule', 'DELETE'] as const
}

export function getDeleteProdChannelsChannelIdScheduleMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.channels>['schedule']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.prod.channels>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.prod.channels>['schedule']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.prod.channels>['schedule']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.prod.channels>['schedule']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteProdChannelsChannelIdScheduleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.prod.channels(params).schedule.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteProdChannelsChannelIdSchedule<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.channels>['schedule']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.prod.channels>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.prod.channels>['schedule']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.prod.channels>['schedule']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.prod.channels>['schedule']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteProdChannelsChannelIdScheduleMutationOptions<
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

export function getPostProdInputDevicesInputDeviceIdCancelMutationKey() {
  return ['prod', '/prod/inputDevices/{inputDeviceId}/cancel', 'POST'] as const
}

export function getPostProdInputDevicesInputDeviceIdCancelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.inputDevices>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.prod.inputDevices>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.prod.inputDevices>['cancel']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.prod.inputDevices>['cancel']['post']>[0]
      options?: Parameters<ReturnType<typeof client.prod.inputDevices>['cancel']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProdInputDevicesInputDeviceIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.prod.inputDevices(params).cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProdInputDevicesInputDeviceIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.inputDevices>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.prod.inputDevices>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.prod.inputDevices>['cancel']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.prod.inputDevices>['cancel']['post']>[0]
          options?: Parameters<ReturnType<typeof client.prod.inputDevices>['cancel']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProdInputDevicesInputDeviceIdCancelMutationOptions<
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

export function getPostProdClaimDeviceMutationKey() {
  return ['prod', '/prod/claimDevice', 'POST'] as const
}

export function getPostProdClaimDeviceMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.prod.claimDevice.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.prod.claimDevice.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.prod.claimDevice.post>[0]
      options?: Parameters<typeof client.prod.claimDevice.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProdClaimDeviceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.prod.claimDevice.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProdClaimDevice<
  TError = Exclude<Awaited<ReturnType<typeof client.prod.claimDevice.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.prod.claimDevice.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.prod.claimDevice.post>[0]
          options?: Parameters<typeof client.prod.claimDevice.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProdClaimDeviceMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getProdChannelsQueryKey(options?: Parameters<typeof client.prod.channels.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['prod', '/prod/channels', keyArgs] as const
}

export function getProdChannelsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.prod.channels.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.prod.channels.get>>['error'], null>,
>(options?: Parameters<typeof client.prod.channels.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.prod.channels.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getProdChannelsQueryKey>
  >({
    queryKey: getProdChannelsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.prod.channels.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useProdChannels<
  TData = Extract<Awaited<ReturnType<typeof client.prod.channels.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.prod.channels.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.prod.channels.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getProdChannelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.prod.channels.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getProdChannelsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseProdChannels<
  TData = Extract<Awaited<ReturnType<typeof client.prod.channels.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.prod.channels.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.prod.channels.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getProdChannelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.prod.channels.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getProdChannelsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostProdChannelsMutationKey() {
  return ['prod', '/prod/channels', 'POST'] as const
}

export function getPostProdChannelsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.prod.channels.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.prod.channels.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.prod.channels.post>[0]
      options?: Parameters<typeof client.prod.channels.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProdChannelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.prod.channels.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProdChannels<
  TError = Exclude<Awaited<ReturnType<typeof client.prod.channels.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.prod.channels.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.prod.channels.post>[0]
          options?: Parameters<typeof client.prod.channels.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProdChannelsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getProdInputsQueryKey(options?: Parameters<typeof client.prod.inputs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['prod', '/prod/inputs', keyArgs] as const
}

export function getProdInputsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.prod.inputs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.prod.inputs.get>>['error'], null>,
>(options?: Parameters<typeof client.prod.inputs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.prod.inputs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getProdInputsQueryKey>
  >({
    queryKey: getProdInputsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.prod.inputs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useProdInputs<
  TData = Extract<Awaited<ReturnType<typeof client.prod.inputs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.prod.inputs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.prod.inputs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getProdInputsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.prod.inputs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getProdInputsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseProdInputs<
  TData = Extract<Awaited<ReturnType<typeof client.prod.inputs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.prod.inputs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.prod.inputs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getProdInputsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.prod.inputs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getProdInputsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostProdInputsMutationKey() {
  return ['prod', '/prod/inputs', 'POST'] as const
}

export function getPostProdInputsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.prod.inputs.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.prod.inputs.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.prod.inputs.post>[0]
      options?: Parameters<typeof client.prod.inputs.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProdInputsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.prod.inputs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProdInputs<
  TError = Exclude<Awaited<ReturnType<typeof client.prod.inputs.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.prod.inputs.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.prod.inputs.post>[0]
          options?: Parameters<typeof client.prod.inputs.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProdInputsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getProdInputSecurityGroupsQueryKey(
  options?: Parameters<typeof client.prod.inputSecurityGroups.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['prod', '/prod/inputSecurityGroups', keyArgs] as const
}

export function getProdInputSecurityGroupsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.prod.inputSecurityGroups.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.prod.inputSecurityGroups.get>>['error'], null>,
>(options?: Parameters<typeof client.prod.inputSecurityGroups.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.prod.inputSecurityGroups.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProdInputSecurityGroupsQueryKey>
  >({
    queryKey: getProdInputSecurityGroupsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.prod.inputSecurityGroups.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useProdInputSecurityGroups<
  TData = Extract<
    Awaited<ReturnType<typeof client.prod.inputSecurityGroups.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.prod.inputSecurityGroups.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.prod.inputSecurityGroups.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProdInputSecurityGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.prod.inputSecurityGroups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getProdInputSecurityGroupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseProdInputSecurityGroups<
  TData = Extract<
    Awaited<ReturnType<typeof client.prod.inputSecurityGroups.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.prod.inputSecurityGroups.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.prod.inputSecurityGroups.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProdInputSecurityGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.prod.inputSecurityGroups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getProdInputSecurityGroupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostProdInputSecurityGroupsMutationKey() {
  return ['prod', '/prod/inputSecurityGroups', 'POST'] as const
}

export function getPostProdInputSecurityGroupsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.prod.inputSecurityGroups.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.prod.inputSecurityGroups.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.prod.inputSecurityGroups.post>[0]
      options?: Parameters<typeof client.prod.inputSecurityGroups.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProdInputSecurityGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.prod.inputSecurityGroups.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProdInputSecurityGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.prod.inputSecurityGroups.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.prod.inputSecurityGroups.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.prod.inputSecurityGroups.post>[0]
          options?: Parameters<typeof client.prod.inputSecurityGroups.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProdInputSecurityGroupsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getProdMultiplexesQueryKey(
  options?: Parameters<typeof client.prod.multiplexes.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['prod', '/prod/multiplexes', keyArgs] as const
}

export function getProdMultiplexesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.prod.multiplexes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.prod.multiplexes.get>>['error'], null>,
>(options?: Parameters<typeof client.prod.multiplexes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.prod.multiplexes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getProdMultiplexesQueryKey>
  >({
    queryKey: getProdMultiplexesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.prod.multiplexes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useProdMultiplexes<
  TData = Extract<Awaited<ReturnType<typeof client.prod.multiplexes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.prod.multiplexes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.prod.multiplexes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getProdMultiplexesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.prod.multiplexes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getProdMultiplexesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseProdMultiplexes<
  TData = Extract<Awaited<ReturnType<typeof client.prod.multiplexes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.prod.multiplexes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.prod.multiplexes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getProdMultiplexesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.prod.multiplexes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getProdMultiplexesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostProdMultiplexesMutationKey() {
  return ['prod', '/prod/multiplexes', 'POST'] as const
}

export function getPostProdMultiplexesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.prod.multiplexes.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.prod.multiplexes.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.prod.multiplexes.post>[0]
      options?: Parameters<typeof client.prod.multiplexes.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProdMultiplexesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.prod.multiplexes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProdMultiplexes<
  TError = Exclude<Awaited<ReturnType<typeof client.prod.multiplexes.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.prod.multiplexes.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.prod.multiplexes.post>[0]
          options?: Parameters<typeof client.prod.multiplexes.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProdMultiplexesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getProdMultiplexesMultiplexIdProgramsQueryKey(
  params: Parameters<typeof client.prod.multiplexes>[0],
  options?: Parameters<ReturnType<typeof client.prod.multiplexes>['programs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['prod', '/prod/multiplexes/{multiplexId}/programs', params, keyArgs] as const
}

export function getProdMultiplexesMultiplexIdProgramsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.prod.multiplexes>['programs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.multiplexes>['programs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.prod.multiplexes>[0],
  options?: Parameters<ReturnType<typeof client.prod.multiplexes>['programs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.prod.multiplexes>['programs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProdMultiplexesMultiplexIdProgramsQueryKey>
  >({
    queryKey: getProdMultiplexesMultiplexIdProgramsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.prod
        .multiplexes(params)
        .programs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProdMultiplexesMultiplexIdPrograms<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.prod.multiplexes>['programs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.multiplexes>['programs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.prod.multiplexes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.prod.multiplexes>['programs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProdMultiplexesMultiplexIdProgramsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.prod.multiplexes>['programs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProdMultiplexesMultiplexIdProgramsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProdMultiplexesMultiplexIdPrograms<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.prod.multiplexes>['programs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.multiplexes>['programs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.prod.multiplexes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.prod.multiplexes>['programs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProdMultiplexesMultiplexIdProgramsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.prod.multiplexes>['programs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProdMultiplexesMultiplexIdProgramsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostProdMultiplexesMultiplexIdProgramsMutationKey() {
  return ['prod', '/prod/multiplexes/{multiplexId}/programs', 'POST'] as const
}

export function getPostProdMultiplexesMultiplexIdProgramsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.multiplexes>['programs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.prod.multiplexes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.prod.multiplexes>['programs']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.prod.multiplexes>['programs']['post']>[0]
      options?: Parameters<ReturnType<typeof client.prod.multiplexes>['programs']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProdMultiplexesMultiplexIdProgramsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.prod.multiplexes(params).programs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProdMultiplexesMultiplexIdPrograms<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.multiplexes>['programs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.prod.multiplexes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.prod.multiplexes>['programs']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.prod.multiplexes>['programs']['post']>[0]
          options?: Parameters<ReturnType<typeof client.prod.multiplexes>['programs']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProdMultiplexesMultiplexIdProgramsMutationOptions<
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

export function getPostProdInputsInputIdPartnersMutationKey() {
  return ['prod', '/prod/inputs/{inputId}/partners', 'POST'] as const
}

export function getPostProdInputsInputIdPartnersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.inputs>['partners']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.prod.inputs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.prod.inputs>['partners']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.prod.inputs>['partners']['post']>[0]
      options?: Parameters<ReturnType<typeof client.prod.inputs>['partners']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProdInputsInputIdPartnersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.prod.inputs(params).partners.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProdInputsInputIdPartners<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.inputs>['partners']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.prod.inputs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.prod.inputs>['partners']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.prod.inputs>['partners']['post']>[0]
          options?: Parameters<ReturnType<typeof client.prod.inputs>['partners']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProdInputsInputIdPartnersMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getProdTagsResourceArnQueryKey(params: Parameters<typeof client.prod.tags>[0]) {
  return ['prod', '/prod/tags/{resource-arn}', params] as const
}

export function getProdTagsResourceArnQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.prod.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.prod.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.prod.tags>[0],
  options?: Parameters<ReturnType<typeof client.prod.tags>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.prod.tags>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProdTagsResourceArnQueryKey>
  >({
    queryKey: getProdTagsResourceArnQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.prod
        .tags(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProdTagsResourceArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.prod.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.prod.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.prod.tags>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.prod.tags>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProdTagsResourceArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.prod.tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProdTagsResourceArnQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProdTagsResourceArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.prod.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.prod.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.prod.tags>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.prod.tags>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProdTagsResourceArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.prod.tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProdTagsResourceArnQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostProdTagsResourceArnMutationKey() {
  return ['prod', '/prod/tags/{resource-arn}', 'POST'] as const
}

export function getPostProdTagsResourceArnMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.prod.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.prod.tags>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.prod.tags>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.prod.tags>['post']>[0]
      options?: Parameters<ReturnType<typeof client.prod.tags>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProdTagsResourceArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.prod.tags(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProdTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.prod.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.prod.tags>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.prod.tags>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.prod.tags>['post']>[0]
          options?: Parameters<ReturnType<typeof client.prod.tags>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProdTagsResourceArnMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getProdChannelsChannelIdQueryKey(
  params: Parameters<typeof client.prod.channels>[0],
) {
  return ['prod', '/prod/channels/{channelId}', params] as const
}

export function getProdChannelsChannelIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.prod.channels>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.channels>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.prod.channels>[0],
  options?: Parameters<ReturnType<typeof client.prod.channels>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.prod.channels>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProdChannelsChannelIdQueryKey>
  >({
    queryKey: getProdChannelsChannelIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.prod
        .channels(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProdChannelsChannelId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.prod.channels>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.channels>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.prod.channels>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.prod.channels>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProdChannelsChannelIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.prod.channels>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProdChannelsChannelIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProdChannelsChannelId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.prod.channels>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.channels>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.prod.channels>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.prod.channels>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProdChannelsChannelIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.prod.channels>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProdChannelsChannelIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutProdChannelsChannelIdMutationKey() {
  return ['prod', '/prod/channels/{channelId}', 'PUT'] as const
}

export function getPutProdChannelsChannelIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.channels>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.prod.channels>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.prod.channels>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.prod.channels>['put']>[0]
      options?: Parameters<ReturnType<typeof client.prod.channels>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutProdChannelsChannelIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.prod.channels(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutProdChannelsChannelId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.channels>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.prod.channels>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.prod.channels>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.prod.channels>['put']>[0]
          options?: Parameters<ReturnType<typeof client.prod.channels>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutProdChannelsChannelIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteProdChannelsChannelIdMutationKey() {
  return ['prod', '/prod/channels/{channelId}', 'DELETE'] as const
}

export function getDeleteProdChannelsChannelIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.channels>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.prod.channels>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.prod.channels>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.prod.channels>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.prod.channels>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteProdChannelsChannelIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.prod.channels(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteProdChannelsChannelId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.channels>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.prod.channels>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.prod.channels>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.prod.channels>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.prod.channels>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteProdChannelsChannelIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getProdInputsInputIdQueryKey(params: Parameters<typeof client.prod.inputs>[0]) {
  return ['prod', '/prod/inputs/{inputId}', params] as const
}

export function getProdInputsInputIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.prod.inputs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.inputs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.prod.inputs>[0],
  options?: Parameters<ReturnType<typeof client.prod.inputs>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.prod.inputs>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProdInputsInputIdQueryKey>
  >({
    queryKey: getProdInputsInputIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.prod
        .inputs(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProdInputsInputId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.prod.inputs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.inputs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.prod.inputs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.prod.inputs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProdInputsInputIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.prod.inputs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getProdInputsInputIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseProdInputsInputId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.prod.inputs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.inputs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.prod.inputs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.prod.inputs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProdInputsInputIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.prod.inputs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getProdInputsInputIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutProdInputsInputIdMutationKey() {
  return ['prod', '/prod/inputs/{inputId}', 'PUT'] as const
}

export function getPutProdInputsInputIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.inputs>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.prod.inputs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.prod.inputs>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.prod.inputs>['put']>[0]
      options?: Parameters<ReturnType<typeof client.prod.inputs>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutProdInputsInputIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.prod.inputs(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutProdInputsInputId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.inputs>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.prod.inputs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.prod.inputs>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.prod.inputs>['put']>[0]
          options?: Parameters<ReturnType<typeof client.prod.inputs>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutProdInputsInputIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteProdInputsInputIdMutationKey() {
  return ['prod', '/prod/inputs/{inputId}', 'DELETE'] as const
}

export function getDeleteProdInputsInputIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.inputs>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.prod.inputs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.prod.inputs>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.prod.inputs>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.prod.inputs>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteProdInputsInputIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.prod.inputs(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteProdInputsInputId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.inputs>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.prod.inputs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.prod.inputs>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.prod.inputs>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.prod.inputs>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteProdInputsInputIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getProdInputSecurityGroupsInputSecurityGroupIdQueryKey(
  params: Parameters<typeof client.prod.inputSecurityGroups>[0],
) {
  return ['prod', '/prod/inputSecurityGroups/{inputSecurityGroupId}', params] as const
}

export function getProdInputSecurityGroupsInputSecurityGroupIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.prod.inputSecurityGroups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.inputSecurityGroups>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.prod.inputSecurityGroups>[0],
  options?: Parameters<ReturnType<typeof client.prod.inputSecurityGroups>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.prod.inputSecurityGroups>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProdInputSecurityGroupsInputSecurityGroupIdQueryKey>
  >({
    queryKey: getProdInputSecurityGroupsInputSecurityGroupIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.prod
        .inputSecurityGroups(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProdInputSecurityGroupsInputSecurityGroupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.prod.inputSecurityGroups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.inputSecurityGroups>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.prod.inputSecurityGroups>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.prod.inputSecurityGroups>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProdInputSecurityGroupsInputSecurityGroupIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.prod.inputSecurityGroups>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProdInputSecurityGroupsInputSecurityGroupIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProdInputSecurityGroupsInputSecurityGroupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.prod.inputSecurityGroups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.inputSecurityGroups>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.prod.inputSecurityGroups>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.prod.inputSecurityGroups>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProdInputSecurityGroupsInputSecurityGroupIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.prod.inputSecurityGroups>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProdInputSecurityGroupsInputSecurityGroupIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutProdInputSecurityGroupsInputSecurityGroupIdMutationKey() {
  return ['prod', '/prod/inputSecurityGroups/{inputSecurityGroupId}', 'PUT'] as const
}

export function getPutProdInputSecurityGroupsInputSecurityGroupIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.inputSecurityGroups>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.prod.inputSecurityGroups>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.prod.inputSecurityGroups>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.prod.inputSecurityGroups>['put']>[0]
      options?: Parameters<ReturnType<typeof client.prod.inputSecurityGroups>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutProdInputSecurityGroupsInputSecurityGroupIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.prod.inputSecurityGroups(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutProdInputSecurityGroupsInputSecurityGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.inputSecurityGroups>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.prod.inputSecurityGroups>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.prod.inputSecurityGroups>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.prod.inputSecurityGroups>['put']>[0]
          options?: Parameters<ReturnType<typeof client.prod.inputSecurityGroups>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutProdInputSecurityGroupsInputSecurityGroupIdMutationOptions<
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

export function getDeleteProdInputSecurityGroupsInputSecurityGroupIdMutationKey() {
  return ['prod', '/prod/inputSecurityGroups/{inputSecurityGroupId}', 'DELETE'] as const
}

export function getDeleteProdInputSecurityGroupsInputSecurityGroupIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.inputSecurityGroups>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.prod.inputSecurityGroups>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.prod.inputSecurityGroups>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.prod.inputSecurityGroups>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.prod.inputSecurityGroups>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteProdInputSecurityGroupsInputSecurityGroupIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.prod.inputSecurityGroups(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteProdInputSecurityGroupsInputSecurityGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.inputSecurityGroups>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.prod.inputSecurityGroups>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.prod.inputSecurityGroups>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.prod.inputSecurityGroups>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.prod.inputSecurityGroups>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteProdInputSecurityGroupsInputSecurityGroupIdMutationOptions<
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

export function getProdMultiplexesMultiplexIdQueryKey(
  params: Parameters<typeof client.prod.multiplexes>[0],
) {
  return ['prod', '/prod/multiplexes/{multiplexId}', params] as const
}

export function getProdMultiplexesMultiplexIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.prod.multiplexes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.multiplexes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.prod.multiplexes>[0],
  options?: Parameters<ReturnType<typeof client.prod.multiplexes>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.prod.multiplexes>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProdMultiplexesMultiplexIdQueryKey>
  >({
    queryKey: getProdMultiplexesMultiplexIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.prod
        .multiplexes(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProdMultiplexesMultiplexId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.prod.multiplexes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.multiplexes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.prod.multiplexes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.prod.multiplexes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProdMultiplexesMultiplexIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.prod.multiplexes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProdMultiplexesMultiplexIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProdMultiplexesMultiplexId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.prod.multiplexes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.multiplexes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.prod.multiplexes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.prod.multiplexes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProdMultiplexesMultiplexIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.prod.multiplexes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProdMultiplexesMultiplexIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutProdMultiplexesMultiplexIdMutationKey() {
  return ['prod', '/prod/multiplexes/{multiplexId}', 'PUT'] as const
}

export function getPutProdMultiplexesMultiplexIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.multiplexes>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.prod.multiplexes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.prod.multiplexes>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.prod.multiplexes>['put']>[0]
      options?: Parameters<ReturnType<typeof client.prod.multiplexes>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutProdMultiplexesMultiplexIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.prod.multiplexes(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutProdMultiplexesMultiplexId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.multiplexes>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.prod.multiplexes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.prod.multiplexes>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.prod.multiplexes>['put']>[0]
          options?: Parameters<ReturnType<typeof client.prod.multiplexes>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutProdMultiplexesMultiplexIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteProdMultiplexesMultiplexIdMutationKey() {
  return ['prod', '/prod/multiplexes/{multiplexId}', 'DELETE'] as const
}

export function getDeleteProdMultiplexesMultiplexIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.multiplexes>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.prod.multiplexes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.prod.multiplexes>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.prod.multiplexes>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.prod.multiplexes>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteProdMultiplexesMultiplexIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.prod.multiplexes(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteProdMultiplexesMultiplexId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.multiplexes>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.prod.multiplexes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.prod.multiplexes>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.prod.multiplexes>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.prod.multiplexes>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteProdMultiplexesMultiplexIdMutationOptions<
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

export function getProdMultiplexesMultiplexIdProgramsProgramNameQueryKey(
  params: Parameters<typeof client.prod.multiplexes>[0],
  params2: Parameters<ReturnType<typeof client.prod.multiplexes>['programs']>[0],
) {
  return [
    'prod',
    '/prod/multiplexes/{multiplexId}/programs/{programName}',
    params,
    params2,
  ] as const
}

export function getProdMultiplexesMultiplexIdProgramsProgramNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.prod.multiplexes>['programs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.prod.multiplexes>['programs']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.prod.multiplexes>[0],
  params2: Parameters<ReturnType<typeof client.prod.multiplexes>['programs']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.prod.multiplexes>['programs']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.prod.multiplexes>['programs']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProdMultiplexesMultiplexIdProgramsProgramNameQueryKey>
  >({
    queryKey: getProdMultiplexesMultiplexIdProgramsProgramNameQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.prod
        .multiplexes(params)
        .programs(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProdMultiplexesMultiplexIdProgramsProgramName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.prod.multiplexes>['programs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.prod.multiplexes>['programs']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.prod.multiplexes>[0],
  params2: Parameters<ReturnType<typeof client.prod.multiplexes>['programs']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.prod.multiplexes>['programs']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProdMultiplexesMultiplexIdProgramsProgramNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.prod.multiplexes>['programs']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProdMultiplexesMultiplexIdProgramsProgramNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProdMultiplexesMultiplexIdProgramsProgramName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.prod.multiplexes>['programs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.prod.multiplexes>['programs']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.prod.multiplexes>[0],
  params2: Parameters<ReturnType<typeof client.prod.multiplexes>['programs']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.prod.multiplexes>['programs']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProdMultiplexesMultiplexIdProgramsProgramNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.prod.multiplexes>['programs']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProdMultiplexesMultiplexIdProgramsProgramNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutProdMultiplexesMultiplexIdProgramsProgramNameMutationKey() {
  return ['prod', '/prod/multiplexes/{multiplexId}/programs/{programName}', 'PUT'] as const
}

export function getPutProdMultiplexesMultiplexIdProgramsProgramNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.prod.multiplexes>['programs']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.prod.multiplexes>[0],
  params2: Parameters<ReturnType<typeof client.prod.multiplexes>['programs']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.prod.multiplexes>['programs']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.prod.multiplexes>['programs']>['put']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.prod.multiplexes>['programs']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutProdMultiplexesMultiplexIdProgramsProgramNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.prod
        .multiplexes(params)
        .programs(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutProdMultiplexesMultiplexIdProgramsProgramName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.prod.multiplexes>['programs']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.prod.multiplexes>[0],
  params2: Parameters<ReturnType<typeof client.prod.multiplexes>['programs']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.prod.multiplexes>['programs']>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.prod.multiplexes>['programs']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.prod.multiplexes>['programs']>['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutProdMultiplexesMultiplexIdProgramsProgramNameMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteProdMultiplexesMultiplexIdProgramsProgramNameMutationKey() {
  return ['prod', '/prod/multiplexes/{multiplexId}/programs/{programName}', 'DELETE'] as const
}

export function getDeleteProdMultiplexesMultiplexIdProgramsProgramNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.prod.multiplexes>['programs']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.prod.multiplexes>[0],
  params2: Parameters<ReturnType<typeof client.prod.multiplexes>['programs']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.prod.multiplexes>['programs']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.prod.multiplexes>['programs']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.prod.multiplexes>['programs']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteProdMultiplexesMultiplexIdProgramsProgramNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.prod
        .multiplexes(params)
        .programs(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteProdMultiplexesMultiplexIdProgramsProgramName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.prod.multiplexes>['programs']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.prod.multiplexes>[0],
  params2: Parameters<ReturnType<typeof client.prod.multiplexes>['programs']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.prod.multiplexes>['programs']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.prod.multiplexes>['programs']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.prod.multiplexes>['programs']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteProdMultiplexesMultiplexIdProgramsProgramNameMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getProdReservationsReservationIdQueryKey(
  params: Parameters<typeof client.prod.reservations>[0],
) {
  return ['prod', '/prod/reservations/{reservationId}', params] as const
}

export function getProdReservationsReservationIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.prod.reservations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.reservations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.prod.reservations>[0],
  options?: Parameters<ReturnType<typeof client.prod.reservations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.prod.reservations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProdReservationsReservationIdQueryKey>
  >({
    queryKey: getProdReservationsReservationIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.prod
        .reservations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProdReservationsReservationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.prod.reservations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.reservations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.prod.reservations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.prod.reservations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProdReservationsReservationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.prod.reservations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProdReservationsReservationIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProdReservationsReservationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.prod.reservations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.reservations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.prod.reservations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.prod.reservations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProdReservationsReservationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.prod.reservations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProdReservationsReservationIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutProdReservationsReservationIdMutationKey() {
  return ['prod', '/prod/reservations/{reservationId}', 'PUT'] as const
}

export function getPutProdReservationsReservationIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.reservations>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.prod.reservations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.prod.reservations>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.prod.reservations>['put']>[0]
      options?: Parameters<ReturnType<typeof client.prod.reservations>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutProdReservationsReservationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.prod.reservations(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutProdReservationsReservationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.reservations>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.prod.reservations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.prod.reservations>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.prod.reservations>['put']>[0]
          options?: Parameters<ReturnType<typeof client.prod.reservations>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutProdReservationsReservationIdMutationOptions<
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

export function getDeleteProdReservationsReservationIdMutationKey() {
  return ['prod', '/prod/reservations/{reservationId}', 'DELETE'] as const
}

export function getDeleteProdReservationsReservationIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.reservations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.prod.reservations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.prod.reservations>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.prod.reservations>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.prod.reservations>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteProdReservationsReservationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.prod.reservations(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteProdReservationsReservationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.reservations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.prod.reservations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.prod.reservations>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.prod.reservations>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.prod.reservations>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteProdReservationsReservationIdMutationOptions<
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

export function getProdInputDevicesInputDeviceIdQueryKey(
  params: Parameters<typeof client.prod.inputDevices>[0],
) {
  return ['prod', '/prod/inputDevices/{inputDeviceId}', params] as const
}

export function getProdInputDevicesInputDeviceIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.prod.inputDevices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.inputDevices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.prod.inputDevices>[0],
  options?: Parameters<ReturnType<typeof client.prod.inputDevices>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.prod.inputDevices>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProdInputDevicesInputDeviceIdQueryKey>
  >({
    queryKey: getProdInputDevicesInputDeviceIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.prod
        .inputDevices(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProdInputDevicesInputDeviceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.prod.inputDevices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.inputDevices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.prod.inputDevices>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.prod.inputDevices>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProdInputDevicesInputDeviceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.prod.inputDevices>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProdInputDevicesInputDeviceIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProdInputDevicesInputDeviceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.prod.inputDevices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.inputDevices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.prod.inputDevices>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.prod.inputDevices>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProdInputDevicesInputDeviceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.prod.inputDevices>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProdInputDevicesInputDeviceIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutProdInputDevicesInputDeviceIdMutationKey() {
  return ['prod', '/prod/inputDevices/{inputDeviceId}', 'PUT'] as const
}

export function getPutProdInputDevicesInputDeviceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.inputDevices>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.prod.inputDevices>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.prod.inputDevices>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.prod.inputDevices>['put']>[0]
      options?: Parameters<ReturnType<typeof client.prod.inputDevices>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutProdInputDevicesInputDeviceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.prod.inputDevices(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutProdInputDevicesInputDeviceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.inputDevices>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.prod.inputDevices>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.prod.inputDevices>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.prod.inputDevices>['put']>[0]
          options?: Parameters<ReturnType<typeof client.prod.inputDevices>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutProdInputDevicesInputDeviceIdMutationOptions<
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

export function getProdInputDevicesInputDeviceIdThumbnailDataAcceptQueryKey(
  params: Parameters<typeof client.prod.inputDevices>[0],
) {
  return ['prod', '/prod/inputDevices/{inputDeviceId}/thumbnailData#accept', params] as const
}

export function getProdInputDevicesInputDeviceIdThumbnailDataAcceptQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.prod.inputDevices>['thumbnailData#accept']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.prod.inputDevices>['thumbnailData#accept']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.prod.inputDevices>[0],
  options: Parameters<
    ReturnType<typeof client.prod.inputDevices>['thumbnailData#accept']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.prod.inputDevices>['thumbnailData#accept']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProdInputDevicesInputDeviceIdThumbnailDataAcceptQueryKey>
  >({
    queryKey: getProdInputDevicesInputDeviceIdThumbnailDataAcceptQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.prod
        .inputDevices(params)
        ['thumbnailData#accept'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProdInputDevicesInputDeviceIdThumbnailDataAccept<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.prod.inputDevices>['thumbnailData#accept']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.prod.inputDevices>['thumbnailData#accept']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.prod.inputDevices>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.prod.inputDevices>['thumbnailData#accept']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProdInputDevicesInputDeviceIdThumbnailDataAcceptQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.prod.inputDevices>['thumbnailData#accept']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getProdInputDevicesInputDeviceIdThumbnailDataAcceptQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProdInputDevicesInputDeviceIdThumbnailDataAccept<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.prod.inputDevices>['thumbnailData#accept']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.prod.inputDevices>['thumbnailData#accept']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.prod.inputDevices>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.prod.inputDevices>['thumbnailData#accept']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProdInputDevicesInputDeviceIdThumbnailDataAcceptQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.prod.inputDevices>['thumbnailData#accept']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getProdInputDevicesInputDeviceIdThumbnailDataAcceptQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getProdOfferingsOfferingIdQueryKey(
  params: Parameters<typeof client.prod.offerings>[0],
) {
  return ['prod', '/prod/offerings/{offeringId}', params] as const
}

export function getProdOfferingsOfferingIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.prod.offerings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.offerings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.prod.offerings>[0],
  options?: Parameters<ReturnType<typeof client.prod.offerings>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.prod.offerings>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProdOfferingsOfferingIdQueryKey>
  >({
    queryKey: getProdOfferingsOfferingIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.prod
        .offerings(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useProdOfferingsOfferingId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.prod.offerings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.offerings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.prod.offerings>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.prod.offerings>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProdOfferingsOfferingIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.prod.offerings>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getProdOfferingsOfferingIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProdOfferingsOfferingId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.prod.offerings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.offerings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.prod.offerings>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.prod.offerings>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProdOfferingsOfferingIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.prod.offerings>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getProdOfferingsOfferingIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getProdInputDeviceTransfersTransferTypeQueryKey(
  options: Parameters<(typeof client.prod)['inputDeviceTransfers#transferType']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['prod', '/prod/inputDeviceTransfers#transferType', keyArgs] as const
}

export function getProdInputDeviceTransfersTransferTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.prod)['inputDeviceTransfers#transferType']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.prod)['inputDeviceTransfers#transferType']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.prod)['inputDeviceTransfers#transferType']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.prod)['inputDeviceTransfers#transferType']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProdInputDeviceTransfersTransferTypeQueryKey>
  >({
    queryKey: getProdInputDeviceTransfersTransferTypeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.prod['inputDeviceTransfers#transferType'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useProdInputDeviceTransfersTransferType<
  TData = Extract<
    Awaited<ReturnType<(typeof client.prod)['inputDeviceTransfers#transferType']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.prod)['inputDeviceTransfers#transferType']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.prod)['inputDeviceTransfers#transferType']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProdInputDeviceTransfersTransferTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.prod)['inputDeviceTransfers#transferType']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getProdInputDeviceTransfersTransferTypeQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseProdInputDeviceTransfersTransferType<
  TData = Extract<
    Awaited<ReturnType<(typeof client.prod)['inputDeviceTransfers#transferType']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.prod)['inputDeviceTransfers#transferType']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.prod)['inputDeviceTransfers#transferType']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProdInputDeviceTransfersTransferTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.prod)['inputDeviceTransfers#transferType']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getProdInputDeviceTransfersTransferTypeQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getProdInputDevicesQueryKey(
  options?: Parameters<typeof client.prod.inputDevices.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['prod', '/prod/inputDevices', keyArgs] as const
}

export function getProdInputDevicesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.prod.inputDevices.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.prod.inputDevices.get>>['error'], null>,
>(options?: Parameters<typeof client.prod.inputDevices.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.prod.inputDevices.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getProdInputDevicesQueryKey>
  >({
    queryKey: getProdInputDevicesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.prod.inputDevices.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useProdInputDevices<
  TData = Extract<
    Awaited<ReturnType<typeof client.prod.inputDevices.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.prod.inputDevices.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.prod.inputDevices.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getProdInputDevicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.prod.inputDevices.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getProdInputDevicesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseProdInputDevices<
  TData = Extract<
    Awaited<ReturnType<typeof client.prod.inputDevices.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.prod.inputDevices.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.prod.inputDevices.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getProdInputDevicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.prod.inputDevices.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getProdInputDevicesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getProdOfferingsQueryKey(
  options?: Parameters<typeof client.prod.offerings.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['prod', '/prod/offerings', keyArgs] as const
}

export function getProdOfferingsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.prod.offerings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.prod.offerings.get>>['error'], null>,
>(options?: Parameters<typeof client.prod.offerings.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.prod.offerings.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getProdOfferingsQueryKey>
  >({
    queryKey: getProdOfferingsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.prod.offerings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useProdOfferings<
  TData = Extract<Awaited<ReturnType<typeof client.prod.offerings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.prod.offerings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.prod.offerings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getProdOfferingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.prod.offerings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getProdOfferingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseProdOfferings<
  TData = Extract<Awaited<ReturnType<typeof client.prod.offerings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.prod.offerings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.prod.offerings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getProdOfferingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.prod.offerings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getProdOfferingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getProdReservationsQueryKey(
  options?: Parameters<typeof client.prod.reservations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['prod', '/prod/reservations', keyArgs] as const
}

export function getProdReservationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.prod.reservations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.prod.reservations.get>>['error'], null>,
>(options?: Parameters<typeof client.prod.reservations.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.prod.reservations.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getProdReservationsQueryKey>
  >({
    queryKey: getProdReservationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.prod.reservations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useProdReservations<
  TData = Extract<
    Awaited<ReturnType<typeof client.prod.reservations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.prod.reservations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.prod.reservations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getProdReservationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.prod.reservations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getProdReservationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseProdReservations<
  TData = Extract<
    Awaited<ReturnType<typeof client.prod.reservations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.prod.reservations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.prod.reservations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getProdReservationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.prod.reservations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getProdReservationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostProdOfferingsOfferingIdPurchaseMutationKey() {
  return ['prod', '/prod/offerings/{offeringId}/purchase', 'POST'] as const
}

export function getPostProdOfferingsOfferingIdPurchaseMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.offerings>['purchase']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.prod.offerings>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.prod.offerings>['purchase']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.prod.offerings>['purchase']['post']>[0]
      options?: Parameters<ReturnType<typeof client.prod.offerings>['purchase']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProdOfferingsOfferingIdPurchaseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.prod.offerings(params).purchase.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProdOfferingsOfferingIdPurchase<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.offerings>['purchase']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.prod.offerings>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.prod.offerings>['purchase']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.prod.offerings>['purchase']['post']>[0]
          options?: Parameters<ReturnType<typeof client.prod.offerings>['purchase']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProdOfferingsOfferingIdPurchaseMutationOptions<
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

export function getPostProdInputDevicesInputDeviceIdRebootMutationKey() {
  return ['prod', '/prod/inputDevices/{inputDeviceId}/reboot', 'POST'] as const
}

export function getPostProdInputDevicesInputDeviceIdRebootMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.inputDevices>['reboot']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.prod.inputDevices>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.prod.inputDevices>['reboot']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.prod.inputDevices>['reboot']['post']>[0]
      options?: Parameters<ReturnType<typeof client.prod.inputDevices>['reboot']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProdInputDevicesInputDeviceIdRebootMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.prod.inputDevices(params).reboot.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProdInputDevicesInputDeviceIdReboot<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.inputDevices>['reboot']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.prod.inputDevices>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.prod.inputDevices>['reboot']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.prod.inputDevices>['reboot']['post']>[0]
          options?: Parameters<ReturnType<typeof client.prod.inputDevices>['reboot']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProdInputDevicesInputDeviceIdRebootMutationOptions<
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

export function getPostProdInputDevicesInputDeviceIdRejectMutationKey() {
  return ['prod', '/prod/inputDevices/{inputDeviceId}/reject', 'POST'] as const
}

export function getPostProdInputDevicesInputDeviceIdRejectMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.inputDevices>['reject']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.prod.inputDevices>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.prod.inputDevices>['reject']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.prod.inputDevices>['reject']['post']>[0]
      options?: Parameters<ReturnType<typeof client.prod.inputDevices>['reject']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProdInputDevicesInputDeviceIdRejectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.prod.inputDevices(params).reject.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProdInputDevicesInputDeviceIdReject<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.inputDevices>['reject']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.prod.inputDevices>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.prod.inputDevices>['reject']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.prod.inputDevices>['reject']['post']>[0]
          options?: Parameters<ReturnType<typeof client.prod.inputDevices>['reject']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProdInputDevicesInputDeviceIdRejectMutationOptions<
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

export function getPostProdChannelsChannelIdStartMutationKey() {
  return ['prod', '/prod/channels/{channelId}/start', 'POST'] as const
}

export function getPostProdChannelsChannelIdStartMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.channels>['start']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.prod.channels>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.prod.channels>['start']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.prod.channels>['start']['post']>[0]
      options?: Parameters<ReturnType<typeof client.prod.channels>['start']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProdChannelsChannelIdStartMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.prod.channels(params).start.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProdChannelsChannelIdStart<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.channels>['start']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.prod.channels>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.prod.channels>['start']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.prod.channels>['start']['post']>[0]
          options?: Parameters<ReturnType<typeof client.prod.channels>['start']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProdChannelsChannelIdStartMutationOptions<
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

export function getPostProdInputDevicesInputDeviceIdStartInputDeviceMaintenanceWindowMutationKey() {
  return [
    'prod',
    '/prod/inputDevices/{inputDeviceId}/startInputDeviceMaintenanceWindow',
    'POST',
  ] as const
}

export function getPostProdInputDevicesInputDeviceIdStartInputDeviceMaintenanceWindowMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.prod.inputDevices>['startInputDeviceMaintenanceWindow']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.prod.inputDevices>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.prod.inputDevices>['startInputDeviceMaintenanceWindow']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.prod.inputDevices>['startInputDeviceMaintenanceWindow']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.prod.inputDevices>['startInputDeviceMaintenanceWindow']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProdInputDevicesInputDeviceIdStartInputDeviceMaintenanceWindowMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.prod
        .inputDevices(params)
        .startInputDeviceMaintenanceWindow.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProdInputDevicesInputDeviceIdStartInputDeviceMaintenanceWindow<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.prod.inputDevices>['startInputDeviceMaintenanceWindow']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.prod.inputDevices>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.prod.inputDevices
              >['startInputDeviceMaintenanceWindow']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.prod.inputDevices>['startInputDeviceMaintenanceWindow']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.prod.inputDevices>['startInputDeviceMaintenanceWindow']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostProdInputDevicesInputDeviceIdStartInputDeviceMaintenanceWindowMutationOptions<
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

export function getPostProdMultiplexesMultiplexIdStartMutationKey() {
  return ['prod', '/prod/multiplexes/{multiplexId}/start', 'POST'] as const
}

export function getPostProdMultiplexesMultiplexIdStartMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.multiplexes>['start']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.prod.multiplexes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.prod.multiplexes>['start']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.prod.multiplexes>['start']['post']>[0]
      options?: Parameters<ReturnType<typeof client.prod.multiplexes>['start']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProdMultiplexesMultiplexIdStartMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.prod.multiplexes(params).start.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProdMultiplexesMultiplexIdStart<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.multiplexes>['start']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.prod.multiplexes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.prod.multiplexes>['start']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.prod.multiplexes>['start']['post']>[0]
          options?: Parameters<ReturnType<typeof client.prod.multiplexes>['start']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProdMultiplexesMultiplexIdStartMutationOptions<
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

export function getPostProdChannelsChannelIdStopMutationKey() {
  return ['prod', '/prod/channels/{channelId}/stop', 'POST'] as const
}

export function getPostProdChannelsChannelIdStopMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.channels>['stop']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.prod.channels>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.prod.channels>['stop']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.prod.channels>['stop']['post']>[0]
      options?: Parameters<ReturnType<typeof client.prod.channels>['stop']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProdChannelsChannelIdStopMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.prod.channels(params).stop.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProdChannelsChannelIdStop<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.channels>['stop']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.prod.channels>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.prod.channels>['stop']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.prod.channels>['stop']['post']>[0]
          options?: Parameters<ReturnType<typeof client.prod.channels>['stop']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProdChannelsChannelIdStopMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostProdMultiplexesMultiplexIdStopMutationKey() {
  return ['prod', '/prod/multiplexes/{multiplexId}/stop', 'POST'] as const
}

export function getPostProdMultiplexesMultiplexIdStopMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.multiplexes>['stop']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.prod.multiplexes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.prod.multiplexes>['stop']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.prod.multiplexes>['stop']['post']>[0]
      options?: Parameters<ReturnType<typeof client.prod.multiplexes>['stop']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProdMultiplexesMultiplexIdStopMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.prod.multiplexes(params).stop.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProdMultiplexesMultiplexIdStop<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.multiplexes>['stop']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.prod.multiplexes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.prod.multiplexes>['stop']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.prod.multiplexes>['stop']['post']>[0]
          options?: Parameters<ReturnType<typeof client.prod.multiplexes>['stop']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProdMultiplexesMultiplexIdStopMutationOptions<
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

export function getPostProdInputDevicesInputDeviceIdTransferMutationKey() {
  return ['prod', '/prod/inputDevices/{inputDeviceId}/transfer', 'POST'] as const
}

export function getPostProdInputDevicesInputDeviceIdTransferMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.inputDevices>['transfer']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.prod.inputDevices>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.prod.inputDevices>['transfer']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.prod.inputDevices>['transfer']['post']>[0]
      options?: Parameters<ReturnType<typeof client.prod.inputDevices>['transfer']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProdInputDevicesInputDeviceIdTransferMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.prod.inputDevices(params).transfer.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProdInputDevicesInputDeviceIdTransfer<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.inputDevices>['transfer']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.prod.inputDevices>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.prod.inputDevices>['transfer']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.prod.inputDevices>['transfer']['post']>[0]
          options?: Parameters<ReturnType<typeof client.prod.inputDevices>['transfer']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProdInputDevicesInputDeviceIdTransferMutationOptions<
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

export function getPutProdChannelsChannelIdChannelClassMutationKey() {
  return ['prod', '/prod/channels/{channelId}/channelClass', 'PUT'] as const
}

export function getPutProdChannelsChannelIdChannelClassMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.channels>['channelClass']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.prod.channels>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.prod.channels>['channelClass']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.prod.channels>['channelClass']['put']>[0]
      options?: Parameters<ReturnType<typeof client.prod.channels>['channelClass']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutProdChannelsChannelIdChannelClassMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.prod.channels(params).channelClass.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutProdChannelsChannelIdChannelClass<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.channels>['channelClass']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.prod.channels>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.prod.channels>['channelClass']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.prod.channels>['channelClass']['put']>[0]
          options?: Parameters<ReturnType<typeof client.prod.channels>['channelClass']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutProdChannelsChannelIdChannelClassMutationOptions<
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
