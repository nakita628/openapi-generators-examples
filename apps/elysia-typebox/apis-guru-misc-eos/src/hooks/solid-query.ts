import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getNetKey() {
  return ['net'] as const
}

export function getPostNetConnectMutationKey() {
  return ['net', '/net/connect', 'POST'] as const
}

export function getPostNetConnectMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.net.connect.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.net.connect.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.net.connect.post>[0]
      options?: Parameters<typeof client.net.connect.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNetConnectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.net.connect.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostNetConnect<
  TError = Exclude<Awaited<ReturnType<typeof client.net.connect.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.net.connect.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.net.connect.post>[0]
            options?: Parameters<typeof client.net.connect.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostNetConnectMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostNetConnectionsMutationKey() {
  return ['net', '/net/connections', 'POST'] as const
}

export function getPostNetConnectionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.net.connections.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.net.connections.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.net.connections.post>[0]
      options?: Parameters<typeof client.net.connections.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNetConnectionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.net.connections.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostNetConnections<
  TError = Exclude<Awaited<ReturnType<typeof client.net.connections.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.net.connections.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.net.connections.post>[0]
            options?: Parameters<typeof client.net.connections.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostNetConnectionsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostNetDisconnectMutationKey() {
  return ['net', '/net/disconnect', 'POST'] as const
}

export function getPostNetDisconnectMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.net.disconnect.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.net.disconnect.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.net.disconnect.post>[0]
      options?: Parameters<typeof client.net.disconnect.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNetDisconnectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.net.disconnect.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostNetDisconnect<
  TError = Exclude<Awaited<ReturnType<typeof client.net.disconnect.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.net.disconnect.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.net.disconnect.post>[0]
            options?: Parameters<typeof client.net.disconnect.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostNetDisconnectMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostNetStatusMutationKey() {
  return ['net', '/net/status', 'POST'] as const
}

export function getPostNetStatusMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.net.status.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.net.status.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.net.status.post>[0]
      options?: Parameters<typeof client.net.status.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNetStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.net.status.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostNetStatus<
  TError = Exclude<Awaited<ReturnType<typeof client.net.status.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.net.status.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.net.status.post>[0]
            options?: Parameters<typeof client.net.status.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostNetStatusMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
