import { useMutation, mutationOptions } from '@tanstack/vue-query'
import type { UseMutationOptions, QueryClient } from '@tanstack/vue-query'
import { toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getEndpointsKey() {
  return ['endpoints'] as const
}

export function getPostEndpointsEndpointNameInvocationsMutationKey() {
  return ['endpoints', '/endpoints/{EndpointName}/invocations', 'POST'] as const
}

export function getPostEndpointsEndpointNameInvocationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.endpoints>['invocations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.endpoints>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.endpoints>['invocations']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.endpoints>['invocations']['post']>[0]
      options?: Parameters<ReturnType<typeof client.endpoints>['invocations']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEndpointsEndpointNameInvocationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .endpoints(toValue(params))
        .invocations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEndpointsEndpointNameInvocations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.endpoints>['invocations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.endpoints>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.endpoints>['invocations']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.endpoints>['invocations']['post']>[0]
            options?: Parameters<ReturnType<typeof client.endpoints>['invocations']['post']>[1]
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
  const mutationDefaults = getPostEndpointsEndpointNameInvocationsMutationOptions<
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

export function getPostEndpointsEndpointNameAsyncInvocationsXAmznSageMakerInputLocationMutationKey() {
  return [
    'endpoints',
    '/endpoints/{EndpointName}/async-invocations#X-Amzn-SageMaker-InputLocation',
    'POST',
  ] as const
}

export function getPostEndpointsEndpointNameAsyncInvocationsXAmznSageMakerInputLocationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.endpoints
        >['async-invocations#X-Amzn-SageMaker-InputLocation']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.endpoints>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            typeof client.endpoints
          >['async-invocations#X-Amzn-SageMaker-InputLocation']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          typeof client.endpoints
        >['async-invocations#X-Amzn-SageMaker-InputLocation']['post']
      >[0]
      options: Parameters<
        ReturnType<
          typeof client.endpoints
        >['async-invocations#X-Amzn-SageMaker-InputLocation']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostEndpointsEndpointNameAsyncInvocationsXAmznSageMakerInputLocationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .endpoints(toValue(params))
        ['async-invocations#X-Amzn-SageMaker-InputLocation'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEndpointsEndpointNameAsyncInvocationsXAmznSageMakerInputLocation<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.endpoints
        >['async-invocations#X-Amzn-SageMaker-InputLocation']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.endpoints>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.endpoints
                >['async-invocations#X-Amzn-SageMaker-InputLocation']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                typeof client.endpoints
              >['async-invocations#X-Amzn-SageMaker-InputLocation']['post']
            >[0]
            options: Parameters<
              ReturnType<
                typeof client.endpoints
              >['async-invocations#X-Amzn-SageMaker-InputLocation']['post']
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
  const mutationDefaults =
    getPostEndpointsEndpointNameAsyncInvocationsXAmznSageMakerInputLocationMutationOptions<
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
