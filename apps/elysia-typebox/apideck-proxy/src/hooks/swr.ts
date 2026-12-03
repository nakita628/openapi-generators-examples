import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getProxyKey() {
  return ['proxy'] as const
}

export function getGetProxyKey() {
  return ['proxy', '/proxy'] as const
}

export function useGetProxy<
  TError = Exclude<Awaited<ReturnType<typeof client.proxy.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.proxy.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.proxy.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetProxyKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.proxy.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.proxy.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProxy<
  TError = Exclude<Awaited<ReturnType<typeof client.proxy.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.proxy.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.proxy.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetProxyKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.proxy.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.proxy.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutProxyKey() {
  return ['proxy', '/proxy', 'PUT'] as const
}

export function usePutProxy<
  TError = Exclude<Awaited<ReturnType<typeof client.proxy.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.proxy.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.proxy.put>[0]
      options: Parameters<typeof client.proxy.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutProxyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.proxy.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.proxy.put>[0]
        options: Parameters<typeof client.proxy.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.proxy.put>[0]
            options: Parameters<typeof client.proxy.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.proxy.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostProxyKey() {
  return ['proxy', '/proxy', 'POST'] as const
}

export function usePostProxy<
  TError = Exclude<Awaited<ReturnType<typeof client.proxy.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.proxy.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.proxy.post>[0]
      options: Parameters<typeof client.proxy.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProxyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.proxy.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.proxy.post>[0]
        options: Parameters<typeof client.proxy.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.proxy.post>[0]
            options: Parameters<typeof client.proxy.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.proxy.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteProxyKey() {
  return ['proxy', '/proxy', 'DELETE'] as const
}

export function useDeleteProxy<
  TError = Exclude<Awaited<ReturnType<typeof client.proxy.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.proxy.delete>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.proxy.delete>[0]
      options: Parameters<typeof client.proxy.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteProxyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.proxy.delete>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.proxy.delete>[0]
        options: Parameters<typeof client.proxy.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.proxy.delete>[0]
            options: Parameters<typeof client.proxy.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.proxy.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getOptionsProxyKey() {
  return ['proxy', '/proxy', 'OPTIONS'] as const
}

export function useOptionsProxy<
  TError = Exclude<Awaited<ReturnType<typeof client.proxy.options>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.proxy.options>>, { error: null }>['data'],
    TError,
    Key,
    { options: Parameters<typeof client.proxy.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsProxyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.proxy.options>>, { error: null }>['data'],
      TError,
      Key,
      { options: Parameters<typeof client.proxy.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        { arg }: { arg: { options: Parameters<typeof client.proxy.options>[0] } },
      ) => {
        const { data, error } = await client.proxy.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchProxyKey() {
  return ['proxy', '/proxy', 'PATCH'] as const
}

export function usePatchProxy<
  TError = Exclude<Awaited<ReturnType<typeof client.proxy.patch>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.proxy.patch>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.proxy.patch>[0]
      options: Parameters<typeof client.proxy.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchProxyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.proxy.patch>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.proxy.patch>[0]
        options: Parameters<typeof client.proxy.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.proxy.patch>[0]
            options: Parameters<typeof client.proxy.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.proxy.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
