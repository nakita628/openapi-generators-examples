import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getCheckCodeKey() {
  return ['checkCode'] as const
}

export function getSendCodeKey() {
  return ['sendCode'] as const
}

export function getPostCheckCodeKey() {
  return ['checkCode', '/checkCode', 'POST'] as const
}

export function usePostCheckCode<
  TError = Exclude<Awaited<ReturnType<typeof client.checkCode.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.checkCode.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.checkCode.post>[0]
      options?: Parameters<typeof client.checkCode.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCheckCodeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.checkCode.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.checkCode.post>[0]
        options?: Parameters<typeof client.checkCode.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.checkCode.post>[0]
            options?: Parameters<typeof client.checkCode.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.checkCode.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSendCodeKey() {
  return ['sendCode', '/sendCode', 'POST'] as const
}

export function usePostSendCode<
  TError = Exclude<Awaited<ReturnType<typeof client.sendCode.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.sendCode.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.sendCode.post>[0]
      options?: Parameters<typeof client.sendCode.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSendCodeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.sendCode.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.sendCode.post>[0]
        options?: Parameters<typeof client.sendCode.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.sendCode.post>[0]
            options?: Parameters<typeof client.sendCode.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sendCode.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
