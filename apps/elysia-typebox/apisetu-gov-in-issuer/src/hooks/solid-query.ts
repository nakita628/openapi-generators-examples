import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getYourPullDOCRequestAPIPathKey() {
  return ['Your Pull DOC Request API Path'] as const
}

export function getYourPullURIRequestAPIPathKey() {
  return ['Your Pull URI Request API Path'] as const
}

export function getPostYourPullDOCRequestAPIPathMutationKey() {
  return ['Your Pull DOC Request API Path', '/Your Pull DOC Request API Path', 'POST'] as const
}

export function getPostYourPullDOCRequestAPIPathMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['Your Pull DOC Request API Path']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['Your Pull DOC Request API Path']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['Your Pull DOC Request API Path']['post']>[0]
      options?: Parameters<(typeof client)['Your Pull DOC Request API Path']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostYourPullDOCRequestAPIPathMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['Your Pull DOC Request API Path'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostYourPullDOCRequestAPIPath<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['Your Pull DOC Request API Path']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['Your Pull DOC Request API Path']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['Your Pull DOC Request API Path']['post']>[0]
            options?: Parameters<(typeof client)['Your Pull DOC Request API Path']['post']>[1]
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
    const mutationDefaults = getPostYourPullDOCRequestAPIPathMutationOptions<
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

export function getPostYourPullURIRequestAPIPathMutationKey() {
  return ['Your Pull URI Request API Path', '/Your Pull URI Request API Path', 'POST'] as const
}

export function getPostYourPullURIRequestAPIPathMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['Your Pull URI Request API Path']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['Your Pull URI Request API Path']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['Your Pull URI Request API Path']['post']>[0]
      options?: Parameters<(typeof client)['Your Pull URI Request API Path']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostYourPullURIRequestAPIPathMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['Your Pull URI Request API Path'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostYourPullURIRequestAPIPath<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['Your Pull URI Request API Path']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['Your Pull URI Request API Path']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['Your Pull URI Request API Path']['post']>[0]
            options?: Parameters<(typeof client)['Your Pull URI Request API Path']['post']>[1]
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
    const mutationDefaults = getPostYourPullURIRequestAPIPathMutationOptions<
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
