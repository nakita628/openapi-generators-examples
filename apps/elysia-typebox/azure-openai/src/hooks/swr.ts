import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getDeploymentsKey() {
  return ['deployments'] as const
}

export function getPostDeploymentsDeploymentIdChatCompletionsKey() {
  return ['deployments', '/deployments/{deployment-id}/chat/completions', 'POST'] as const
}

export function usePostDeploymentsDeploymentIdChatCompletions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.deployments>['chat']['completions']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.deployments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.deployments>['chat']['completions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.deployments>['chat']['completions']['post']>[0]
        options: Parameters<ReturnType<typeof client.deployments>['chat']['completions']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDeploymentsDeploymentIdChatCompletionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.deployments>['chat']['completions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.deployments>['chat']['completions']['post']>[0]
        options: Parameters<ReturnType<typeof client.deployments>['chat']['completions']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.deployments>['chat']['completions']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.deployments>['chat']['completions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .deployments(params)
          .chat.completions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
