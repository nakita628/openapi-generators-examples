import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getSmsKey() {
  return ['sms'] as const
}

export function getVoiceKey() {
  return ['voice'] as const
}

export function getPostSmsKey() {
  return ['sms', '/sms', 'POST'] as const
}

export function usePostSms<
  TError = Exclude<Awaited<ReturnType<typeof client.sms.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.sms.post>>, { error: null }>['data'],
    TError,
    Key,
    { body?: Parameters<typeof client.sms.post>[0]; options: Parameters<typeof client.sms.post>[1] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSmsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.sms.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.sms.post>[0]
        options: Parameters<typeof client.sms.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.sms.post>[0]
            options: Parameters<typeof client.sms.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sms.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostVoiceKey() {
  return ['voice', '/voice', 'POST'] as const
}

export function usePostVoice<
  TError = Exclude<Awaited<ReturnType<typeof client.voice.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.voice.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.voice.post>[0]
      options: Parameters<typeof client.voice.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostVoiceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.voice.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.voice.post>[0]
        options: Parameters<typeof client.voice.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.voice.post>[0]
            options: Parameters<typeof client.voice.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.voice.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
