import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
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

export function getPutAnythingTopLevelArrayMutationKey() {
  return ['anything', '/anything/top-level-array', 'PUT'] as const
}

export function getPutAnythingTopLevelArrayMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything)['top-level-array']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.anything)['top-level-array']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.anything)['top-level-array']['put']>[0]
      options?: Parameters<(typeof client.anything)['top-level-array']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAnythingTopLevelArrayMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.anything['top-level-array'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutAnythingTopLevelArray<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything)['top-level-array']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.anything)['top-level-array']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.anything)['top-level-array']['put']>[0]
            options?: Parameters<(typeof client.anything)['top-level-array']['put']>[1]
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
    const mutationDefaults = getPutAnythingTopLevelArrayMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAnythingTopLevelArrayMutationKey() {
  return ['anything', '/anything/top-level-array', 'POST'] as const
}

export function getPostAnythingTopLevelArrayMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything)['top-level-array']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.anything)['top-level-array']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.anything)['top-level-array']['post']>[0]
      options?: Parameters<(typeof client.anything)['top-level-array']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAnythingTopLevelArrayMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.anything['top-level-array'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAnythingTopLevelArray<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything)['top-level-array']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.anything)['top-level-array']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.anything)['top-level-array']['post']>[0]
            options?: Parameters<(typeof client.anything)['top-level-array']['post']>[1]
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
    const mutationDefaults = getPostAnythingTopLevelArrayMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAnythingTopLevelObjectSimpleMutationKey() {
  return ['anything', '/anything/top-level-object/simple', 'POST'] as const
}

export function getPostAnythingTopLevelObjectSimpleMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything)['top-level-object']['simple']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.anything)['top-level-object']['simple']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.anything)['top-level-object']['simple']['post']>[0]
      options?: Parameters<(typeof client.anything)['top-level-object']['simple']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAnythingTopLevelObjectSimpleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.anything['top-level-object'].simple.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAnythingTopLevelObjectSimple<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything)['top-level-object']['simple']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.anything)['top-level-object']['simple']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.anything)['top-level-object']['simple']['post']>[0]
            options?: Parameters<(typeof client.anything)['top-level-object']['simple']['post']>[1]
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
    const mutationDefaults = getPostAnythingTopLevelObjectSimpleMutationOptions<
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

export function getPostTopLevelObjectOfEverythingMutationKey() {
  return ['top-level-object', '/top-level-object/of-everything', 'POST'] as const
}

export function getPostTopLevelObjectOfEverythingMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['top-level-object']['of-everything']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['top-level-object']['of-everything']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['top-level-object']['of-everything']['post']>[0]
      options?: Parameters<(typeof client)['top-level-object']['of-everything']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTopLevelObjectOfEverythingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['top-level-object']['of-everything'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTopLevelObjectOfEverything<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['top-level-object']['of-everything']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['top-level-object']['of-everything']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['top-level-object']['of-everything']['post']>[0]
            options?: Parameters<(typeof client)['top-level-object']['of-everything']['post']>[1]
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
    const mutationDefaults = getPostTopLevelObjectOfEverythingMutationOptions<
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

export function getPostMultischemaOfEverythingMutationKey() {
  return ['multischema', '/multischema/of-everything', 'POST'] as const
}

export function getPostMultischemaOfEverythingMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.multischema)['of-everything']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.multischema)['of-everything']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.multischema)['of-everything']['post']>[0]
      options?: Parameters<(typeof client.multischema)['of-everything']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMultischemaOfEverythingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.multischema['of-everything'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostMultischemaOfEverything<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.multischema)['of-everything']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.multischema)['of-everything']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.multischema)['of-everything']['post']>[0]
            options?: Parameters<(typeof client.multischema)['of-everything']['post']>[1]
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
    const mutationDefaults = getPostMultischemaOfEverythingMutationOptions<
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
