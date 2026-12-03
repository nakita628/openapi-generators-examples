import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getPostApiTaskWebFontCollectionMutationKey() {
  return ['api', '/api/task/web-font/collection', 'POST'] as const
}

export function getPostApiTaskWebFontCollectionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.task)['web-font']['collection']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.task)['web-font']['collection']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.task)['web-font']['collection']['post']>[0]
      options?: Parameters<(typeof client.api.task)['web-font']['collection']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTaskWebFontCollectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.task['web-font'].collection.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiTaskWebFontCollection<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.task)['web-font']['collection']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.task)['web-font']['collection']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.task)['web-font']['collection']['post']>[0]
            options?: Parameters<(typeof client.api.task)['web-font']['collection']['post']>[1]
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
    const mutationDefaults = getPostApiTaskWebFontCollectionMutationOptions<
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

export function getPostApiTaskWebFontIconsMutationKey() {
  return ['api', '/api/task/web-font/icons', 'POST'] as const
}

export function getPostApiTaskWebFontIconsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.task)['web-font']['icons']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.task)['web-font']['icons']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.task)['web-font']['icons']['post']>[0]
      options?: Parameters<(typeof client.api.task)['web-font']['icons']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiTaskWebFontIconsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.task['web-font'].icons.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiTaskWebFontIcons<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.task)['web-font']['icons']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.task)['web-font']['icons']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.task)['web-font']['icons']['post']>[0]
            options?: Parameters<(typeof client.api.task)['web-font']['icons']['post']>[1]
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
    const mutationDefaults = getPostApiTaskWebFontIconsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
