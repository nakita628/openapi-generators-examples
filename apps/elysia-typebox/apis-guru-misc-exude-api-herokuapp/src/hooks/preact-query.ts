import { useMutation, mutationOptions } from '@tanstack/preact-query'
import type { UseMutationOptions, QueryClient } from '@tanstack/preact-query'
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

export function usePostExudeTypeData<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.exude>['data']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.exude>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostExudeTypeDataMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostExudeTypeFile<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.exude>['file']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.exude>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostExudeTypeFileMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
