import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getAnythingKey() {
  return ['anything'] as const
}

export function getGetAnythingStringsKey() {
  return ['anything', '/anything/strings'] as const
}

export function useGetAnythingStrings<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.strings.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.anything.strings.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.anything.strings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAnythingStringsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.anything.strings.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.anything.strings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAnythingStrings<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.strings.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.anything.strings.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.anything.strings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAnythingStringsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.anything.strings.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.anything.strings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAnythingStringsKey() {
  return ['anything', '/anything/strings', 'PUT'] as const
}

export function usePutAnythingStrings<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.strings.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.anything.strings.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.anything.strings.put>[0]
      options?: Parameters<typeof client.anything.strings.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAnythingStringsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.anything.strings.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.anything.strings.put>[0]
        options?: Parameters<typeof client.anything.strings.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.anything.strings.put>[0]
            options?: Parameters<typeof client.anything.strings.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.anything.strings.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAnythingStringsKey() {
  return ['anything', '/anything/strings', 'POST'] as const
}

export function usePostAnythingStrings<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.strings.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.anything.strings.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.anything.strings.post>[0]
      options?: Parameters<typeof client.anything.strings.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAnythingStringsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.anything.strings.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.anything.strings.post>[0]
        options?: Parameters<typeof client.anything.strings.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.anything.strings.post>[0]
            options?: Parameters<typeof client.anything.strings.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.anything.strings.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
