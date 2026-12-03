import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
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

export function getPatchPetsMutationKey() {
  return ['pets', '/pets', 'PATCH'] as const
}

export function getPatchPetsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.pets.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.pets.patch>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.pets.patch>[0]
      options?: Parameters<typeof client.pets.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchPetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.pets.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchPets<
  TError = Exclude<Awaited<ReturnType<typeof client.pets.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.pets.patch>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.pets.patch>[0]
            options?: Parameters<typeof client.pets.patch>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchPetsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAnythingAllOfObjectMutationKey() {
  return ['anything', '/anything/all-of-object', 'POST'] as const
}

export function getPostAnythingAllOfObjectMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything)['all-of-object']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.anything)['all-of-object']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.anything)['all-of-object']['post']>[0]
      options?: Parameters<(typeof client.anything)['all-of-object']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAnythingAllOfObjectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.anything['all-of-object'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAnythingAllOfObject<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything)['all-of-object']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.anything)['all-of-object']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.anything)['all-of-object']['post']>[0]
            options?: Parameters<(typeof client.anything)['all-of-object']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAnythingAllOfObjectMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAnythingAnyOfObjectMutationKey() {
  return ['anything', '/anything/any-of-object', 'POST'] as const
}

export function getPostAnythingAnyOfObjectMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything)['any-of-object']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.anything)['any-of-object']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.anything)['any-of-object']['post']>[0]
      options?: Parameters<(typeof client.anything)['any-of-object']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAnythingAnyOfObjectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.anything['any-of-object'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAnythingAnyOfObject<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything)['any-of-object']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.anything)['any-of-object']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.anything)['any-of-object']['post']>[0]
            options?: Parameters<(typeof client.anything)['any-of-object']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAnythingAnyOfObjectMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAnythingAnyOfPrimitiveMutationKey() {
  return ['anything', '/anything/any-of-primitive', 'POST'] as const
}

export function getPostAnythingAnyOfPrimitiveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything)['any-of-primitive']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.anything)['any-of-primitive']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.anything)['any-of-primitive']['post']>[0]
      options?: Parameters<(typeof client.anything)['any-of-primitive']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAnythingAnyOfPrimitiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.anything['any-of-primitive'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAnythingAnyOfPrimitive<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything)['any-of-primitive']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.anything)['any-of-primitive']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.anything)['any-of-primitive']['post']>[0]
            options?: Parameters<(typeof client.anything)['any-of-primitive']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAnythingAnyOfPrimitiveMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAnyOfWithTypeMutationKey() {
  return ['any-of-with-type', '/any-of-with-type', 'POST'] as const
}

export function getPostAnyOfWithTypeMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['any-of-with-type']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['any-of-with-type']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['any-of-with-type']['post']>[0]
      options?: Parameters<(typeof client)['any-of-with-type']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAnyOfWithTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['any-of-with-type'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAnyOfWithType<
  TError = Exclude<Awaited<ReturnType<(typeof client)['any-of-with-type']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['any-of-with-type']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['any-of-with-type']['post']>[0]
            options?: Parameters<(typeof client)['any-of-with-type']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAnyOfWithTypeMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAnythingOneOfObjectMutationKey() {
  return ['anything', '/anything/one-of-object', 'POST'] as const
}

export function getPostAnythingOneOfObjectMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything)['one-of-object']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.anything)['one-of-object']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.anything)['one-of-object']['post']>[0]
      options?: Parameters<(typeof client.anything)['one-of-object']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAnythingOneOfObjectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.anything['one-of-object'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAnythingOneOfObject<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything)['one-of-object']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.anything)['one-of-object']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.anything)['one-of-object']['post']>[0]
            options?: Parameters<(typeof client.anything)['one-of-object']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAnythingOneOfObjectMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAnythingOneOfPrimitiveMutationKey() {
  return ['anything', '/anything/one-of-primitive', 'POST'] as const
}

export function getPostAnythingOneOfPrimitiveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything)['one-of-primitive']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.anything)['one-of-primitive']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.anything)['one-of-primitive']['post']>[0]
      options?: Parameters<(typeof client.anything)['one-of-primitive']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAnythingOneOfPrimitiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.anything['one-of-primitive'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAnythingOneOfPrimitive<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything)['one-of-primitive']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.anything)['one-of-primitive']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.anything)['one-of-primitive']['post']>[0]
            options?: Parameters<(typeof client.anything)['one-of-primitive']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAnythingOneOfPrimitiveMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAnythingOneOfObjectRefMutationKey() {
  return ['anything', '/anything/one-of-object-ref', 'POST'] as const
}

export function getPostAnythingOneOfObjectRefMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything)['one-of-object-ref']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.anything)['one-of-object-ref']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.anything)['one-of-object-ref']['post']>[0]
      options?: Parameters<(typeof client.anything)['one-of-object-ref']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAnythingOneOfObjectRefMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.anything['one-of-object-ref'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAnythingOneOfObjectRef<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything)['one-of-object-ref']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.anything)['one-of-object-ref']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.anything)['one-of-object-ref']['post']>[0]
            options?: Parameters<(typeof client.anything)['one-of-object-ref']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAnythingOneOfObjectRefMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostOneOfComplexMutationKey() {
  return ['one-of-complex', '/one-of-complex', 'POST'] as const
}

export function getPostOneOfComplexMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['one-of-complex']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['one-of-complex']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['one-of-complex']['post']>[0]
      options?: Parameters<(typeof client)['one-of-complex']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOneOfComplexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['one-of-complex'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOneOfComplex<
  TError = Exclude<Awaited<ReturnType<(typeof client)['one-of-complex']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['one-of-complex']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['one-of-complex']['post']>[0]
            options?: Parameters<(typeof client)['one-of-complex']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostOneOfComplexMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAnythingNestedOneOfObjectRefMutationKey() {
  return ['anything', '/anything/nested-one-of-object-ref', 'POST'] as const
}

export function getPostAnythingNestedOneOfObjectRefMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything)['nested-one-of-object-ref']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.anything)['nested-one-of-object-ref']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.anything)['nested-one-of-object-ref']['post']>[0]
      options?: Parameters<(typeof client.anything)['nested-one-of-object-ref']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAnythingNestedOneOfObjectRefMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.anything['nested-one-of-object-ref'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAnythingNestedOneOfObjectRef<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything)['nested-one-of-object-ref']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.anything)['nested-one-of-object-ref']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.anything)['nested-one-of-object-ref']['post']>[0]
            options?: Parameters<(typeof client.anything)['nested-one-of-object-ref']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAnythingNestedOneOfObjectRefMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAnythingNestedOneOfRefMutationKey() {
  return ['anything', '/anything/nested-one-of-ref', 'POST'] as const
}

export function getPostAnythingNestedOneOfRefMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything)['nested-one-of-ref']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.anything)['nested-one-of-ref']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.anything)['nested-one-of-ref']['post']>[0]
      options?: Parameters<(typeof client.anything)['nested-one-of-ref']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAnythingNestedOneOfRefMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.anything['nested-one-of-ref'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAnythingNestedOneOfRef<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything)['nested-one-of-ref']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.anything)['nested-one-of-ref']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.anything)['nested-one-of-ref']['post']>[0]
            options?: Parameters<(typeof client.anything)['nested-one-of-ref']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAnythingNestedOneOfRefMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAnythingNestedOneOfObjectWithNestedOneOfMutationKey() {
  return ['anything', '/anything/nested-one-of-object-with-nested-one-of', 'POST'] as const
}

export function getPostAnythingNestedOneOfObjectWithNestedOneOfMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.anything)['nested-one-of-object-with-nested-one-of']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.anything)['nested-one-of-object-with-nested-one-of']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.anything)['nested-one-of-object-with-nested-one-of']['post']
      >[0]
      options?: Parameters<
        (typeof client.anything)['nested-one-of-object-with-nested-one-of']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAnythingNestedOneOfObjectWithNestedOneOfMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.anything['nested-one-of-object-with-nested-one-of'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostAnythingNestedOneOfObjectWithNestedOneOf<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.anything)['nested-one-of-object-with-nested-one-of']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.anything)['nested-one-of-object-with-nested-one-of']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.anything)['nested-one-of-object-with-nested-one-of']['post']
            >[0]
            options?: Parameters<
              (typeof client.anything)['nested-one-of-object-with-nested-one-of']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAnythingNestedOneOfObjectWithNestedOneOfMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostOneOfWithTypeMutationKey() {
  return ['one-of-with-type', '/one-of-with-type', 'POST'] as const
}

export function getPostOneOfWithTypeMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['one-of-with-type']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['one-of-with-type']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['one-of-with-type']['post']>[0]
      options?: Parameters<(typeof client)['one-of-with-type']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOneOfWithTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['one-of-with-type'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOneOfWithType<
  TError = Exclude<Awaited<ReturnType<(typeof client)['one-of-with-type']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['one-of-with-type']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['one-of-with-type']['post']>[0]
            options?: Parameters<(typeof client)['one-of-with-type']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostOneOfWithTypeMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
