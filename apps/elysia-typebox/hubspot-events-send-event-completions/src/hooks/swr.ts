import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getEventsKey() {
  return ['events'] as const
}

export function getPostEvents202609SendKey() {
  return ['events', '/events/2026-09/send', 'POST'] as const
}

export function usePostEvents202609Send<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.events)['2026-09']['send']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.events)['2026-09']['send']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.events)['2026-09']['send']['post']>[0]
      options?: Parameters<(typeof client.events)['2026-09']['send']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEvents202609SendKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.events)['2026-09']['send']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.events)['2026-09']['send']['post']>[0]
        options?: Parameters<(typeof client.events)['2026-09']['send']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.events)['2026-09']['send']['post']>[0]
            options?: Parameters<(typeof client.events)['2026-09']['send']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.events['2026-09'].send.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostEvents202609SendBatchKey() {
  return ['events', '/events/2026-09/send/batch', 'POST'] as const
}

export function usePostEvents202609SendBatch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.events)['2026-09']['send']['batch']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.events)['2026-09']['send']['batch']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.events)['2026-09']['send']['batch']['post']>[0]
      options?: Parameters<(typeof client.events)['2026-09']['send']['batch']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEvents202609SendBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.events)['2026-09']['send']['batch']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.events)['2026-09']['send']['batch']['post']>[0]
        options?: Parameters<(typeof client.events)['2026-09']['send']['batch']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.events)['2026-09']['send']['batch']['post']>[0]
            options?: Parameters<(typeof client.events)['2026-09']['send']['batch']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.events['2026-09'].send.batch.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
