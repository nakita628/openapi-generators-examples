import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getOfrepKey() {
  return ['ofrep'] as const
}

export function getPostOfrepV1EvaluateFlagsKeyKey() {
  return ['ofrep', '/ofrep/v1/evaluate/flags/{key}', 'POST'] as const
}

export function usePostOfrepV1EvaluateFlagsKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ofrep.v1.evaluate.flags>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ofrep.v1.evaluate.flags>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ofrep.v1.evaluate.flags>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ofrep.v1.evaluate.flags>['post']>[0]
        options?: Parameters<ReturnType<typeof client.ofrep.v1.evaluate.flags>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOfrepV1EvaluateFlagsKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ofrep.v1.evaluate.flags>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ofrep.v1.evaluate.flags>['post']>[0]
        options?: Parameters<ReturnType<typeof client.ofrep.v1.evaluate.flags>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.ofrep.v1.evaluate.flags>['post']>[0]
            options?: Parameters<ReturnType<typeof client.ofrep.v1.evaluate.flags>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.ofrep.v1.evaluate
          .flags(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOfrepV1EvaluateFlagsKey() {
  return ['ofrep', '/ofrep/v1/evaluate/flags', 'POST'] as const
}

export function usePostOfrepV1EvaluateFlags<
  TError = Exclude<Awaited<ReturnType<typeof client.ofrep.v1.evaluate.flags.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.ofrep.v1.evaluate.flags.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ofrep.v1.evaluate.flags.post>[0]
      options?: Parameters<typeof client.ofrep.v1.evaluate.flags.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOfrepV1EvaluateFlagsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.ofrep.v1.evaluate.flags.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ofrep.v1.evaluate.flags.post>[0]
        options?: Parameters<typeof client.ofrep.v1.evaluate.flags.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ofrep.v1.evaluate.flags.post>[0]
            options?: Parameters<typeof client.ofrep.v1.evaluate.flags.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ofrep.v1.evaluate.flags.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
