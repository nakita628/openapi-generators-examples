import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getAnythingKey() {
  return ['anything'] as const
}

export function getMultischemaKey() {
  return ['multischema'] as const
}

export function getTopLevelObjectKey() {
  return ['top-level-object'] as const
}

export function getPutAnythingTopLevelArrayKey() {
  return ['anything', '/anything/top-level-array', 'PUT'] as const
}

export function usePutAnythingTopLevelArray<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything)['top-level-array']['put']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.anything)['top-level-array']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.anything)['top-level-array']['put']>[0]
      options?: Parameters<(typeof client.anything)['top-level-array']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAnythingTopLevelArrayKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.anything)['top-level-array']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.anything)['top-level-array']['put']>[0]
        options?: Parameters<(typeof client.anything)['top-level-array']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.anything)['top-level-array']['put']>[0]
            options?: Parameters<(typeof client.anything)['top-level-array']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.anything['top-level-array'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAnythingTopLevelArrayKey() {
  return ['anything', '/anything/top-level-array', 'POST'] as const
}

export function usePostAnythingTopLevelArray<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything)['top-level-array']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.anything)['top-level-array']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.anything)['top-level-array']['post']>[0]
      options?: Parameters<(typeof client.anything)['top-level-array']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAnythingTopLevelArrayKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.anything)['top-level-array']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.anything)['top-level-array']['post']>[0]
        options?: Parameters<(typeof client.anything)['top-level-array']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.anything)['top-level-array']['post']>[0]
            options?: Parameters<(typeof client.anything)['top-level-array']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.anything['top-level-array'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAnythingTopLevelObjectSimpleKey() {
  return ['anything', '/anything/top-level-object/simple', 'POST'] as const
}

export function usePostAnythingTopLevelObjectSimple<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything)['top-level-object']['simple']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.anything)['top-level-object']['simple']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.anything)['top-level-object']['simple']['post']>[0]
      options?: Parameters<(typeof client.anything)['top-level-object']['simple']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAnythingTopLevelObjectSimpleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.anything)['top-level-object']['simple']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.anything)['top-level-object']['simple']['post']>[0]
        options?: Parameters<(typeof client.anything)['top-level-object']['simple']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.anything)['top-level-object']['simple']['post']>[0]
            options?: Parameters<(typeof client.anything)['top-level-object']['simple']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.anything['top-level-object'].simple.post(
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

export function getPostTopLevelObjectOfEverythingKey() {
  return ['top-level-object', '/top-level-object/of-everything', 'POST'] as const
}

export function usePostTopLevelObjectOfEverything<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['top-level-object']['of-everything']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['top-level-object']['of-everything']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['top-level-object']['of-everything']['post']>[0]
      options?: Parameters<(typeof client)['top-level-object']['of-everything']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTopLevelObjectOfEverythingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['top-level-object']['of-everything']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['top-level-object']['of-everything']['post']>[0]
        options?: Parameters<(typeof client)['top-level-object']['of-everything']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['top-level-object']['of-everything']['post']>[0]
            options?: Parameters<(typeof client)['top-level-object']['of-everything']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['top-level-object']['of-everything'].post(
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

export function getPostMultischemaOfEverythingKey() {
  return ['multischema', '/multischema/of-everything', 'POST'] as const
}

export function usePostMultischemaOfEverything<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.multischema)['of-everything']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.multischema)['of-everything']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.multischema)['of-everything']['post']>[0]
      options?: Parameters<(typeof client.multischema)['of-everything']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMultischemaOfEverythingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.multischema)['of-everything']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.multischema)['of-everything']['post']>[0]
        options?: Parameters<(typeof client.multischema)['of-everything']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.multischema)['of-everything']['post']>[0]
            options?: Parameters<(typeof client.multischema)['of-everything']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.multischema['of-everything'].post(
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
