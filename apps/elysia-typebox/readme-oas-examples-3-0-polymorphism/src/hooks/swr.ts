import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getAnyOfWithTypeKey() {
  return ['any-of-with-type'] as const
}

export function getAnythingKey() {
  return ['anything'] as const
}

export function getOneOfComplexKey() {
  return ['one-of-complex'] as const
}

export function getOneOfWithTypeKey() {
  return ['one-of-with-type'] as const
}

export function getPetsKey() {
  return ['pets'] as const
}

export function getPatchPetsKey() {
  return ['pets', '/pets', 'PATCH'] as const
}

export function usePatchPets<
  TError = Exclude<Awaited<ReturnType<typeof client.pets.patch>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.pets.patch>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.pets.patch>[0]
      options?: Parameters<typeof client.pets.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchPetsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.pets.patch>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.pets.patch>[0]
        options?: Parameters<typeof client.pets.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.pets.patch>[0]
            options?: Parameters<typeof client.pets.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.pets.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAnythingAllOfObjectKey() {
  return ['anything', '/anything/all-of-object', 'POST'] as const
}

export function usePostAnythingAllOfObject<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything)['all-of-object']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.anything)['all-of-object']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.anything)['all-of-object']['post']>[0]
      options?: Parameters<(typeof client.anything)['all-of-object']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAnythingAllOfObjectKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.anything)['all-of-object']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.anything)['all-of-object']['post']>[0]
        options?: Parameters<(typeof client.anything)['all-of-object']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.anything)['all-of-object']['post']>[0]
            options?: Parameters<(typeof client.anything)['all-of-object']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.anything['all-of-object'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAnythingAnyOfObjectKey() {
  return ['anything', '/anything/any-of-object', 'POST'] as const
}

export function usePostAnythingAnyOfObject<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything)['any-of-object']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.anything)['any-of-object']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.anything)['any-of-object']['post']>[0]
      options?: Parameters<(typeof client.anything)['any-of-object']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAnythingAnyOfObjectKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.anything)['any-of-object']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.anything)['any-of-object']['post']>[0]
        options?: Parameters<(typeof client.anything)['any-of-object']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.anything)['any-of-object']['post']>[0]
            options?: Parameters<(typeof client.anything)['any-of-object']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.anything['any-of-object'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAnythingAnyOfPrimitiveKey() {
  return ['anything', '/anything/any-of-primitive', 'POST'] as const
}

export function usePostAnythingAnyOfPrimitive<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything)['any-of-primitive']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.anything)['any-of-primitive']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.anything)['any-of-primitive']['post']>[0]
      options?: Parameters<(typeof client.anything)['any-of-primitive']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAnythingAnyOfPrimitiveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.anything)['any-of-primitive']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.anything)['any-of-primitive']['post']>[0]
        options?: Parameters<(typeof client.anything)['any-of-primitive']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.anything)['any-of-primitive']['post']>[0]
            options?: Parameters<(typeof client.anything)['any-of-primitive']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.anything['any-of-primitive'].post(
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

export function getPostAnyOfWithTypeKey() {
  return ['any-of-with-type', '/any-of-with-type', 'POST'] as const
}

export function usePostAnyOfWithType<
  TError = Exclude<Awaited<ReturnType<(typeof client)['any-of-with-type']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['any-of-with-type']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['any-of-with-type']['post']>[0]
      options?: Parameters<(typeof client)['any-of-with-type']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAnyOfWithTypeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['any-of-with-type']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['any-of-with-type']['post']>[0]
        options?: Parameters<(typeof client)['any-of-with-type']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['any-of-with-type']['post']>[0]
            options?: Parameters<(typeof client)['any-of-with-type']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['any-of-with-type'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAnythingOneOfObjectKey() {
  return ['anything', '/anything/one-of-object', 'POST'] as const
}

export function usePostAnythingOneOfObject<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything)['one-of-object']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.anything)['one-of-object']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.anything)['one-of-object']['post']>[0]
      options?: Parameters<(typeof client.anything)['one-of-object']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAnythingOneOfObjectKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.anything)['one-of-object']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.anything)['one-of-object']['post']>[0]
        options?: Parameters<(typeof client.anything)['one-of-object']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.anything)['one-of-object']['post']>[0]
            options?: Parameters<(typeof client.anything)['one-of-object']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.anything['one-of-object'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAnythingOneOfPrimitiveKey() {
  return ['anything', '/anything/one-of-primitive', 'POST'] as const
}

export function usePostAnythingOneOfPrimitive<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything)['one-of-primitive']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.anything)['one-of-primitive']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.anything)['one-of-primitive']['post']>[0]
      options?: Parameters<(typeof client.anything)['one-of-primitive']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAnythingOneOfPrimitiveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.anything)['one-of-primitive']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.anything)['one-of-primitive']['post']>[0]
        options?: Parameters<(typeof client.anything)['one-of-primitive']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.anything)['one-of-primitive']['post']>[0]
            options?: Parameters<(typeof client.anything)['one-of-primitive']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.anything['one-of-primitive'].post(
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

export function getPostAnythingOneOfObjectRefKey() {
  return ['anything', '/anything/one-of-object-ref', 'POST'] as const
}

export function usePostAnythingOneOfObjectRef<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything)['one-of-object-ref']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.anything)['one-of-object-ref']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.anything)['one-of-object-ref']['post']>[0]
      options?: Parameters<(typeof client.anything)['one-of-object-ref']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAnythingOneOfObjectRefKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.anything)['one-of-object-ref']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.anything)['one-of-object-ref']['post']>[0]
        options?: Parameters<(typeof client.anything)['one-of-object-ref']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.anything)['one-of-object-ref']['post']>[0]
            options?: Parameters<(typeof client.anything)['one-of-object-ref']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.anything['one-of-object-ref'].post(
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

export function getPostOneOfComplexKey() {
  return ['one-of-complex', '/one-of-complex', 'POST'] as const
}

export function usePostOneOfComplex<
  TError = Exclude<Awaited<ReturnType<(typeof client)['one-of-complex']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['one-of-complex']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['one-of-complex']['post']>[0]
      options?: Parameters<(typeof client)['one-of-complex']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOneOfComplexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['one-of-complex']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['one-of-complex']['post']>[0]
        options?: Parameters<(typeof client)['one-of-complex']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['one-of-complex']['post']>[0]
            options?: Parameters<(typeof client)['one-of-complex']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['one-of-complex'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAnythingNestedOneOfObjectRefKey() {
  return ['anything', '/anything/nested-one-of-object-ref', 'POST'] as const
}

export function usePostAnythingNestedOneOfObjectRef<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything)['nested-one-of-object-ref']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.anything)['nested-one-of-object-ref']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.anything)['nested-one-of-object-ref']['post']>[0]
      options?: Parameters<(typeof client.anything)['nested-one-of-object-ref']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAnythingNestedOneOfObjectRefKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.anything)['nested-one-of-object-ref']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.anything)['nested-one-of-object-ref']['post']>[0]
        options?: Parameters<(typeof client.anything)['nested-one-of-object-ref']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.anything)['nested-one-of-object-ref']['post']>[0]
            options?: Parameters<(typeof client.anything)['nested-one-of-object-ref']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.anything['nested-one-of-object-ref'].post(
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

export function getPostAnythingNestedOneOfRefKey() {
  return ['anything', '/anything/nested-one-of-ref', 'POST'] as const
}

export function usePostAnythingNestedOneOfRef<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything)['nested-one-of-ref']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.anything)['nested-one-of-ref']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.anything)['nested-one-of-ref']['post']>[0]
      options?: Parameters<(typeof client.anything)['nested-one-of-ref']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAnythingNestedOneOfRefKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.anything)['nested-one-of-ref']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.anything)['nested-one-of-ref']['post']>[0]
        options?: Parameters<(typeof client.anything)['nested-one-of-ref']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.anything)['nested-one-of-ref']['post']>[0]
            options?: Parameters<(typeof client.anything)['nested-one-of-ref']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.anything['nested-one-of-ref'].post(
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

export function getPostAnythingNestedOneOfObjectWithNestedOneOfKey() {
  return ['anything', '/anything/nested-one-of-object-with-nested-one-of', 'POST'] as const
}

export function usePostAnythingNestedOneOfObjectWithNestedOneOf<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.anything)['nested-one-of-object-with-nested-one-of']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.anything)['nested-one-of-object-with-nested-one-of']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.anything)['nested-one-of-object-with-nested-one-of']['post']
      >[0]
      options?: Parameters<
        (typeof client.anything)['nested-one-of-object-with-nested-one-of']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAnythingNestedOneOfObjectWithNestedOneOfKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.anything)['nested-one-of-object-with-nested-one-of']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.anything)['nested-one-of-object-with-nested-one-of']['post']
        >[0]
        options?: Parameters<
          (typeof client.anything)['nested-one-of-object-with-nested-one-of']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client.anything)['nested-one-of-object-with-nested-one-of']['post']
            >[0]
            options?: Parameters<
              (typeof client.anything)['nested-one-of-object-with-nested-one-of']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.anything[
          'nested-one-of-object-with-nested-one-of'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOneOfWithTypeKey() {
  return ['one-of-with-type', '/one-of-with-type', 'POST'] as const
}

export function usePostOneOfWithType<
  TError = Exclude<Awaited<ReturnType<(typeof client)['one-of-with-type']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['one-of-with-type']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['one-of-with-type']['post']>[0]
      options?: Parameters<(typeof client)['one-of-with-type']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOneOfWithTypeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['one-of-with-type']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['one-of-with-type']['post']>[0]
        options?: Parameters<(typeof client)['one-of-with-type']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['one-of-with-type']['post']>[0]
            options?: Parameters<(typeof client)['one-of-with-type']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['one-of-with-type'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
