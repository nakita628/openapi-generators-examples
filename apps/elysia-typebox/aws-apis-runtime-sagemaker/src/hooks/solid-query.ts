import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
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
>(params: Parameters<typeof client.endpoints>[0]) {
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
      const { data, error } = await client.endpoints(params).invocations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostEndpointsEndpointNameInvocations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.endpoints>['invocations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.endpoints>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostEndpointsEndpointNameInvocationsMutationOptions<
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
>(params: Parameters<typeof client.endpoints>[0]) {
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
        .endpoints(params)
        ['async-invocations#X-Amzn-SageMaker-InputLocation'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostEndpointsEndpointNameAsyncInvocationsXAmznSageMakerInputLocation<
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
  params: () => Parameters<typeof client.endpoints>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostEndpointsEndpointNameAsyncInvocationsXAmznSageMakerInputLocationMutationOptions<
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
