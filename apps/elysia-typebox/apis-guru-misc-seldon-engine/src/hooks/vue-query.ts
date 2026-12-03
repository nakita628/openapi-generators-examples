import { useMutation, mutationOptions } from '@tanstack/vue-query'
import type { UseMutationOptions, QueryClient } from '@tanstack/vue-query'
import { toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getSeldonKey() {
  return ['seldon'] as const
}

export function getPostSeldonNamespaceDeploymentApiV10FeedbackMutationKey() {
  return ['seldon', '/seldon/{namespace}/{deployment}/api/v1.0/feedback', 'POST'] as const
}

export function getPostSeldonNamespaceDeploymentApiV10FeedbackMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.seldon>>['api']['v1.0']['feedback']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.seldon>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.seldon>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.seldon>>['api']['v1.0']['feedback']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.seldon>>['api']['v1.0']['feedback']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.seldon>>['api']['v1.0']['feedback']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSeldonNamespaceDeploymentApiV10FeedbackMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .seldon(toValue(params))(toValue(params2))
        .api['v1.0'].feedback.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSeldonNamespaceDeploymentApiV10Feedback<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.seldon>>['api']['v1.0']['feedback']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.seldon>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.seldon>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.seldon>>['api']['v1.0']['feedback']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.seldon>>['api']['v1.0']['feedback']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.seldon>>['api']['v1.0']['feedback']['post']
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
  const mutationDefaults = getPostSeldonNamespaceDeploymentApiV10FeedbackMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSeldonNamespaceDeploymentApiV10PredictionsMutationKey() {
  return ['seldon', '/seldon/{namespace}/{deployment}/api/v1.0/predictions', 'POST'] as const
}

export function getPostSeldonNamespaceDeploymentApiV10PredictionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.seldon>>['api']['v1.0']['predictions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.seldon>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.seldon>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.seldon>>['api']['v1.0']['predictions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.seldon>>['api']['v1.0']['predictions']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.seldon>>['api']['v1.0']['predictions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSeldonNamespaceDeploymentApiV10PredictionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .seldon(toValue(params))(toValue(params2))
        .api['v1.0'].predictions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSeldonNamespaceDeploymentApiV10Predictions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.seldon>>['api']['v1.0']['predictions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.seldon>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.seldon>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.seldon>>['api']['v1.0']['predictions']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.seldon>>['api']['v1.0']['predictions']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.seldon>>['api']['v1.0']['predictions']['post']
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
  const mutationDefaults = getPostSeldonNamespaceDeploymentApiV10PredictionsMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
