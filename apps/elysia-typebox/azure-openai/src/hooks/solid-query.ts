import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getDeploymentsKey() {
  return ['deployments'] as const
}

export function getPostDeploymentsDeploymentIdChatCompletionsMutationKey() {
  return ['deployments', '/deployments/{deployment-id}/chat/completions', 'POST'] as const
}

export function getPostDeploymentsDeploymentIdChatCompletionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.deployments>['chat']['completions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.deployments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.deployments>['chat']['completions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.deployments>['chat']['completions']['post']>[0]
      options: Parameters<ReturnType<typeof client.deployments>['chat']['completions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDeploymentsDeploymentIdChatCompletionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.deployments(params).chat.completions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDeploymentsDeploymentIdChatCompletions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.deployments>['chat']['completions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.deployments>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.deployments>['chat']['completions']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.deployments>['chat']['completions']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.deployments>['chat']['completions']['post']
            >[1]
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
    const mutationDefaults = getPostDeploymentsDeploymentIdChatCompletionsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
