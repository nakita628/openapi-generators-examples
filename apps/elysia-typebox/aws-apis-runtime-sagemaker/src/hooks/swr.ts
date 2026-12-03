import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getEndpointsKey() {
  return ['endpoints'] as const
}

export function getPostEndpointsEndpointNameInvocationsKey() {
  return ['endpoints', '/endpoints/{EndpointName}/invocations', 'POST'] as const
}

export function usePostEndpointsEndpointNameInvocations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.endpoints>['invocations']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.endpoints>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.endpoints>['invocations']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.endpoints>['invocations']['post']>[0]
        options?: Parameters<ReturnType<typeof client.endpoints>['invocations']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEndpointsEndpointNameInvocationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.endpoints>['invocations']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.endpoints>['invocations']['post']>[0]
        options?: Parameters<ReturnType<typeof client.endpoints>['invocations']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.endpoints>['invocations']['post']>[0]
            options?: Parameters<ReturnType<typeof client.endpoints>['invocations']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .endpoints(params)
          .invocations.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostEndpointsEndpointNameAsyncInvocationsXAmznSageMakerInputLocationKey() {
  return [
    'endpoints',
    '/endpoints/{EndpointName}/async-invocations#X-Amzn-SageMaker-InputLocation',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.endpoints>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostEndpointsEndpointNameAsyncInvocationsXAmznSageMakerInputLocationKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client
          .endpoints(params)
          ['async-invocations#X-Amzn-SageMaker-InputLocation'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
