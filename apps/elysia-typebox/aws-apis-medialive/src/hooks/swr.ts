import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getProdKey() {
  return ['prod'] as const
}

export function getPostProdInputDevicesInputDeviceIdAcceptKey() {
  return ['prod', '/prod/inputDevices/{inputDeviceId}/accept', 'POST'] as const
}

export function usePostProdInputDevicesInputDeviceIdAccept<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.inputDevices>['accept']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.prod.inputDevices>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.prod.inputDevices>['accept']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.prod.inputDevices>['accept']['post']>[0]
        options?: Parameters<ReturnType<typeof client.prod.inputDevices>['accept']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProdInputDevicesInputDeviceIdAcceptKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.prod.inputDevices>['accept']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.prod.inputDevices>['accept']['post']>[0]
        options?: Parameters<ReturnType<typeof client.prod.inputDevices>['accept']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.prod.inputDevices>['accept']['post']>[0]
            options?: Parameters<ReturnType<typeof client.prod.inputDevices>['accept']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.prod
          .inputDevices(params)
          .accept.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostProdBatchDeleteKey() {
  return ['prod', '/prod/batch/delete', 'POST'] as const
}

export function usePostProdBatchDelete<
  TError = Exclude<Awaited<ReturnType<typeof client.prod.batch.delete.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.prod.batch.delete.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.prod.batch.delete.post>[0]
      options?: Parameters<typeof client.prod.batch.delete.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProdBatchDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.prod.batch.delete.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.prod.batch.delete.post>[0]
        options?: Parameters<typeof client.prod.batch.delete.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.prod.batch.delete.post>[0]
            options?: Parameters<typeof client.prod.batch.delete.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.prod.batch.delete.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostProdBatchStartKey() {
  return ['prod', '/prod/batch/start', 'POST'] as const
}

export function usePostProdBatchStart<
  TError = Exclude<Awaited<ReturnType<typeof client.prod.batch.start.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.prod.batch.start.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.prod.batch.start.post>[0]
      options?: Parameters<typeof client.prod.batch.start.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProdBatchStartKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.prod.batch.start.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.prod.batch.start.post>[0]
        options?: Parameters<typeof client.prod.batch.start.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.prod.batch.start.post>[0]
            options?: Parameters<typeof client.prod.batch.start.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.prod.batch.start.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostProdBatchStopKey() {
  return ['prod', '/prod/batch/stop', 'POST'] as const
}

export function usePostProdBatchStop<
  TError = Exclude<Awaited<ReturnType<typeof client.prod.batch.stop.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.prod.batch.stop.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.prod.batch.stop.post>[0]
      options?: Parameters<typeof client.prod.batch.stop.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProdBatchStopKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.prod.batch.stop.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.prod.batch.stop.post>[0]
        options?: Parameters<typeof client.prod.batch.stop.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.prod.batch.stop.post>[0]
            options?: Parameters<typeof client.prod.batch.stop.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.prod.batch.stop.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetProdChannelsChannelIdScheduleKey(
  params: Parameters<typeof client.prod.channels>[0],
  options?: Parameters<ReturnType<typeof client.prod.channels>['schedule']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['prod', '/prod/channels/{channelId}/schedule', params, keyArgs] as const
}

export function useGetProdChannelsChannelIdSchedule<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.channels>['schedule']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.prod.channels>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.prod.channels>['schedule']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.prod.channels>['schedule']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProdChannelsChannelIdScheduleKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.prod.channels>['schedule']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.prod.channels(params).schedule.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProdChannelsChannelIdSchedule<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.channels>['schedule']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.prod.channels>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.prod.channels>['schedule']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.prod.channels>['schedule']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProdChannelsChannelIdScheduleKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.prod.channels>['schedule']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.prod.channels(params).schedule.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutProdChannelsChannelIdScheduleKey() {
  return ['prod', '/prod/channels/{channelId}/schedule', 'PUT'] as const
}

export function usePutProdChannelsChannelIdSchedule<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.channels>['schedule']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.prod.channels>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.prod.channels>['schedule']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.prod.channels>['schedule']['put']>[0]
        options?: Parameters<ReturnType<typeof client.prod.channels>['schedule']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutProdChannelsChannelIdScheduleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.prod.channels>['schedule']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.prod.channels>['schedule']['put']>[0]
        options?: Parameters<ReturnType<typeof client.prod.channels>['schedule']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.prod.channels>['schedule']['put']>[0]
            options?: Parameters<ReturnType<typeof client.prod.channels>['schedule']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.prod
          .channels(params)
          .schedule.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteProdChannelsChannelIdScheduleKey() {
  return ['prod', '/prod/channels/{channelId}/schedule', 'DELETE'] as const
}

export function useDeleteProdChannelsChannelIdSchedule<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.channels>['schedule']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.prod.channels>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.prod.channels>['schedule']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.prod.channels>['schedule']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.prod.channels>['schedule']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteProdChannelsChannelIdScheduleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.prod.channels>['schedule']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.prod.channels>['schedule']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.prod.channels>['schedule']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.prod.channels>['schedule']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.prod.channels>['schedule']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.prod
          .channels(params)
          .schedule.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostProdInputDevicesInputDeviceIdCancelKey() {
  return ['prod', '/prod/inputDevices/{inputDeviceId}/cancel', 'POST'] as const
}

export function usePostProdInputDevicesInputDeviceIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.inputDevices>['cancel']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.prod.inputDevices>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.prod.inputDevices>['cancel']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.prod.inputDevices>['cancel']['post']>[0]
        options?: Parameters<ReturnType<typeof client.prod.inputDevices>['cancel']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProdInputDevicesInputDeviceIdCancelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.prod.inputDevices>['cancel']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.prod.inputDevices>['cancel']['post']>[0]
        options?: Parameters<ReturnType<typeof client.prod.inputDevices>['cancel']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.prod.inputDevices>['cancel']['post']>[0]
            options?: Parameters<ReturnType<typeof client.prod.inputDevices>['cancel']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.prod
          .inputDevices(params)
          .cancel.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostProdClaimDeviceKey() {
  return ['prod', '/prod/claimDevice', 'POST'] as const
}

export function usePostProdClaimDevice<
  TError = Exclude<Awaited<ReturnType<typeof client.prod.claimDevice.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.prod.claimDevice.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.prod.claimDevice.post>[0]
      options?: Parameters<typeof client.prod.claimDevice.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProdClaimDeviceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.prod.claimDevice.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.prod.claimDevice.post>[0]
        options?: Parameters<typeof client.prod.claimDevice.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.prod.claimDevice.post>[0]
            options?: Parameters<typeof client.prod.claimDevice.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.prod.claimDevice.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetProdChannelsKey(options?: Parameters<typeof client.prod.channels.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['prod', '/prod/channels', keyArgs] as const
}

export function useGetProdChannels<
  TError = Exclude<Awaited<ReturnType<typeof client.prod.channels.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.prod.channels.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.prod.channels.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProdChannelsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.prod.channels.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.prod.channels.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProdChannels<
  TError = Exclude<Awaited<ReturnType<typeof client.prod.channels.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.prod.channels.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.prod.channels.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProdChannelsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.prod.channels.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.prod.channels.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostProdChannelsKey() {
  return ['prod', '/prod/channels', 'POST'] as const
}

export function usePostProdChannels<
  TError = Exclude<Awaited<ReturnType<typeof client.prod.channels.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.prod.channels.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.prod.channels.post>[0]
      options?: Parameters<typeof client.prod.channels.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProdChannelsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.prod.channels.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.prod.channels.post>[0]
        options?: Parameters<typeof client.prod.channels.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.prod.channels.post>[0]
            options?: Parameters<typeof client.prod.channels.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.prod.channels.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetProdInputsKey(options?: Parameters<typeof client.prod.inputs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['prod', '/prod/inputs', keyArgs] as const
}

export function useGetProdInputs<
  TError = Exclude<Awaited<ReturnType<typeof client.prod.inputs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.prod.inputs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.prod.inputs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProdInputsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.prod.inputs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.prod.inputs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProdInputs<
  TError = Exclude<Awaited<ReturnType<typeof client.prod.inputs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.prod.inputs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.prod.inputs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProdInputsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.prod.inputs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.prod.inputs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostProdInputsKey() {
  return ['prod', '/prod/inputs', 'POST'] as const
}

export function usePostProdInputs<
  TError = Exclude<Awaited<ReturnType<typeof client.prod.inputs.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.prod.inputs.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.prod.inputs.post>[0]
      options?: Parameters<typeof client.prod.inputs.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProdInputsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.prod.inputs.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.prod.inputs.post>[0]
        options?: Parameters<typeof client.prod.inputs.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.prod.inputs.post>[0]
            options?: Parameters<typeof client.prod.inputs.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.prod.inputs.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetProdInputSecurityGroupsKey(
  options?: Parameters<typeof client.prod.inputSecurityGroups.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['prod', '/prod/inputSecurityGroups', keyArgs] as const
}

export function useGetProdInputSecurityGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.prod.inputSecurityGroups.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.prod.inputSecurityGroups.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.prod.inputSecurityGroups.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProdInputSecurityGroupsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.prod.inputSecurityGroups.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.prod.inputSecurityGroups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProdInputSecurityGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.prod.inputSecurityGroups.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.prod.inputSecurityGroups.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.prod.inputSecurityGroups.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProdInputSecurityGroupsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.prod.inputSecurityGroups.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.prod.inputSecurityGroups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostProdInputSecurityGroupsKey() {
  return ['prod', '/prod/inputSecurityGroups', 'POST'] as const
}

export function usePostProdInputSecurityGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.prod.inputSecurityGroups.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.prod.inputSecurityGroups.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.prod.inputSecurityGroups.post>[0]
      options?: Parameters<typeof client.prod.inputSecurityGroups.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProdInputSecurityGroupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.prod.inputSecurityGroups.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.prod.inputSecurityGroups.post>[0]
        options?: Parameters<typeof client.prod.inputSecurityGroups.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.prod.inputSecurityGroups.post>[0]
            options?: Parameters<typeof client.prod.inputSecurityGroups.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.prod.inputSecurityGroups.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetProdMultiplexesKey(
  options?: Parameters<typeof client.prod.multiplexes.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['prod', '/prod/multiplexes', keyArgs] as const
}

export function useGetProdMultiplexes<
  TError = Exclude<Awaited<ReturnType<typeof client.prod.multiplexes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.prod.multiplexes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.prod.multiplexes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProdMultiplexesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.prod.multiplexes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.prod.multiplexes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProdMultiplexes<
  TError = Exclude<Awaited<ReturnType<typeof client.prod.multiplexes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.prod.multiplexes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.prod.multiplexes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProdMultiplexesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.prod.multiplexes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.prod.multiplexes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostProdMultiplexesKey() {
  return ['prod', '/prod/multiplexes', 'POST'] as const
}

export function usePostProdMultiplexes<
  TError = Exclude<Awaited<ReturnType<typeof client.prod.multiplexes.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.prod.multiplexes.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.prod.multiplexes.post>[0]
      options?: Parameters<typeof client.prod.multiplexes.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProdMultiplexesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.prod.multiplexes.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.prod.multiplexes.post>[0]
        options?: Parameters<typeof client.prod.multiplexes.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.prod.multiplexes.post>[0]
            options?: Parameters<typeof client.prod.multiplexes.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.prod.multiplexes.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetProdMultiplexesMultiplexIdProgramsKey(
  params: Parameters<typeof client.prod.multiplexes>[0],
  options?: Parameters<ReturnType<typeof client.prod.multiplexes>['programs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['prod', '/prod/multiplexes/{multiplexId}/programs', params, keyArgs] as const
}

export function useGetProdMultiplexesMultiplexIdPrograms<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.multiplexes>['programs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.prod.multiplexes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.prod.multiplexes>['programs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.prod.multiplexes>['programs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProdMultiplexesMultiplexIdProgramsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.prod.multiplexes>['programs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.prod.multiplexes(params).programs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProdMultiplexesMultiplexIdPrograms<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.multiplexes>['programs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.prod.multiplexes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.prod.multiplexes>['programs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.prod.multiplexes>['programs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProdMultiplexesMultiplexIdProgramsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.prod.multiplexes>['programs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.prod.multiplexes(params).programs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostProdMultiplexesMultiplexIdProgramsKey() {
  return ['prod', '/prod/multiplexes/{multiplexId}/programs', 'POST'] as const
}

export function usePostProdMultiplexesMultiplexIdPrograms<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.multiplexes>['programs']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.prod.multiplexes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.prod.multiplexes>['programs']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.prod.multiplexes>['programs']['post']>[0]
        options?: Parameters<ReturnType<typeof client.prod.multiplexes>['programs']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProdMultiplexesMultiplexIdProgramsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.prod.multiplexes>['programs']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.prod.multiplexes>['programs']['post']>[0]
        options?: Parameters<ReturnType<typeof client.prod.multiplexes>['programs']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.prod.multiplexes>['programs']['post']>[0]
            options?: Parameters<ReturnType<typeof client.prod.multiplexes>['programs']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.prod
          .multiplexes(params)
          .programs.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostProdInputsInputIdPartnersKey() {
  return ['prod', '/prod/inputs/{inputId}/partners', 'POST'] as const
}

export function usePostProdInputsInputIdPartners<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.inputs>['partners']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.prod.inputs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.prod.inputs>['partners']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.prod.inputs>['partners']['post']>[0]
        options?: Parameters<ReturnType<typeof client.prod.inputs>['partners']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProdInputsInputIdPartnersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.prod.inputs>['partners']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.prod.inputs>['partners']['post']>[0]
        options?: Parameters<ReturnType<typeof client.prod.inputs>['partners']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.prod.inputs>['partners']['post']>[0]
            options?: Parameters<ReturnType<typeof client.prod.inputs>['partners']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.prod
          .inputs(params)
          .partners.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetProdTagsResourceArnKey(params: Parameters<typeof client.prod.tags>[0]) {
  return ['prod', '/prod/tags/{resource-arn}', params] as const
}

export function useGetProdTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.prod.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.prod.tags>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.prod.tags>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.prod.tags>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProdTagsResourceArnKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.prod.tags>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.prod.tags(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProdTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.prod.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.prod.tags>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.prod.tags>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.prod.tags>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProdTagsResourceArnKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.prod.tags>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.prod.tags(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostProdTagsResourceArnKey() {
  return ['prod', '/prod/tags/{resource-arn}', 'POST'] as const
}

export function usePostProdTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.prod.tags>['post']>>['error'], null>,
>(
  params: Parameters<typeof client.prod.tags>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.prod.tags>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.prod.tags>['post']>[0]
        options?: Parameters<ReturnType<typeof client.prod.tags>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProdTagsResourceArnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.prod.tags>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.prod.tags>['post']>[0]
        options?: Parameters<ReturnType<typeof client.prod.tags>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.prod.tags>['post']>[0]
            options?: Parameters<ReturnType<typeof client.prod.tags>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.prod.tags(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetProdChannelsChannelIdKey(params: Parameters<typeof client.prod.channels>[0]) {
  return ['prod', '/prod/channels/{channelId}', params] as const
}

export function useGetProdChannelsChannelId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.channels>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.prod.channels>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.prod.channels>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.prod.channels>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProdChannelsChannelIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.prod.channels>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.prod.channels(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProdChannelsChannelId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.channels>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.prod.channels>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.prod.channels>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.prod.channels>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProdChannelsChannelIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.prod.channels>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.prod.channels(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutProdChannelsChannelIdKey() {
  return ['prod', '/prod/channels/{channelId}', 'PUT'] as const
}

export function usePutProdChannelsChannelId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.channels>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.prod.channels>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.prod.channels>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.prod.channels>['put']>[0]
        options?: Parameters<ReturnType<typeof client.prod.channels>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutProdChannelsChannelIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.prod.channels>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.prod.channels>['put']>[0]
        options?: Parameters<ReturnType<typeof client.prod.channels>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.prod.channels>['put']>[0]
            options?: Parameters<ReturnType<typeof client.prod.channels>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.prod.channels(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteProdChannelsChannelIdKey() {
  return ['prod', '/prod/channels/{channelId}', 'DELETE'] as const
}

export function useDeleteProdChannelsChannelId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.channels>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.prod.channels>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.prod.channels>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.prod.channels>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.prod.channels>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteProdChannelsChannelIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.prod.channels>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.prod.channels>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.prod.channels>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.prod.channels>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.prod.channels>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.prod.channels(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetProdInputsInputIdKey(params: Parameters<typeof client.prod.inputs>[0]) {
  return ['prod', '/prod/inputs/{inputId}', params] as const
}

export function useGetProdInputsInputId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.inputs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.prod.inputs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.prod.inputs>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.prod.inputs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProdInputsInputIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.prod.inputs>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.prod.inputs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProdInputsInputId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.inputs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.prod.inputs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.prod.inputs>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.prod.inputs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProdInputsInputIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.prod.inputs>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.prod.inputs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutProdInputsInputIdKey() {
  return ['prod', '/prod/inputs/{inputId}', 'PUT'] as const
}

export function usePutProdInputsInputId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.inputs>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.prod.inputs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.prod.inputs>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.prod.inputs>['put']>[0]
        options?: Parameters<ReturnType<typeof client.prod.inputs>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutProdInputsInputIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.prod.inputs>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.prod.inputs>['put']>[0]
        options?: Parameters<ReturnType<typeof client.prod.inputs>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.prod.inputs>['put']>[0]
            options?: Parameters<ReturnType<typeof client.prod.inputs>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.prod.inputs(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteProdInputsInputIdKey() {
  return ['prod', '/prod/inputs/{inputId}', 'DELETE'] as const
}

export function useDeleteProdInputsInputId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.inputs>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.prod.inputs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.prod.inputs>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.prod.inputs>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.prod.inputs>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteProdInputsInputIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.prod.inputs>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.prod.inputs>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.prod.inputs>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.prod.inputs>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.prod.inputs>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.prod.inputs(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetProdInputSecurityGroupsInputSecurityGroupIdKey(
  params: Parameters<typeof client.prod.inputSecurityGroups>[0],
) {
  return ['prod', '/prod/inputSecurityGroups/{inputSecurityGroupId}', params] as const
}

export function useGetProdInputSecurityGroupsInputSecurityGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.inputSecurityGroups>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.prod.inputSecurityGroups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.prod.inputSecurityGroups>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.prod.inputSecurityGroups>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProdInputSecurityGroupsInputSecurityGroupIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.prod.inputSecurityGroups>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.prod.inputSecurityGroups(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProdInputSecurityGroupsInputSecurityGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.inputSecurityGroups>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.prod.inputSecurityGroups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.prod.inputSecurityGroups>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.prod.inputSecurityGroups>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProdInputSecurityGroupsInputSecurityGroupIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.prod.inputSecurityGroups>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.prod.inputSecurityGroups(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutProdInputSecurityGroupsInputSecurityGroupIdKey() {
  return ['prod', '/prod/inputSecurityGroups/{inputSecurityGroupId}', 'PUT'] as const
}

export function usePutProdInputSecurityGroupsInputSecurityGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.inputSecurityGroups>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.prod.inputSecurityGroups>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.prod.inputSecurityGroups>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.prod.inputSecurityGroups>['put']>[0]
        options?: Parameters<ReturnType<typeof client.prod.inputSecurityGroups>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutProdInputSecurityGroupsInputSecurityGroupIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.prod.inputSecurityGroups>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.prod.inputSecurityGroups>['put']>[0]
        options?: Parameters<ReturnType<typeof client.prod.inputSecurityGroups>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.prod.inputSecurityGroups>['put']>[0]
            options?: Parameters<ReturnType<typeof client.prod.inputSecurityGroups>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.prod
          .inputSecurityGroups(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteProdInputSecurityGroupsInputSecurityGroupIdKey() {
  return ['prod', '/prod/inputSecurityGroups/{inputSecurityGroupId}', 'DELETE'] as const
}

export function useDeleteProdInputSecurityGroupsInputSecurityGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.inputSecurityGroups>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.prod.inputSecurityGroups>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.prod.inputSecurityGroups>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.prod.inputSecurityGroups>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.prod.inputSecurityGroups>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteProdInputSecurityGroupsInputSecurityGroupIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.prod.inputSecurityGroups>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.prod.inputSecurityGroups>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.prod.inputSecurityGroups>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.prod.inputSecurityGroups>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.prod.inputSecurityGroups>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.prod
          .inputSecurityGroups(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetProdMultiplexesMultiplexIdKey(
  params: Parameters<typeof client.prod.multiplexes>[0],
) {
  return ['prod', '/prod/multiplexes/{multiplexId}', params] as const
}

export function useGetProdMultiplexesMultiplexId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.multiplexes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.prod.multiplexes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.prod.multiplexes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.prod.multiplexes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProdMultiplexesMultiplexIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.prod.multiplexes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.prod.multiplexes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProdMultiplexesMultiplexId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.multiplexes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.prod.multiplexes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.prod.multiplexes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.prod.multiplexes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProdMultiplexesMultiplexIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.prod.multiplexes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.prod.multiplexes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutProdMultiplexesMultiplexIdKey() {
  return ['prod', '/prod/multiplexes/{multiplexId}', 'PUT'] as const
}

export function usePutProdMultiplexesMultiplexId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.multiplexes>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.prod.multiplexes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.prod.multiplexes>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.prod.multiplexes>['put']>[0]
        options?: Parameters<ReturnType<typeof client.prod.multiplexes>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutProdMultiplexesMultiplexIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.prod.multiplexes>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.prod.multiplexes>['put']>[0]
        options?: Parameters<ReturnType<typeof client.prod.multiplexes>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.prod.multiplexes>['put']>[0]
            options?: Parameters<ReturnType<typeof client.prod.multiplexes>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.prod.multiplexes(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteProdMultiplexesMultiplexIdKey() {
  return ['prod', '/prod/multiplexes/{multiplexId}', 'DELETE'] as const
}

export function useDeleteProdMultiplexesMultiplexId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.multiplexes>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.prod.multiplexes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.prod.multiplexes>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.prod.multiplexes>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.prod.multiplexes>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteProdMultiplexesMultiplexIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.prod.multiplexes>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.prod.multiplexes>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.prod.multiplexes>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.prod.multiplexes>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.prod.multiplexes>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.prod.multiplexes(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetProdMultiplexesMultiplexIdProgramsProgramNameKey(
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

export function useGetProdMultiplexesMultiplexIdProgramsProgramName<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.prod.multiplexes>['programs']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.prod.multiplexes>['programs']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProdMultiplexesMultiplexIdProgramsProgramNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.prod.multiplexes>['programs']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.prod
          .multiplexes(params)
          .programs(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProdMultiplexesMultiplexIdProgramsProgramName<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.prod.multiplexes>['programs']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.prod.multiplexes>['programs']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProdMultiplexesMultiplexIdProgramsProgramNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.prod.multiplexes>['programs']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.prod
          .multiplexes(params)
          .programs(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutProdMultiplexesMultiplexIdProgramsProgramNameKey() {
  return ['prod', '/prod/multiplexes/{multiplexId}/programs/{programName}', 'PUT'] as const
}

export function usePutProdMultiplexesMultiplexIdProgramsProgramName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.prod.multiplexes>['programs']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.prod.multiplexes>[0],
  params2: Parameters<ReturnType<typeof client.prod.multiplexes>['programs']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.prod.multiplexes>['programs']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.prod.multiplexes>['programs']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.prod.multiplexes>['programs']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutProdMultiplexesMultiplexIdProgramsProgramNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.prod.multiplexes>['programs']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.prod.multiplexes>['programs']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.prod.multiplexes>['programs']>['put']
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
              ReturnType<ReturnType<typeof client.prod.multiplexes>['programs']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.prod.multiplexes>['programs']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.prod
          .multiplexes(params)
          .programs(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteProdMultiplexesMultiplexIdProgramsProgramNameKey() {
  return ['prod', '/prod/multiplexes/{multiplexId}/programs/{programName}', 'DELETE'] as const
}

export function useDeleteProdMultiplexesMultiplexIdProgramsProgramName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.prod.multiplexes>['programs']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.prod.multiplexes>[0],
  params2: Parameters<ReturnType<typeof client.prod.multiplexes>['programs']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.prod.multiplexes>['programs']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.prod.multiplexes>['programs']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.prod.multiplexes>['programs']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteProdMultiplexesMultiplexIdProgramsProgramNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.prod.multiplexes>['programs']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.prod.multiplexes>['programs']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.prod.multiplexes>['programs']>['delete']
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
              ReturnType<ReturnType<typeof client.prod.multiplexes>['programs']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.prod.multiplexes>['programs']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.prod
          .multiplexes(params)
          .programs(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetProdReservationsReservationIdKey(
  params: Parameters<typeof client.prod.reservations>[0],
) {
  return ['prod', '/prod/reservations/{reservationId}', params] as const
}

export function useGetProdReservationsReservationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.reservations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.prod.reservations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.prod.reservations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.prod.reservations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProdReservationsReservationIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.prod.reservations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.prod.reservations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProdReservationsReservationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.reservations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.prod.reservations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.prod.reservations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.prod.reservations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProdReservationsReservationIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.prod.reservations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.prod.reservations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutProdReservationsReservationIdKey() {
  return ['prod', '/prod/reservations/{reservationId}', 'PUT'] as const
}

export function usePutProdReservationsReservationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.reservations>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.prod.reservations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.prod.reservations>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.prod.reservations>['put']>[0]
        options?: Parameters<ReturnType<typeof client.prod.reservations>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutProdReservationsReservationIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.prod.reservations>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.prod.reservations>['put']>[0]
        options?: Parameters<ReturnType<typeof client.prod.reservations>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.prod.reservations>['put']>[0]
            options?: Parameters<ReturnType<typeof client.prod.reservations>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.prod.reservations(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteProdReservationsReservationIdKey() {
  return ['prod', '/prod/reservations/{reservationId}', 'DELETE'] as const
}

export function useDeleteProdReservationsReservationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.reservations>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.prod.reservations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.prod.reservations>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.prod.reservations>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.prod.reservations>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteProdReservationsReservationIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.prod.reservations>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.prod.reservations>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.prod.reservations>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.prod.reservations>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.prod.reservations>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.prod.reservations(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetProdInputDevicesInputDeviceIdKey(
  params: Parameters<typeof client.prod.inputDevices>[0],
) {
  return ['prod', '/prod/inputDevices/{inputDeviceId}', params] as const
}

export function useGetProdInputDevicesInputDeviceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.inputDevices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.prod.inputDevices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.prod.inputDevices>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.prod.inputDevices>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProdInputDevicesInputDeviceIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.prod.inputDevices>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.prod.inputDevices(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProdInputDevicesInputDeviceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.inputDevices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.prod.inputDevices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.prod.inputDevices>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.prod.inputDevices>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProdInputDevicesInputDeviceIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.prod.inputDevices>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.prod.inputDevices(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutProdInputDevicesInputDeviceIdKey() {
  return ['prod', '/prod/inputDevices/{inputDeviceId}', 'PUT'] as const
}

export function usePutProdInputDevicesInputDeviceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.inputDevices>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.prod.inputDevices>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.prod.inputDevices>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.prod.inputDevices>['put']>[0]
        options?: Parameters<ReturnType<typeof client.prod.inputDevices>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutProdInputDevicesInputDeviceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.prod.inputDevices>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.prod.inputDevices>['put']>[0]
        options?: Parameters<ReturnType<typeof client.prod.inputDevices>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.prod.inputDevices>['put']>[0]
            options?: Parameters<ReturnType<typeof client.prod.inputDevices>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.prod.inputDevices(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetProdInputDevicesInputDeviceIdThumbnailDataAcceptKey(
  params: Parameters<typeof client.prod.inputDevices>[0],
) {
  return ['prod', '/prod/inputDevices/{inputDeviceId}/thumbnailData#accept', params] as const
}

export function useGetProdInputDevicesInputDeviceIdThumbnailDataAccept<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.prod.inputDevices>['thumbnailData#accept']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.prod.inputDevices>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.prod.inputDevices>['thumbnailData#accept']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.prod.inputDevices>['thumbnailData#accept']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProdInputDevicesInputDeviceIdThumbnailDataAcceptKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.prod.inputDevices>['thumbnailData#accept']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.prod
          .inputDevices(params)
          ['thumbnailData#accept'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProdInputDevicesInputDeviceIdThumbnailDataAccept<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.prod.inputDevices>['thumbnailData#accept']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.prod.inputDevices>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.prod.inputDevices>['thumbnailData#accept']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.prod.inputDevices>['thumbnailData#accept']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProdInputDevicesInputDeviceIdThumbnailDataAcceptKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.prod.inputDevices>['thumbnailData#accept']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.prod
          .inputDevices(params)
          ['thumbnailData#accept'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetProdOfferingsOfferingIdKey(
  params: Parameters<typeof client.prod.offerings>[0],
) {
  return ['prod', '/prod/offerings/{offeringId}', params] as const
}

export function useGetProdOfferingsOfferingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.offerings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.prod.offerings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.prod.offerings>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.prod.offerings>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProdOfferingsOfferingIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.prod.offerings>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.prod.offerings(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProdOfferingsOfferingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.offerings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.prod.offerings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.prod.offerings>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.prod.offerings>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProdOfferingsOfferingIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.prod.offerings>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.prod.offerings(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetProdInputDeviceTransfersTransferTypeKey(
  options: Parameters<(typeof client.prod)['inputDeviceTransfers#transferType']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['prod', '/prod/inputDeviceTransfers#transferType', keyArgs] as const
}

export function useGetProdInputDeviceTransfersTransferType<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.prod)['inputDeviceTransfers#transferType']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.prod)['inputDeviceTransfers#transferType']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.prod)['inputDeviceTransfers#transferType']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProdInputDeviceTransfersTransferTypeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.prod)['inputDeviceTransfers#transferType']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.prod['inputDeviceTransfers#transferType'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProdInputDeviceTransfersTransferType<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.prod)['inputDeviceTransfers#transferType']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.prod)['inputDeviceTransfers#transferType']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.prod)['inputDeviceTransfers#transferType']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProdInputDeviceTransfersTransferTypeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.prod)['inputDeviceTransfers#transferType']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.prod['inputDeviceTransfers#transferType'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetProdInputDevicesKey(
  options?: Parameters<typeof client.prod.inputDevices.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['prod', '/prod/inputDevices', keyArgs] as const
}

export function useGetProdInputDevices<
  TError = Exclude<Awaited<ReturnType<typeof client.prod.inputDevices.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.prod.inputDevices.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.prod.inputDevices.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProdInputDevicesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.prod.inputDevices.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.prod.inputDevices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProdInputDevices<
  TError = Exclude<Awaited<ReturnType<typeof client.prod.inputDevices.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.prod.inputDevices.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.prod.inputDevices.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProdInputDevicesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.prod.inputDevices.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.prod.inputDevices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetProdOfferingsKey(options?: Parameters<typeof client.prod.offerings.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['prod', '/prod/offerings', keyArgs] as const
}

export function useGetProdOfferings<
  TError = Exclude<Awaited<ReturnType<typeof client.prod.offerings.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.prod.offerings.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.prod.offerings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProdOfferingsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.prod.offerings.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.prod.offerings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProdOfferings<
  TError = Exclude<Awaited<ReturnType<typeof client.prod.offerings.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.prod.offerings.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.prod.offerings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProdOfferingsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.prod.offerings.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.prod.offerings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetProdReservationsKey(
  options?: Parameters<typeof client.prod.reservations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['prod', '/prod/reservations', keyArgs] as const
}

export function useGetProdReservations<
  TError = Exclude<Awaited<ReturnType<typeof client.prod.reservations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.prod.reservations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.prod.reservations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProdReservationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.prod.reservations.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.prod.reservations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProdReservations<
  TError = Exclude<Awaited<ReturnType<typeof client.prod.reservations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.prod.reservations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.prod.reservations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProdReservationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.prod.reservations.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.prod.reservations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostProdOfferingsOfferingIdPurchaseKey() {
  return ['prod', '/prod/offerings/{offeringId}/purchase', 'POST'] as const
}

export function usePostProdOfferingsOfferingIdPurchase<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.offerings>['purchase']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.prod.offerings>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.prod.offerings>['purchase']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.prod.offerings>['purchase']['post']>[0]
        options?: Parameters<ReturnType<typeof client.prod.offerings>['purchase']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProdOfferingsOfferingIdPurchaseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.prod.offerings>['purchase']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.prod.offerings>['purchase']['post']>[0]
        options?: Parameters<ReturnType<typeof client.prod.offerings>['purchase']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.prod.offerings>['purchase']['post']>[0]
            options?: Parameters<ReturnType<typeof client.prod.offerings>['purchase']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.prod
          .offerings(params)
          .purchase.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostProdInputDevicesInputDeviceIdRebootKey() {
  return ['prod', '/prod/inputDevices/{inputDeviceId}/reboot', 'POST'] as const
}

export function usePostProdInputDevicesInputDeviceIdReboot<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.inputDevices>['reboot']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.prod.inputDevices>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.prod.inputDevices>['reboot']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.prod.inputDevices>['reboot']['post']>[0]
        options?: Parameters<ReturnType<typeof client.prod.inputDevices>['reboot']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProdInputDevicesInputDeviceIdRebootKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.prod.inputDevices>['reboot']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.prod.inputDevices>['reboot']['post']>[0]
        options?: Parameters<ReturnType<typeof client.prod.inputDevices>['reboot']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.prod.inputDevices>['reboot']['post']>[0]
            options?: Parameters<ReturnType<typeof client.prod.inputDevices>['reboot']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.prod
          .inputDevices(params)
          .reboot.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostProdInputDevicesInputDeviceIdRejectKey() {
  return ['prod', '/prod/inputDevices/{inputDeviceId}/reject', 'POST'] as const
}

export function usePostProdInputDevicesInputDeviceIdReject<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.inputDevices>['reject']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.prod.inputDevices>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.prod.inputDevices>['reject']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.prod.inputDevices>['reject']['post']>[0]
        options?: Parameters<ReturnType<typeof client.prod.inputDevices>['reject']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProdInputDevicesInputDeviceIdRejectKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.prod.inputDevices>['reject']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.prod.inputDevices>['reject']['post']>[0]
        options?: Parameters<ReturnType<typeof client.prod.inputDevices>['reject']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.prod.inputDevices>['reject']['post']>[0]
            options?: Parameters<ReturnType<typeof client.prod.inputDevices>['reject']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.prod
          .inputDevices(params)
          .reject.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostProdChannelsChannelIdStartKey() {
  return ['prod', '/prod/channels/{channelId}/start', 'POST'] as const
}

export function usePostProdChannelsChannelIdStart<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.channels>['start']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.prod.channels>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.prod.channels>['start']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.prod.channels>['start']['post']>[0]
        options?: Parameters<ReturnType<typeof client.prod.channels>['start']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProdChannelsChannelIdStartKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.prod.channels>['start']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.prod.channels>['start']['post']>[0]
        options?: Parameters<ReturnType<typeof client.prod.channels>['start']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.prod.channels>['start']['post']>[0]
            options?: Parameters<ReturnType<typeof client.prod.channels>['start']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.prod.channels(params).start.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostProdInputDevicesInputDeviceIdStartInputDeviceMaintenanceWindowKey() {
  return [
    'prod',
    '/prod/inputDevices/{inputDeviceId}/startInputDeviceMaintenanceWindow',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.prod.inputDevices>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.prod.inputDevices>['startInputDeviceMaintenanceWindow']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.prod.inputDevices>['startInputDeviceMaintenanceWindow']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.prod.inputDevices>['startInputDeviceMaintenanceWindow']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostProdInputDevicesInputDeviceIdStartInputDeviceMaintenanceWindowKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.prod.inputDevices>['startInputDeviceMaintenanceWindow']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.prod.inputDevices>['startInputDeviceMaintenanceWindow']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.prod.inputDevices>['startInputDeviceMaintenanceWindow']['post']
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
                typeof client.prod.inputDevices
              >['startInputDeviceMaintenanceWindow']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.prod.inputDevices
              >['startInputDeviceMaintenanceWindow']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.prod
          .inputDevices(params)
          .startInputDeviceMaintenanceWindow.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostProdMultiplexesMultiplexIdStartKey() {
  return ['prod', '/prod/multiplexes/{multiplexId}/start', 'POST'] as const
}

export function usePostProdMultiplexesMultiplexIdStart<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.multiplexes>['start']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.prod.multiplexes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.prod.multiplexes>['start']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.prod.multiplexes>['start']['post']>[0]
        options?: Parameters<ReturnType<typeof client.prod.multiplexes>['start']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProdMultiplexesMultiplexIdStartKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.prod.multiplexes>['start']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.prod.multiplexes>['start']['post']>[0]
        options?: Parameters<ReturnType<typeof client.prod.multiplexes>['start']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.prod.multiplexes>['start']['post']>[0]
            options?: Parameters<ReturnType<typeof client.prod.multiplexes>['start']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.prod
          .multiplexes(params)
          .start.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostProdChannelsChannelIdStopKey() {
  return ['prod', '/prod/channels/{channelId}/stop', 'POST'] as const
}

export function usePostProdChannelsChannelIdStop<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.channels>['stop']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.prod.channels>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.prod.channels>['stop']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.prod.channels>['stop']['post']>[0]
        options?: Parameters<ReturnType<typeof client.prod.channels>['stop']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProdChannelsChannelIdStopKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.prod.channels>['stop']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.prod.channels>['stop']['post']>[0]
        options?: Parameters<ReturnType<typeof client.prod.channels>['stop']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.prod.channels>['stop']['post']>[0]
            options?: Parameters<ReturnType<typeof client.prod.channels>['stop']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.prod.channels(params).stop.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostProdMultiplexesMultiplexIdStopKey() {
  return ['prod', '/prod/multiplexes/{multiplexId}/stop', 'POST'] as const
}

export function usePostProdMultiplexesMultiplexIdStop<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.multiplexes>['stop']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.prod.multiplexes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.prod.multiplexes>['stop']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.prod.multiplexes>['stop']['post']>[0]
        options?: Parameters<ReturnType<typeof client.prod.multiplexes>['stop']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProdMultiplexesMultiplexIdStopKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.prod.multiplexes>['stop']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.prod.multiplexes>['stop']['post']>[0]
        options?: Parameters<ReturnType<typeof client.prod.multiplexes>['stop']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.prod.multiplexes>['stop']['post']>[0]
            options?: Parameters<ReturnType<typeof client.prod.multiplexes>['stop']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.prod
          .multiplexes(params)
          .stop.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostProdInputDevicesInputDeviceIdTransferKey() {
  return ['prod', '/prod/inputDevices/{inputDeviceId}/transfer', 'POST'] as const
}

export function usePostProdInputDevicesInputDeviceIdTransfer<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.inputDevices>['transfer']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.prod.inputDevices>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.prod.inputDevices>['transfer']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.prod.inputDevices>['transfer']['post']>[0]
        options?: Parameters<ReturnType<typeof client.prod.inputDevices>['transfer']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProdInputDevicesInputDeviceIdTransferKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.prod.inputDevices>['transfer']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.prod.inputDevices>['transfer']['post']>[0]
        options?: Parameters<ReturnType<typeof client.prod.inputDevices>['transfer']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.prod.inputDevices>['transfer']['post']>[0]
            options?: Parameters<ReturnType<typeof client.prod.inputDevices>['transfer']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.prod
          .inputDevices(params)
          .transfer.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutProdChannelsChannelIdChannelClassKey() {
  return ['prod', '/prod/channels/{channelId}/channelClass', 'PUT'] as const
}

export function usePutProdChannelsChannelIdChannelClass<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.prod.channels>['channelClass']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.prod.channels>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.prod.channels>['channelClass']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.prod.channels>['channelClass']['put']>[0]
        options?: Parameters<ReturnType<typeof client.prod.channels>['channelClass']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutProdChannelsChannelIdChannelClassKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.prod.channels>['channelClass']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.prod.channels>['channelClass']['put']>[0]
        options?: Parameters<ReturnType<typeof client.prod.channels>['channelClass']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.prod.channels>['channelClass']['put']>[0]
            options?: Parameters<ReturnType<typeof client.prod.channels>['channelClass']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.prod
          .channels(params)
          .channelClass.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
