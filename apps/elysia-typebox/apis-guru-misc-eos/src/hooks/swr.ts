import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getNetKey() {
  return ['net'] as const
}

export function getPostNetConnectKey() {
  return ['net', '/net/connect', 'POST'] as const
}

export function usePostNetConnect<
  TError = Exclude<Awaited<ReturnType<typeof client.net.connect.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.net.connect.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.net.connect.post>[0]
      options?: Parameters<typeof client.net.connect.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNetConnectKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.net.connect.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.net.connect.post>[0]
        options?: Parameters<typeof client.net.connect.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.net.connect.post>[0]
            options?: Parameters<typeof client.net.connect.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.net.connect.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostNetConnectionsKey() {
  return ['net', '/net/connections', 'POST'] as const
}

export function usePostNetConnections<
  TError = Exclude<Awaited<ReturnType<typeof client.net.connections.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.net.connections.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.net.connections.post>[0]
      options?: Parameters<typeof client.net.connections.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNetConnectionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.net.connections.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.net.connections.post>[0]
        options?: Parameters<typeof client.net.connections.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.net.connections.post>[0]
            options?: Parameters<typeof client.net.connections.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.net.connections.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostNetDisconnectKey() {
  return ['net', '/net/disconnect', 'POST'] as const
}

export function usePostNetDisconnect<
  TError = Exclude<Awaited<ReturnType<typeof client.net.disconnect.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.net.disconnect.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.net.disconnect.post>[0]
      options?: Parameters<typeof client.net.disconnect.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNetDisconnectKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.net.disconnect.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.net.disconnect.post>[0]
        options?: Parameters<typeof client.net.disconnect.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.net.disconnect.post>[0]
            options?: Parameters<typeof client.net.disconnect.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.net.disconnect.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostNetStatusKey() {
  return ['net', '/net/status', 'POST'] as const
}

export function usePostNetStatus<
  TError = Exclude<Awaited<ReturnType<typeof client.net.status.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.net.status.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.net.status.post>[0]
      options?: Parameters<typeof client.net.status.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNetStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.net.status.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.net.status.post>[0]
        options?: Parameters<typeof client.net.status.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.net.status.post>[0]
            options?: Parameters<typeof client.net.status.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.net.status.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
