import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getV2Key() {
  return ['v2'] as const
}

export function getPostV2ChallengeGenerateMutationKey() {
  return ['v2', '/v2/challenge:generate', 'POST'] as const
}

export function getPostV2ChallengeGenerateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['challenge:generate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['challenge:generate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v2)['challenge:generate']['post']>[0]
      options?: Parameters<(typeof client.v2)['challenge:generate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ChallengeGenerateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['challenge:generate'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV2ChallengeGenerate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['challenge:generate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v2)['challenge:generate']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v2)['challenge:generate']['post']>[0]
            options?: Parameters<(typeof client.v2)['challenge:generate']['post']>[1]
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
    const mutationDefaults = getPostV2ChallengeGenerateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV2ChallengeVerifyMutationKey() {
  return ['v2', '/v2/challenge:verify', 'POST'] as const
}

export function getPostV2ChallengeVerifyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['challenge:verify']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['challenge:verify']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v2)['challenge:verify']['post']>[0]
      options?: Parameters<(typeof client.v2)['challenge:verify']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ChallengeVerifyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['challenge:verify'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV2ChallengeVerify<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['challenge:verify']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v2)['challenge:verify']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v2)['challenge:verify']['post']>[0]
            options?: Parameters<(typeof client.v2)['challenge:verify']['post']>[1]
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
    const mutationDefaults = getPostV2ChallengeVerifyMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
