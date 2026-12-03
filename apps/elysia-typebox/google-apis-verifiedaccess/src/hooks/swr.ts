import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getV2Key() {
  return ['v2'] as const
}

export function getPostV2ChallengeGenerateKey() {
  return ['v2', '/v2/challenge:generate', 'POST'] as const
}

export function usePostV2ChallengeGenerate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['challenge:generate']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['challenge:generate']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v2)['challenge:generate']['post']>[0]
      options?: Parameters<(typeof client.v2)['challenge:generate']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2ChallengeGenerateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v2)['challenge:generate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v2)['challenge:generate']['post']>[0]
        options?: Parameters<(typeof client.v2)['challenge:generate']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v2)['challenge:generate']['post']>[0]
            options?: Parameters<(typeof client.v2)['challenge:generate']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['challenge:generate'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2ChallengeVerifyKey() {
  return ['v2', '/v2/challenge:verify', 'POST'] as const
}

export function usePostV2ChallengeVerify<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['challenge:verify']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['challenge:verify']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v2)['challenge:verify']['post']>[0]
      options?: Parameters<(typeof client.v2)['challenge:verify']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2ChallengeVerifyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v2)['challenge:verify']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v2)['challenge:verify']['post']>[0]
        options?: Parameters<(typeof client.v2)['challenge:verify']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v2)['challenge:verify']['post']>[0]
            options?: Parameters<(typeof client.v2)['challenge:verify']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['challenge:verify'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
