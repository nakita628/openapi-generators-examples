import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getAnythingKey() {
  return ['anything'] as const
}

export function getPutAnythingStringsKey() {
  return ['anything', '/anything/strings', 'PUT'] as const
}

export function usePutAnythingStrings<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.strings.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.anything.strings.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.anything.strings.put>[0]
      options?: Parameters<typeof client.anything.strings.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAnythingStringsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.anything.strings.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.anything.strings.put>[0]
        options?: Parameters<typeof client.anything.strings.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.anything.strings.put>[0]
            options?: Parameters<typeof client.anything.strings.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.anything.strings.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAnythingStringsKey() {
  return ['anything', '/anything/strings', 'POST'] as const
}

export function usePostAnythingStrings<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.strings.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.anything.strings.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.anything.strings.post>[0]
      options?: Parameters<typeof client.anything.strings.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAnythingStringsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.anything.strings.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.anything.strings.post>[0]
        options?: Parameters<typeof client.anything.strings.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.anything.strings.post>[0]
            options?: Parameters<typeof client.anything.strings.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.anything.strings.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAnythingStringsTopLevelPayloadsKey() {
  return ['anything', '/anything/strings/top-level-payloads', 'POST'] as const
}

export function usePostAnythingStringsTopLevelPayloads<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything.strings)['top-level-payloads']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.anything.strings)['top-level-payloads']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.anything.strings)['top-level-payloads']['post']>[0]
      options?: Parameters<(typeof client.anything.strings)['top-level-payloads']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAnythingStringsTopLevelPayloadsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.anything.strings)['top-level-payloads']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.anything.strings)['top-level-payloads']['post']>[0]
        options?: Parameters<(typeof client.anything.strings)['top-level-payloads']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.anything.strings)['top-level-payloads']['post']>[0]
            options?: Parameters<(typeof client.anything.strings)['top-level-payloads']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.anything.strings['top-level-payloads'].post(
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

export function getPatchAnythingStringsTopLevelPayloadsKey() {
  return ['anything', '/anything/strings/top-level-payloads', 'PATCH'] as const
}

export function usePatchAnythingStringsTopLevelPayloads<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything.strings)['top-level-payloads']['patch']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.anything.strings)['top-level-payloads']['patch']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.anything.strings)['top-level-payloads']['patch']>[0]
      options?: Parameters<(typeof client.anything.strings)['top-level-payloads']['patch']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchAnythingStringsTopLevelPayloadsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.anything.strings)['top-level-payloads']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.anything.strings)['top-level-payloads']['patch']>[0]
        options?: Parameters<(typeof client.anything.strings)['top-level-payloads']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.anything.strings)['top-level-payloads']['patch']>[0]
            options?: Parameters<(typeof client.anything.strings)['top-level-payloads']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.anything.strings['top-level-payloads'].patch(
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

export function getPutAnythingNumbersKey() {
  return ['anything', '/anything/numbers', 'PUT'] as const
}

export function usePutAnythingNumbers<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.numbers.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.anything.numbers.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.anything.numbers.put>[0]
      options?: Parameters<typeof client.anything.numbers.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAnythingNumbersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.anything.numbers.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.anything.numbers.put>[0]
        options?: Parameters<typeof client.anything.numbers.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.anything.numbers.put>[0]
            options?: Parameters<typeof client.anything.numbers.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.anything.numbers.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAnythingNumbersKey() {
  return ['anything', '/anything/numbers', 'POST'] as const
}

export function usePostAnythingNumbers<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.numbers.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.anything.numbers.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.anything.numbers.post>[0]
      options?: Parameters<typeof client.anything.numbers.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAnythingNumbersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.anything.numbers.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.anything.numbers.post>[0]
        options?: Parameters<typeof client.anything.numbers.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.anything.numbers.post>[0]
            options?: Parameters<typeof client.anything.numbers.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.anything.numbers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchAnythingNumbersKey() {
  return ['anything', '/anything/numbers', 'PATCH'] as const
}

export function usePatchAnythingNumbers<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.numbers.patch>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.anything.numbers.patch>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.anything.numbers.patch>[0]
      options?: Parameters<typeof client.anything.numbers.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchAnythingNumbersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.anything.numbers.patch>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.anything.numbers.patch>[0]
        options?: Parameters<typeof client.anything.numbers.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.anything.numbers.patch>[0]
            options?: Parameters<typeof client.anything.numbers.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.anything.numbers.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAnythingBooleansKey() {
  return ['anything', '/anything/booleans', 'POST'] as const
}

export function usePostAnythingBooleans<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.booleans.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.anything.booleans.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.anything.booleans.post>[0]
      options?: Parameters<typeof client.anything.booleans.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAnythingBooleansKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.anything.booleans.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.anything.booleans.post>[0]
        options?: Parameters<typeof client.anything.booleans.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.anything.booleans.post>[0]
            options?: Parameters<typeof client.anything.booleans.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.anything.booleans.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchAnythingBooleansKey() {
  return ['anything', '/anything/booleans', 'PATCH'] as const
}

export function usePatchAnythingBooleans<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.booleans.patch>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.anything.booleans.patch>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.anything.booleans.patch>[0]
      options?: Parameters<typeof client.anything.booleans.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchAnythingBooleansKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.anything.booleans.patch>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.anything.booleans.patch>[0]
        options?: Parameters<typeof client.anything.booleans.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.anything.booleans.patch>[0]
            options?: Parameters<typeof client.anything.booleans.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.anything.booleans.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAnythingArraysKey() {
  return ['anything', '/anything/arrays', 'POST'] as const
}

export function usePostAnythingArrays<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.arrays.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.anything.arrays.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.anything.arrays.post>[0]
      options?: Parameters<typeof client.anything.arrays.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAnythingArraysKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.anything.arrays.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.anything.arrays.post>[0]
        options?: Parameters<typeof client.anything.arrays.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.anything.arrays.post>[0]
            options?: Parameters<typeof client.anything.arrays.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.anything.arrays.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAnythingArraysTopLevelPayloadsKey() {
  return ['anything', '/anything/arrays/top-level-payloads', 'POST'] as const
}

export function usePostAnythingArraysTopLevelPayloads<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything.arrays)['top-level-payloads']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.anything.arrays)['top-level-payloads']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.anything.arrays)['top-level-payloads']['post']>[0]
      options?: Parameters<(typeof client.anything.arrays)['top-level-payloads']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAnythingArraysTopLevelPayloadsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.anything.arrays)['top-level-payloads']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.anything.arrays)['top-level-payloads']['post']>[0]
        options?: Parameters<(typeof client.anything.arrays)['top-level-payloads']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.anything.arrays)['top-level-payloads']['post']>[0]
            options?: Parameters<(typeof client.anything.arrays)['top-level-payloads']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.anything.arrays['top-level-payloads'].post(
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

export function getPatchAnythingArraysTopLevelPayloadsKey() {
  return ['anything', '/anything/arrays/top-level-payloads', 'PATCH'] as const
}

export function usePatchAnythingArraysTopLevelPayloads<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything.arrays)['top-level-payloads']['patch']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.anything.arrays)['top-level-payloads']['patch']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.anything.arrays)['top-level-payloads']['patch']>[0]
      options?: Parameters<(typeof client.anything.arrays)['top-level-payloads']['patch']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchAnythingArraysTopLevelPayloadsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.anything.arrays)['top-level-payloads']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.anything.arrays)['top-level-payloads']['patch']>[0]
        options?: Parameters<(typeof client.anything.arrays)['top-level-payloads']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.anything.arrays)['top-level-payloads']['patch']>[0]
            options?: Parameters<(typeof client.anything.arrays)['top-level-payloads']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.anything.arrays['top-level-payloads'].patch(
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

export function getPostAnythingObjectsKey() {
  return ['anything', '/anything/objects', 'POST'] as const
}

export function usePostAnythingObjects<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.objects.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.anything.objects.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.anything.objects.post>[0]
      options?: Parameters<typeof client.anything.objects.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAnythingObjectsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.anything.objects.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.anything.objects.post>[0]
        options?: Parameters<typeof client.anything.objects.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.anything.objects.post>[0]
            options?: Parameters<typeof client.anything.objects.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.anything.objects.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAnythingNullKey() {
  return ['anything', '/anything/null', 'POST'] as const
}

export function usePostAnythingNull<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.null.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.anything.null.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.anything.null.post>[0]
      options?: Parameters<typeof client.anything.null.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAnythingNullKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.anything.null.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.anything.null.post>[0]
        options?: Parameters<typeof client.anything.null.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.anything.null.post>[0]
            options?: Parameters<typeof client.anything.null.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.anything.null.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAnythingMixedKey() {
  return ['anything', '/anything/mixed', 'POST'] as const
}

export function usePostAnythingMixed<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.mixed.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.anything.mixed.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.anything.mixed.post>[0]
      options?: Parameters<typeof client.anything.mixed.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAnythingMixedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.anything.mixed.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.anything.mixed.post>[0]
        options?: Parameters<typeof client.anything.mixed.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.anything.mixed.post>[0]
            options?: Parameters<typeof client.anything.mixed.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.anything.mixed.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAnythingCircularKey() {
  return ['anything', '/anything/circular', 'POST'] as const
}

export function usePostAnythingCircular<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.circular.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.anything.circular.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.anything.circular.post>[0]
      options?: Parameters<typeof client.anything.circular.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAnythingCircularKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.anything.circular.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.anything.circular.post>[0]
        options?: Parameters<typeof client.anything.circular.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.anything.circular.post>[0]
            options?: Parameters<typeof client.anything.circular.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.anything.circular.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchAnythingCircularKey() {
  return ['anything', '/anything/circular', 'PATCH'] as const
}

export function usePatchAnythingCircular<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.circular.patch>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.anything.circular.patch>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.anything.circular.patch>[0]
      options?: Parameters<typeof client.anything.circular.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchAnythingCircularKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.anything.circular.patch>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.anything.circular.patch>[0]
        options?: Parameters<typeof client.anything.circular.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.anything.circular.patch>[0]
            options?: Parameters<typeof client.anything.circular.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.anything.circular.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAnythingRawBodyTopLevelPayloadsKey() {
  return ['anything', '/anything/raw_body/top-level-payloads', 'POST'] as const
}

export function usePostAnythingRawBodyTopLevelPayloads<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything.raw_body)['top-level-payloads']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.anything.raw_body)['top-level-payloads']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.anything.raw_body)['top-level-payloads']['post']>[0]
      options?: Parameters<(typeof client.anything.raw_body)['top-level-payloads']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAnythingRawBodyTopLevelPayloadsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.anything.raw_body)['top-level-payloads']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.anything.raw_body)['top-level-payloads']['post']>[0]
        options?: Parameters<(typeof client.anything.raw_body)['top-level-payloads']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.anything.raw_body)['top-level-payloads']['post']>[0]
            options?: Parameters<(typeof client.anything.raw_body)['top-level-payloads']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.anything.raw_body['top-level-payloads'].post(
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

export function getPatchAnythingRawBodyTopLevelPayloadsKey() {
  return ['anything', '/anything/raw_body/top-level-payloads', 'PATCH'] as const
}

export function usePatchAnythingRawBodyTopLevelPayloads<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything.raw_body)['top-level-payloads']['patch']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.anything.raw_body)['top-level-payloads']['patch']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.anything.raw_body)['top-level-payloads']['patch']>[0]
      options?: Parameters<(typeof client.anything.raw_body)['top-level-payloads']['patch']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchAnythingRawBodyTopLevelPayloadsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.anything.raw_body)['top-level-payloads']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.anything.raw_body)['top-level-payloads']['patch']>[0]
        options?: Parameters<(typeof client.anything.raw_body)['top-level-payloads']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.anything.raw_body)['top-level-payloads']['patch']>[0]
            options?: Parameters<
              (typeof client.anything.raw_body)['top-level-payloads']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.anything.raw_body['top-level-payloads'].patch(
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

export function getPostAnythingQuirksKey() {
  return ['anything', '/anything/quirks', 'POST'] as const
}

export function usePostAnythingQuirks<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.quirks.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.anything.quirks.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.anything.quirks.post>[0]
      options?: Parameters<typeof client.anything.quirks.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAnythingQuirksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.anything.quirks.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.anything.quirks.post>[0]
        options?: Parameters<typeof client.anything.quirks.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.anything.quirks.post>[0]
            options?: Parameters<typeof client.anything.quirks.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.anything.quirks.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutAnythingQuirksPolymorphismKey() {
  return ['anything', '/anything/quirks/polymorphism', 'PUT'] as const
}

export function usePutAnythingQuirksPolymorphism<
  TError = Exclude<
    Awaited<ReturnType<typeof client.anything.quirks.polymorphism.put>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.anything.quirks.polymorphism.put>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.anything.quirks.polymorphism.put>[0]
      options?: Parameters<typeof client.anything.quirks.polymorphism.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAnythingQuirksPolymorphismKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.anything.quirks.polymorphism.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.anything.quirks.polymorphism.put>[0]
        options?: Parameters<typeof client.anything.quirks.polymorphism.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.anything.quirks.polymorphism.put>[0]
            options?: Parameters<typeof client.anything.quirks.polymorphism.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.anything.quirks.polymorphism.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAnythingQuirksPolymorphismKey() {
  return ['anything', '/anything/quirks/polymorphism', 'POST'] as const
}

export function usePostAnythingQuirksPolymorphism<
  TError = Exclude<
    Awaited<ReturnType<typeof client.anything.quirks.polymorphism.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.anything.quirks.polymorphism.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.anything.quirks.polymorphism.post>[0]
      options?: Parameters<typeof client.anything.quirks.polymorphism.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAnythingQuirksPolymorphismKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.anything.quirks.polymorphism.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.anything.quirks.polymorphism.post>[0]
        options?: Parameters<typeof client.anything.quirks.polymorphism.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.anything.quirks.polymorphism.post>[0]
            options?: Parameters<typeof client.anything.quirks.polymorphism.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.anything.quirks.polymorphism.post(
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

export function getPatchAnythingQuirksPolymorphismKey() {
  return ['anything', '/anything/quirks/polymorphism', 'PATCH'] as const
}

export function usePatchAnythingQuirksPolymorphism<
  TError = Exclude<
    Awaited<ReturnType<typeof client.anything.quirks.polymorphism.patch>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.anything.quirks.polymorphism.patch>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.anything.quirks.polymorphism.patch>[0]
      options?: Parameters<typeof client.anything.quirks.polymorphism.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchAnythingQuirksPolymorphismKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.anything.quirks.polymorphism.patch>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.anything.quirks.polymorphism.patch>[0]
        options?: Parameters<typeof client.anything.quirks.polymorphism.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.anything.quirks.polymorphism.patch>[0]
            options?: Parameters<typeof client.anything.quirks.polymorphism.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.anything.quirks.polymorphism.patch(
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
