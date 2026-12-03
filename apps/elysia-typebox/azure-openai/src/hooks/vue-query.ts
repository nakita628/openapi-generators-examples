import { useMutation, mutationOptions } from '@tanstack/vue-query'
import type { UseMutationOptions, QueryClient } from '@tanstack/vue-query'
import { toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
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
>(params: MaybeRefOrGetter<Parameters<typeof client.deployments>[0]>) {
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
      const { data, error } = await client
        .deployments(toValue(params))
        .chat.completions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDeploymentsDeploymentIdChatCompletions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.deployments>['chat']['completions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.deployments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDeploymentsDeploymentIdChatCompletionsMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
