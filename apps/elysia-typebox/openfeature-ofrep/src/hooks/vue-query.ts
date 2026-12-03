import { useMutation, mutationOptions } from '@tanstack/vue-query'
import type { UseMutationOptions, QueryClient } from '@tanstack/vue-query'
import { toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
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
>(params: MaybeRefOrGetter<Parameters<typeof client.ofrep.v1.evaluate.flags>[0]>) {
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
      const { data, error } = await client.ofrep.v1.evaluate
        .flags(toValue(params))
        .post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.ofrep.v1.evaluate.flags>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
