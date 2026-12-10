import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getMbusKey() {
  return ['mbus'] as const
}

export function getGetMbusApiKey() {
  return ['mbus', '/mbus/api'] as const
}

export function useGetMbusApi<
  TError = Exclude<Awaited<ReturnType<typeof client.mbus.api.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.mbus.api.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.mbus.api.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetMbusApiKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.mbus.api.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.mbus.api.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMbusApi<
  TError = Exclude<Awaited<ReturnType<typeof client.mbus.api.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.mbus.api.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.mbus.api.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetMbusApiKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.mbus.api.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.mbus.api.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMbusHatKey() {
  return ['mbus', '/mbus/hat'] as const
}

export function useGetMbusHat<
  TError = Exclude<Awaited<ReturnType<typeof client.mbus.hat.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.mbus.hat.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.mbus.hat.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetMbusHatKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.mbus.hat.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.mbus.hat.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMbusHat<
  TError = Exclude<Awaited<ReturnType<typeof client.mbus.hat.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.mbus.hat.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.mbus.hat.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetMbusHatKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.mbus.hat.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.mbus.hat.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostMbusHatOnKey() {
  return ['mbus', '/mbus/hat/on', 'POST'] as const
}

export function usePostMbusHatOn<
  TError = Exclude<Awaited<ReturnType<typeof client.mbus.hat.on.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.mbus.hat.on.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.mbus.hat.on.post>[0]
      options?: Parameters<typeof client.mbus.hat.on.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMbusHatOnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.mbus.hat.on.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.mbus.hat.on.post>[0]
        options?: Parameters<typeof client.mbus.hat.on.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.mbus.hat.on.post>[0]
            options?: Parameters<typeof client.mbus.hat.on.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.mbus.hat.on.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMbusHatOffKey() {
  return ['mbus', '/mbus/hat/off', 'POST'] as const
}

export function usePostMbusHatOff<
  TError = Exclude<Awaited<ReturnType<typeof client.mbus.hat.off.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.mbus.hat.off.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.mbus.hat.off.post>[0]
      options?: Parameters<typeof client.mbus.hat.off.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMbusHatOffKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.mbus.hat.off.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.mbus.hat.off.post>[0]
        options?: Parameters<typeof client.mbus.hat.off.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.mbus.hat.off.post>[0]
            options?: Parameters<typeof client.mbus.hat.off.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.mbus.hat.off.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMbusScanDeviceBaudrateKey() {
  return ['mbus', '/mbus/scan/{device}/{baudrate}', 'POST'] as const
}

export function usePostMbusScanDeviceBaudrate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.mbus.scan>>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.mbus.scan>[0],
  params2: Parameters<ReturnType<typeof client.mbus.scan>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.mbus.scan>>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.mbus.scan>>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.mbus.scan>>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMbusScanDeviceBaudrateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.mbus.scan>>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.mbus.scan>>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.mbus.scan>>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.mbus.scan>>['post']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.mbus.scan>>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.mbus.scan(params)(params2).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMbusGetDeviceBaudrateAddressKey() {
  return ['mbus', '/mbus/get/{device}/{baudrate}/{address}', 'POST'] as const
}

export function usePostMbusGetDeviceBaudrateAddress<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.mbus.get>>>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.mbus.get>[0],
  params2: Parameters<ReturnType<typeof client.mbus.get>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.mbus.get>>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.mbus.get>>>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.mbus.get>>>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.mbus.get>>>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMbusGetDeviceBaudrateAddressKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.mbus.get>>>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.mbus.get>>>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.mbus.get>>>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.mbus.get>>>['post']>[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.mbus.get>>>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.mbus
          .get(params)(params2)(params3)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMbusGetMultiDeviceBaudrateAddressMaxframesKey() {
  return ['mbus', '/mbus/getMulti/{device}/{baudrate}/{address}/{maxframes}', 'POST'] as const
}

export function usePostMbusGetMultiDeviceBaudrateAddressMaxframes<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.mbus.getMulti>>>>['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.mbus.getMulti>[0],
  params2: Parameters<ReturnType<typeof client.mbus.getMulti>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.mbus.getMulti>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.mbus.getMulti>>>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.mbus.getMulti>>>>['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.mbus.getMulti>>>>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.mbus.getMulti>>>>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMbusGetMultiDeviceBaudrateAddressMaxframesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.mbus.getMulti>>>>['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.mbus.getMulti>>>>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.mbus.getMulti>>>>['post']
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
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.mbus.getMulti>>>>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.mbus.getMulti>>>>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.mbus
          .getMulti(params)(params2)(params3)(params4)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
