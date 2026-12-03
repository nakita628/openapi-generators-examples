import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getExudeKey() {
  return ['exude'] as const
}

export function getPostExudeTypeDataMutationKey() {
  return ['exude', '/exude/{type}/data', 'POST'] as const
}

export function getPostExudeTypeDataMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.exude>['data']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.exude>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.exude>['data']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.exude>['data']['post']>[0]
      options?: Parameters<ReturnType<typeof client.exude>['data']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostExudeTypeDataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.exude(params).data.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostExudeTypeData<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.exude>['data']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.exude>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.exude>['data']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.exude>['data']['post']>[0]
            options?: Parameters<ReturnType<typeof client.exude>['data']['post']>[1]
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
    const mutationDefaults = getPostExudeTypeDataMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostExudeTypeFileMutationKey() {
  return ['exude', '/exude/{type}/file', 'POST'] as const
}

export function getPostExudeTypeFileMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.exude>['file']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.exude>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.exude>['file']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.exude>['file']['post']>[0]
      options?: Parameters<ReturnType<typeof client.exude>['file']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostExudeTypeFileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.exude(params).file.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostExudeTypeFile<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.exude>['file']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.exude>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.exude>['file']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.exude>['file']['post']>[0]
            options?: Parameters<ReturnType<typeof client.exude>['file']['post']>[1]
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
    const mutationDefaults = getPostExudeTypeFileMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
