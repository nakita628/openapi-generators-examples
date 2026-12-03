import { useMutation, mutationOptions } from '@tanstack/preact-query'
import type { UseMutationOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getOfrepKey() {
  return ['ofrep'] as const
}

export function getPostOfrepV1EvaluateFlagsKeyMutationKey() {
  return ['ofrep', '/ofrep/v1/evaluate/flags/{key}', 'POST'] as const
}

export function getPostOfrepV1EvaluateFlagsKeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ofrep.v1.evaluate.flags>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ofrep.v1.evaluate.flags>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ofrep.v1.evaluate.flags>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.ofrep.v1.evaluate.flags>['post']>[0]
      options?: Parameters<ReturnType<typeof client.ofrep.v1.evaluate.flags>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOfrepV1EvaluateFlagsKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ofrep.v1.evaluate.flags(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOfrepV1EvaluateFlagsKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ofrep.v1.evaluate.flags>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ofrep.v1.evaluate.flags>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ofrep.v1.evaluate.flags>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.ofrep.v1.evaluate.flags>['post']>[0]
          options?: Parameters<ReturnType<typeof client.ofrep.v1.evaluate.flags>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOfrepV1EvaluateFlagsKeyMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostOfrepV1EvaluateFlagsMutationKey() {
  return ['ofrep', '/ofrep/v1/evaluate/flags', 'POST'] as const
}

export function getPostOfrepV1EvaluateFlagsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ofrep.v1.evaluate.flags.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.ofrep.v1.evaluate.flags.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.ofrep.v1.evaluate.flags.post>[0]
      options?: Parameters<typeof client.ofrep.v1.evaluate.flags.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOfrepV1EvaluateFlagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ofrep.v1.evaluate.flags.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOfrepV1EvaluateFlags<
  TError = Exclude<Awaited<ReturnType<typeof client.ofrep.v1.evaluate.flags.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.ofrep.v1.evaluate.flags.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.ofrep.v1.evaluate.flags.post>[0]
          options?: Parameters<typeof client.ofrep.v1.evaluate.flags.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOfrepV1EvaluateFlagsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
