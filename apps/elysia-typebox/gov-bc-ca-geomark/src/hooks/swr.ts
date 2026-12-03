import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getGeomarksKey() {
  return ['geomarks'] as const
}

export function getPostGeomarksCopyKey() {
  return ['geomarks', '/geomarks/copy', 'POST'] as const
}

export function usePostGeomarksCopy<
  TError = Exclude<Awaited<ReturnType<typeof client.geomarks.copy.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.geomarks.copy.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.geomarks.copy.post>[0]
      options: Parameters<typeof client.geomarks.copy.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGeomarksCopyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.geomarks.copy.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.geomarks.copy.post>[0]
        options: Parameters<typeof client.geomarks.copy.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.geomarks.copy.post>[0]
            options: Parameters<typeof client.geomarks.copy.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.geomarks.copy.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGeomarksNewKey() {
  return ['geomarks', '/geomarks/new', 'POST'] as const
}

export function usePostGeomarksNew<
  TError = Exclude<Awaited<ReturnType<typeof client.geomarks.new.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.geomarks.new.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.geomarks.new.post>[0]
      options?: Parameters<typeof client.geomarks.new.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGeomarksNewKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.geomarks.new.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.geomarks.new.post>[0]
        options?: Parameters<typeof client.geomarks.new.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.geomarks.new.post>[0]
            options?: Parameters<typeof client.geomarks.new.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.geomarks.new.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
