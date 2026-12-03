import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getCircularKey() {
  return ['circular'] as const
}

export function getNestedTestKey() {
  return ['nestedTest'] as const
}

export function getNotQuiteCircularKey() {
  return ['not-quite-circular'] as const
}

export function getPutNestedTestKey() {
  return ['nestedTest', '/nestedTest', 'PUT'] as const
}

export function usePutNestedTest<
  TError = Exclude<Awaited<ReturnType<typeof client.nestedTest.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.nestedTest.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.nestedTest.put>[0]
      options?: Parameters<typeof client.nestedTest.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutNestedTestKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.nestedTest.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.nestedTest.put>[0]
        options?: Parameters<typeof client.nestedTest.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.nestedTest.put>[0]
            options?: Parameters<typeof client.nestedTest.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.nestedTest.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutCircularKey() {
  return ['circular', '/circular', 'PUT'] as const
}

export function usePutCircular<
  TError = Exclude<Awaited<ReturnType<typeof client.circular.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.circular.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.circular.put>[0]
      options: Parameters<typeof client.circular.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutCircularKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.circular.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.circular.put>[0]
        options: Parameters<typeof client.circular.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.circular.put>[0]
            options: Parameters<typeof client.circular.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.circular.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostNotQuiteCircularKey() {
  return ['not-quite-circular', '/not-quite-circular', 'POST'] as const
}

export function usePostNotQuiteCircular<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['not-quite-circular']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['not-quite-circular']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['not-quite-circular']['post']>[0]
      options?: Parameters<(typeof client)['not-quite-circular']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostNotQuiteCircularKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['not-quite-circular']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['not-quite-circular']['post']>[0]
        options?: Parameters<(typeof client)['not-quite-circular']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['not-quite-circular']['post']>[0]
            options?: Parameters<(typeof client)['not-quite-circular']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['not-quite-circular'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
