import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getAnythingKey() {
  return ['anything'] as const
}

export function getPostAnythingAndKey() {
  return ['anything', '/anything/and', 'POST'] as const
}

export function usePostAnythingAnd<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.and.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.anything.and.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.anything.and.post>[0]
      options?: Parameters<typeof client.anything.and.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAnythingAndKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.anything.and.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.anything.and.post>[0]
        options?: Parameters<typeof client.anything.and.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.anything.and.post>[0]
            options?: Parameters<typeof client.anything.and.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.anything.and.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAnythingOrKey() {
  return ['anything', '/anything/or', 'POST'] as const
}

export function usePostAnythingOr<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.or.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.anything.or.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.anything.or.post>[0]
      options?: Parameters<typeof client.anything.or.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAnythingOrKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.anything.or.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.anything.or.post>[0]
        options?: Parameters<typeof client.anything.or.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.anything.or.post>[0]
            options?: Parameters<typeof client.anything.or.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.anything.or.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAnythingAndOrKey() {
  return ['anything', '/anything/and-or', 'POST'] as const
}

export function usePostAnythingAndOr<
  TError = Exclude<Awaited<ReturnType<(typeof client.anything)['and-or']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.anything)['and-or']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.anything)['and-or']['post']>[0]
      options?: Parameters<(typeof client.anything)['and-or']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAnythingAndOrKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.anything)['and-or']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.anything)['and-or']['post']>[0]
        options?: Parameters<(typeof client.anything)['and-or']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client.anything)['and-or']['post']>[0]
            options?: Parameters<(typeof client.anything)['and-or']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.anything['and-or'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAnythingManyAndOrKey() {
  return ['anything', '/anything/many-and-or', 'POST'] as const
}

export function usePostAnythingManyAndOr<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything)['many-and-or']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.anything)['many-and-or']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.anything)['many-and-or']['post']>[0]
      options?: Parameters<(typeof client.anything)['many-and-or']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAnythingManyAndOrKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.anything)['many-and-or']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.anything)['many-and-or']['post']>[0]
        options?: Parameters<(typeof client.anything)['many-and-or']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client.anything)['many-and-or']['post']>[0]
            options?: Parameters<(typeof client.anything)['many-and-or']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.anything['many-and-or'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
