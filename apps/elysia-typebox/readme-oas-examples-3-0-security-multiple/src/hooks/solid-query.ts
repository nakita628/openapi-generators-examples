import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getAnythingKey() {
  return ['anything'] as const
}

export function getPostAnythingAndMutationKey() {
  return ['anything', '/anything/and', 'POST'] as const
}

export function getPostAnythingAndMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.and.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.anything.and.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.anything.and.post>[0]
      options?: Parameters<typeof client.anything.and.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAnythingAndMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.anything.and.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAnythingAnd<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.and.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.anything.and.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.anything.and.post>[0]
            options?: Parameters<typeof client.anything.and.post>[1]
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
    const mutationDefaults = getPostAnythingAndMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAnythingOrMutationKey() {
  return ['anything', '/anything/or', 'POST'] as const
}

export function getPostAnythingOrMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.or.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.anything.or.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.anything.or.post>[0]
      options?: Parameters<typeof client.anything.or.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAnythingOrMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.anything.or.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAnythingOr<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.or.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.anything.or.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.anything.or.post>[0]
            options?: Parameters<typeof client.anything.or.post>[1]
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
    const mutationDefaults = getPostAnythingOrMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAnythingAndOrMutationKey() {
  return ['anything', '/anything/and-or', 'POST'] as const
}

export function getPostAnythingAndOrMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.anything)['and-or']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.anything)['and-or']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.anything)['and-or']['post']>[0]
      options?: Parameters<(typeof client.anything)['and-or']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAnythingAndOrMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.anything['and-or'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAnythingAndOr<
  TError = Exclude<Awaited<ReturnType<(typeof client.anything)['and-or']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.anything)['and-or']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<(typeof client.anything)['and-or']['post']>[0]
            options?: Parameters<(typeof client.anything)['and-or']['post']>[1]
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
    const mutationDefaults = getPostAnythingAndOrMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAnythingManyAndOrMutationKey() {
  return ['anything', '/anything/many-and-or', 'POST'] as const
}

export function getPostAnythingManyAndOrMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything)['many-and-or']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.anything)['many-and-or']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.anything)['many-and-or']['post']>[0]
      options?: Parameters<(typeof client.anything)['many-and-or']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAnythingManyAndOrMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.anything['many-and-or'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAnythingManyAndOr<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything)['many-and-or']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.anything)['many-and-or']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<(typeof client.anything)['many-and-or']['post']>[0]
            options?: Parameters<(typeof client.anything)['many-and-or']['post']>[1]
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
    const mutationDefaults = getPostAnythingManyAndOrMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
