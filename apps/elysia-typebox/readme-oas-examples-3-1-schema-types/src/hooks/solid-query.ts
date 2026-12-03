import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getAnythingKey() {
  return ['anything'] as const
}

export function getPutAnythingStringsMutationKey() {
  return ['anything', '/anything/strings', 'PUT'] as const
}

export function getPutAnythingStringsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.strings.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.anything.strings.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.anything.strings.put>[0]
      options?: Parameters<typeof client.anything.strings.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAnythingStringsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.anything.strings.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutAnythingStrings<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.strings.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.anything.strings.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.anything.strings.put>[0]
            options?: Parameters<typeof client.anything.strings.put>[1]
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
    const mutationDefaults = getPutAnythingStringsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAnythingStringsMutationKey() {
  return ['anything', '/anything/strings', 'POST'] as const
}

export function getPostAnythingStringsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.strings.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.anything.strings.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.anything.strings.post>[0]
      options?: Parameters<typeof client.anything.strings.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAnythingStringsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.anything.strings.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAnythingStrings<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.strings.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.anything.strings.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.anything.strings.post>[0]
            options?: Parameters<typeof client.anything.strings.post>[1]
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
    const mutationDefaults = getPostAnythingStringsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAnythingStringsTopLevelPayloadsMutationKey() {
  return ['anything', '/anything/strings/top-level-payloads', 'POST'] as const
}

export function getPostAnythingStringsTopLevelPayloadsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything.strings)['top-level-payloads']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.anything.strings)['top-level-payloads']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.anything.strings)['top-level-payloads']['post']>[0]
      options?: Parameters<(typeof client.anything.strings)['top-level-payloads']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAnythingStringsTopLevelPayloadsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.anything.strings['top-level-payloads'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostAnythingStringsTopLevelPayloads<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything.strings)['top-level-payloads']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.anything.strings)['top-level-payloads']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.anything.strings)['top-level-payloads']['post']>[0]
            options?: Parameters<(typeof client.anything.strings)['top-level-payloads']['post']>[1]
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
    const mutationDefaults = getPostAnythingStringsTopLevelPayloadsMutationOptions<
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

export function getPatchAnythingStringsTopLevelPayloadsMutationKey() {
  return ['anything', '/anything/strings/top-level-payloads', 'PATCH'] as const
}

export function getPatchAnythingStringsTopLevelPayloadsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything.strings)['top-level-payloads']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.anything.strings)['top-level-payloads']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.anything.strings)['top-level-payloads']['patch']>[0]
      options?: Parameters<(typeof client.anything.strings)['top-level-payloads']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAnythingStringsTopLevelPayloadsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.anything.strings['top-level-payloads'].patch(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPatchAnythingStringsTopLevelPayloads<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything.strings)['top-level-payloads']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.anything.strings)['top-level-payloads']['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.anything.strings)['top-level-payloads']['patch']>[0]
            options?: Parameters<(typeof client.anything.strings)['top-level-payloads']['patch']>[1]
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
    const mutationDefaults = getPatchAnythingStringsTopLevelPayloadsMutationOptions<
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

export function getPutAnythingNumbersMutationKey() {
  return ['anything', '/anything/numbers', 'PUT'] as const
}

export function getPutAnythingNumbersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.numbers.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.anything.numbers.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.anything.numbers.put>[0]
      options?: Parameters<typeof client.anything.numbers.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAnythingNumbersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.anything.numbers.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutAnythingNumbers<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.numbers.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.anything.numbers.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.anything.numbers.put>[0]
            options?: Parameters<typeof client.anything.numbers.put>[1]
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
    const mutationDefaults = getPutAnythingNumbersMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAnythingNumbersMutationKey() {
  return ['anything', '/anything/numbers', 'POST'] as const
}

export function getPostAnythingNumbersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.numbers.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.anything.numbers.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.anything.numbers.post>[0]
      options?: Parameters<typeof client.anything.numbers.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAnythingNumbersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.anything.numbers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAnythingNumbers<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.numbers.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.anything.numbers.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.anything.numbers.post>[0]
            options?: Parameters<typeof client.anything.numbers.post>[1]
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
    const mutationDefaults = getPostAnythingNumbersMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchAnythingNumbersMutationKey() {
  return ['anything', '/anything/numbers', 'PATCH'] as const
}

export function getPatchAnythingNumbersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.numbers.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.anything.numbers.patch>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.anything.numbers.patch>[0]
      options?: Parameters<typeof client.anything.numbers.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAnythingNumbersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.anything.numbers.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchAnythingNumbers<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.numbers.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.anything.numbers.patch>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.anything.numbers.patch>[0]
            options?: Parameters<typeof client.anything.numbers.patch>[1]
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
    const mutationDefaults = getPatchAnythingNumbersMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAnythingBooleansMutationKey() {
  return ['anything', '/anything/booleans', 'POST'] as const
}

export function getPostAnythingBooleansMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.booleans.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.anything.booleans.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.anything.booleans.post>[0]
      options?: Parameters<typeof client.anything.booleans.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAnythingBooleansMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.anything.booleans.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAnythingBooleans<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.booleans.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.anything.booleans.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.anything.booleans.post>[0]
            options?: Parameters<typeof client.anything.booleans.post>[1]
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
    const mutationDefaults = getPostAnythingBooleansMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchAnythingBooleansMutationKey() {
  return ['anything', '/anything/booleans', 'PATCH'] as const
}

export function getPatchAnythingBooleansMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.booleans.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.anything.booleans.patch>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.anything.booleans.patch>[0]
      options?: Parameters<typeof client.anything.booleans.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAnythingBooleansMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.anything.booleans.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchAnythingBooleans<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.booleans.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.anything.booleans.patch>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.anything.booleans.patch>[0]
            options?: Parameters<typeof client.anything.booleans.patch>[1]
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
    const mutationDefaults = getPatchAnythingBooleansMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAnythingArraysMutationKey() {
  return ['anything', '/anything/arrays', 'POST'] as const
}

export function getPostAnythingArraysMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.arrays.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.anything.arrays.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.anything.arrays.post>[0]
      options?: Parameters<typeof client.anything.arrays.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAnythingArraysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.anything.arrays.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAnythingArrays<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.arrays.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.anything.arrays.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.anything.arrays.post>[0]
            options?: Parameters<typeof client.anything.arrays.post>[1]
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
    const mutationDefaults = getPostAnythingArraysMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAnythingArraysTopLevelPayloadsMutationKey() {
  return ['anything', '/anything/arrays/top-level-payloads', 'POST'] as const
}

export function getPostAnythingArraysTopLevelPayloadsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything.arrays)['top-level-payloads']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.anything.arrays)['top-level-payloads']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.anything.arrays)['top-level-payloads']['post']>[0]
      options?: Parameters<(typeof client.anything.arrays)['top-level-payloads']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAnythingArraysTopLevelPayloadsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.anything.arrays['top-level-payloads'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAnythingArraysTopLevelPayloads<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything.arrays)['top-level-payloads']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.anything.arrays)['top-level-payloads']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.anything.arrays)['top-level-payloads']['post']>[0]
            options?: Parameters<(typeof client.anything.arrays)['top-level-payloads']['post']>[1]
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
    const mutationDefaults = getPostAnythingArraysTopLevelPayloadsMutationOptions<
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

export function getPatchAnythingArraysTopLevelPayloadsMutationKey() {
  return ['anything', '/anything/arrays/top-level-payloads', 'PATCH'] as const
}

export function getPatchAnythingArraysTopLevelPayloadsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything.arrays)['top-level-payloads']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.anything.arrays)['top-level-payloads']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.anything.arrays)['top-level-payloads']['patch']>[0]
      options?: Parameters<(typeof client.anything.arrays)['top-level-payloads']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAnythingArraysTopLevelPayloadsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.anything.arrays['top-level-payloads'].patch(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPatchAnythingArraysTopLevelPayloads<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything.arrays)['top-level-payloads']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.anything.arrays)['top-level-payloads']['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.anything.arrays)['top-level-payloads']['patch']>[0]
            options?: Parameters<(typeof client.anything.arrays)['top-level-payloads']['patch']>[1]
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
    const mutationDefaults = getPatchAnythingArraysTopLevelPayloadsMutationOptions<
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

export function getPostAnythingObjectsMutationKey() {
  return ['anything', '/anything/objects', 'POST'] as const
}

export function getPostAnythingObjectsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.objects.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.anything.objects.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.anything.objects.post>[0]
      options?: Parameters<typeof client.anything.objects.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAnythingObjectsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.anything.objects.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAnythingObjects<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.objects.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.anything.objects.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.anything.objects.post>[0]
            options?: Parameters<typeof client.anything.objects.post>[1]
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
    const mutationDefaults = getPostAnythingObjectsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAnythingNullMutationKey() {
  return ['anything', '/anything/null', 'POST'] as const
}

export function getPostAnythingNullMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.null.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.anything.null.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.anything.null.post>[0]
      options?: Parameters<typeof client.anything.null.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAnythingNullMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.anything.null.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAnythingNull<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.null.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.anything.null.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.anything.null.post>[0]
            options?: Parameters<typeof client.anything.null.post>[1]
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
    const mutationDefaults = getPostAnythingNullMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAnythingMixedMutationKey() {
  return ['anything', '/anything/mixed', 'POST'] as const
}

export function getPostAnythingMixedMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.mixed.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.anything.mixed.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.anything.mixed.post>[0]
      options?: Parameters<typeof client.anything.mixed.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAnythingMixedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.anything.mixed.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAnythingMixed<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.mixed.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.anything.mixed.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.anything.mixed.post>[0]
            options?: Parameters<typeof client.anything.mixed.post>[1]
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
    const mutationDefaults = getPostAnythingMixedMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAnythingCircularMutationKey() {
  return ['anything', '/anything/circular', 'POST'] as const
}

export function getPostAnythingCircularMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.circular.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.anything.circular.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.anything.circular.post>[0]
      options?: Parameters<typeof client.anything.circular.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAnythingCircularMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.anything.circular.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAnythingCircular<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.circular.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.anything.circular.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.anything.circular.post>[0]
            options?: Parameters<typeof client.anything.circular.post>[1]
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
    const mutationDefaults = getPostAnythingCircularMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchAnythingCircularMutationKey() {
  return ['anything', '/anything/circular', 'PATCH'] as const
}

export function getPatchAnythingCircularMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.circular.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.anything.circular.patch>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.anything.circular.patch>[0]
      options?: Parameters<typeof client.anything.circular.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAnythingCircularMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.anything.circular.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchAnythingCircular<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.circular.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.anything.circular.patch>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.anything.circular.patch>[0]
            options?: Parameters<typeof client.anything.circular.patch>[1]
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
    const mutationDefaults = getPatchAnythingCircularMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAnythingRawBodyTopLevelPayloadsMutationKey() {
  return ['anything', '/anything/raw_body/top-level-payloads', 'POST'] as const
}

export function getPostAnythingRawBodyTopLevelPayloadsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything.raw_body)['top-level-payloads']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.anything.raw_body)['top-level-payloads']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.anything.raw_body)['top-level-payloads']['post']>[0]
      options?: Parameters<(typeof client.anything.raw_body)['top-level-payloads']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAnythingRawBodyTopLevelPayloadsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.anything.raw_body['top-level-payloads'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostAnythingRawBodyTopLevelPayloads<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything.raw_body)['top-level-payloads']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.anything.raw_body)['top-level-payloads']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.anything.raw_body)['top-level-payloads']['post']>[0]
            options?: Parameters<(typeof client.anything.raw_body)['top-level-payloads']['post']>[1]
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
    const mutationDefaults = getPostAnythingRawBodyTopLevelPayloadsMutationOptions<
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

export function getPatchAnythingRawBodyTopLevelPayloadsMutationKey() {
  return ['anything', '/anything/raw_body/top-level-payloads', 'PATCH'] as const
}

export function getPatchAnythingRawBodyTopLevelPayloadsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything.raw_body)['top-level-payloads']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.anything.raw_body)['top-level-payloads']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.anything.raw_body)['top-level-payloads']['patch']>[0]
      options?: Parameters<(typeof client.anything.raw_body)['top-level-payloads']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAnythingRawBodyTopLevelPayloadsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.anything.raw_body['top-level-payloads'].patch(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPatchAnythingRawBodyTopLevelPayloads<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything.raw_body)['top-level-payloads']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.anything.raw_body)['top-level-payloads']['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.anything.raw_body)['top-level-payloads']['patch']>[0]
            options?: Parameters<
              (typeof client.anything.raw_body)['top-level-payloads']['patch']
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
    const mutationDefaults = getPatchAnythingRawBodyTopLevelPayloadsMutationOptions<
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

export function getPostAnythingQuirksMutationKey() {
  return ['anything', '/anything/quirks', 'POST'] as const
}

export function getPostAnythingQuirksMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.quirks.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.anything.quirks.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.anything.quirks.post>[0]
      options?: Parameters<typeof client.anything.quirks.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAnythingQuirksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.anything.quirks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAnythingQuirks<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.quirks.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.anything.quirks.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.anything.quirks.post>[0]
            options?: Parameters<typeof client.anything.quirks.post>[1]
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
    const mutationDefaults = getPostAnythingQuirksMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutAnythingQuirksPolymorphismMutationKey() {
  return ['anything', '/anything/quirks/polymorphism', 'PUT'] as const
}

export function getPutAnythingQuirksPolymorphismMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.anything.quirks.polymorphism.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.anything.quirks.polymorphism.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.anything.quirks.polymorphism.put>[0]
      options?: Parameters<typeof client.anything.quirks.polymorphism.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAnythingQuirksPolymorphismMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.anything.quirks.polymorphism.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutAnythingQuirksPolymorphism<
  TError = Exclude<
    Awaited<ReturnType<typeof client.anything.quirks.polymorphism.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.anything.quirks.polymorphism.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.anything.quirks.polymorphism.put>[0]
            options?: Parameters<typeof client.anything.quirks.polymorphism.put>[1]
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
    const mutationDefaults = getPutAnythingQuirksPolymorphismMutationOptions<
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

export function getPostAnythingQuirksPolymorphismMutationKey() {
  return ['anything', '/anything/quirks/polymorphism', 'POST'] as const
}

export function getPostAnythingQuirksPolymorphismMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.anything.quirks.polymorphism.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.anything.quirks.polymorphism.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.anything.quirks.polymorphism.post>[0]
      options?: Parameters<typeof client.anything.quirks.polymorphism.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAnythingQuirksPolymorphismMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.anything.quirks.polymorphism.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAnythingQuirksPolymorphism<
  TError = Exclude<
    Awaited<ReturnType<typeof client.anything.quirks.polymorphism.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.anything.quirks.polymorphism.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.anything.quirks.polymorphism.post>[0]
            options?: Parameters<typeof client.anything.quirks.polymorphism.post>[1]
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
    const mutationDefaults = getPostAnythingQuirksPolymorphismMutationOptions<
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

export function getPatchAnythingQuirksPolymorphismMutationKey() {
  return ['anything', '/anything/quirks/polymorphism', 'PATCH'] as const
}

export function getPatchAnythingQuirksPolymorphismMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.anything.quirks.polymorphism.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.anything.quirks.polymorphism.patch>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.anything.quirks.polymorphism.patch>[0]
      options?: Parameters<typeof client.anything.quirks.polymorphism.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAnythingQuirksPolymorphismMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.anything.quirks.polymorphism.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchAnythingQuirksPolymorphism<
  TError = Exclude<
    Awaited<ReturnType<typeof client.anything.quirks.polymorphism.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.anything.quirks.polymorphism.patch>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.anything.quirks.polymorphism.patch>[0]
            options?: Parameters<typeof client.anything.quirks.polymorphism.patch>[1]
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
    const mutationDefaults = getPatchAnythingQuirksPolymorphismMutationOptions<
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
