import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getJsontoxmlKey() {
  return ['jsontoxml'] as const
}

export function getXmltojsonKey() {
  return ['xmltojson'] as const
}

export function getPostJsontoxmlKey() {
  return ['jsontoxml', '/jsontoxml', 'POST'] as const
}

export function usePostJsontoxml<
  TError = Exclude<Awaited<ReturnType<typeof client.jsontoxml.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.jsontoxml.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.jsontoxml.post>[0]
      options?: Parameters<typeof client.jsontoxml.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostJsontoxmlKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.jsontoxml.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.jsontoxml.post>[0]
        options?: Parameters<typeof client.jsontoxml.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.jsontoxml.post>[0]
            options?: Parameters<typeof client.jsontoxml.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.jsontoxml.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXmltojsonKey() {
  return ['xmltojson', '/xmltojson', 'POST'] as const
}

export function usePostXmltojson<
  TError = Exclude<Awaited<ReturnType<typeof client.xmltojson.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.xmltojson.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.xmltojson.post>[0]
      options?: Parameters<typeof client.xmltojson.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXmltojsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.xmltojson.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.xmltojson.post>[0]
        options?: Parameters<typeof client.xmltojson.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.xmltojson.post>[0]
            options?: Parameters<typeof client.xmltojson.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.xmltojson.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
