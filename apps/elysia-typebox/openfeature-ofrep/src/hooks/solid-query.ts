import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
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

export function createPostOfrepV1EvaluateFlagsKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ofrep.v1.evaluate.flags>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.ofrep.v1.evaluate.flags>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostOfrepV1EvaluateFlagsKeyMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostOfrepV1EvaluateFlags<
  TError = Exclude<Awaited<ReturnType<typeof client.ofrep.v1.evaluate.flags.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostOfrepV1EvaluateFlagsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
