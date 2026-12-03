import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getGetOnboardingUrlKey() {
  return ['getOnboardingUrl'] as const
}

export function getGetPciQuestionnaireUrlKey() {
  return ['getPciQuestionnaireUrl'] as const
}

export function getPostGetOnboardingUrlMutationKey() {
  return ['getOnboardingUrl', '/getOnboardingUrl', 'POST'] as const
}

export function getPostGetOnboardingUrlMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.getOnboardingUrl.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.getOnboardingUrl.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.getOnboardingUrl.post>[0]
      options?: Parameters<typeof client.getOnboardingUrl.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGetOnboardingUrlMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.getOnboardingUrl.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGetOnboardingUrl<
  TError = Exclude<Awaited<ReturnType<typeof client.getOnboardingUrl.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.getOnboardingUrl.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.getOnboardingUrl.post>[0]
            options?: Parameters<typeof client.getOnboardingUrl.post>[1]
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
    const mutationDefaults = getPostGetOnboardingUrlMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostGetPciQuestionnaireUrlMutationKey() {
  return ['getPciQuestionnaireUrl', '/getPciQuestionnaireUrl', 'POST'] as const
}

export function getPostGetPciQuestionnaireUrlMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.getPciQuestionnaireUrl.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.getPciQuestionnaireUrl.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.getPciQuestionnaireUrl.post>[0]
      options?: Parameters<typeof client.getPciQuestionnaireUrl.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGetPciQuestionnaireUrlMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.getPciQuestionnaireUrl.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGetPciQuestionnaireUrl<
  TError = Exclude<Awaited<ReturnType<typeof client.getPciQuestionnaireUrl.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.getPciQuestionnaireUrl.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.getPciQuestionnaireUrl.post>[0]
            options?: Parameters<typeof client.getPciQuestionnaireUrl.post>[1]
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
    const mutationDefaults = getPostGetPciQuestionnaireUrlMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
