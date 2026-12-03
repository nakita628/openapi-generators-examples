import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getSeldonKey() {
  return ['seldon'] as const
}

export function getPostSeldonNamespaceDeploymentApiV10FeedbackKey() {
  return ['seldon', '/seldon/{namespace}/{deployment}/api/v1.0/feedback', 'POST'] as const
}

export function usePostSeldonNamespaceDeploymentApiV10Feedback<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.seldon>>['api']['v1.0']['feedback']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.seldon>[0],
  params2: Parameters<ReturnType<typeof client.seldon>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.seldon>>['api']['v1.0']['feedback']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.seldon>>['api']['v1.0']['feedback']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.seldon>>['api']['v1.0']['feedback']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSeldonNamespaceDeploymentApiV10FeedbackKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.seldon>>['api']['v1.0']['feedback']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.seldon>>['api']['v1.0']['feedback']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.seldon>>['api']['v1.0']['feedback']['post']
        >[1]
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
              ReturnType<ReturnType<typeof client.seldon>>['api']['v1.0']['feedback']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.seldon>>['api']['v1.0']['feedback']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .seldon(params)(params2)
          .api['v1.0'].feedback.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSeldonNamespaceDeploymentApiV10PredictionsKey() {
  return ['seldon', '/seldon/{namespace}/{deployment}/api/v1.0/predictions', 'POST'] as const
}

export function usePostSeldonNamespaceDeploymentApiV10Predictions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.seldon>>['api']['v1.0']['predictions']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.seldon>[0],
  params2: Parameters<ReturnType<typeof client.seldon>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.seldon>>['api']['v1.0']['predictions']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.seldon>>['api']['v1.0']['predictions']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.seldon>>['api']['v1.0']['predictions']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSeldonNamespaceDeploymentApiV10PredictionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.seldon>>['api']['v1.0']['predictions']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.seldon>>['api']['v1.0']['predictions']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.seldon>>['api']['v1.0']['predictions']['post']
        >[1]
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
              ReturnType<ReturnType<typeof client.seldon>>['api']['v1.0']['predictions']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.seldon>>['api']['v1.0']['predictions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .seldon(params)(params2)
          .api['v1.0'].predictions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
