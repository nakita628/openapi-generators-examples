import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getSpeakersKey() {
  return ['speakers'] as const
}

export function getGetSpeakersKey() {
  return ['speakers', '/speakers'] as const
}

export function useGetSpeakers<
  TError = Exclude<Awaited<ReturnType<typeof client.speakers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.speakers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.speakers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSpeakersKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.speakers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.speakers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSpeakers<
  TError = Exclude<Awaited<ReturnType<typeof client.speakers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.speakers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.speakers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSpeakersKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.speakers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.speakers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSpeakersKey() {
  return ['speakers', '/speakers', 'POST'] as const
}

export function usePostSpeakers<
  TError = Exclude<Awaited<ReturnType<typeof client.speakers.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.speakers.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.speakers.post>[0]
      options?: Parameters<typeof client.speakers.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSpeakersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.speakers.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.speakers.post>[0]
        options?: Parameters<typeof client.speakers.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.speakers.post>[0]
            options?: Parameters<typeof client.speakers.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.speakers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSpeakersKey() {
  return ['speakers', '/speakers', 'DELETE'] as const
}

export function useDeleteSpeakers<
  TError = Exclude<Awaited<ReturnType<typeof client.speakers.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.speakers.delete>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.speakers.delete>[0]
      options?: Parameters<typeof client.speakers.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSpeakersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.speakers.delete>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.speakers.delete>[0]
        options?: Parameters<typeof client.speakers.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.speakers.delete>[0]
            options?: Parameters<typeof client.speakers.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.speakers.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
