import { useMutation, mutationOptions } from '@tanstack/vue-query'
import type { UseMutationOptions, QueryClient } from '@tanstack/vue-query'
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

export function usePostYourPullDOCRequestAPIPath<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['Your Pull DOC Request API Path']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostYourPullDOCRequestAPIPathMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostYourPullURIRequestAPIPath<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['Your Pull URI Request API Path']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostYourPullURIRequestAPIPathMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
