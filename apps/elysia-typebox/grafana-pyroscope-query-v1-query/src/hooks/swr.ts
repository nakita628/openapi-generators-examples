import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getQueryV1QueryBackendServiceKey() {
  return ['query.v1.QueryBackendService'] as const
}

export function getQueryV1QueryFrontendServiceKey() {
  return ['query.v1.QueryFrontendService'] as const
}

export function getPostQueryV1QueryBackendServiceInvokeKey() {
  return ['query.v1.QueryBackendService', '/query.v1.QueryBackendService/Invoke', 'POST'] as const
}

export function usePostQueryV1QueryBackendServiceInvoke<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['query.v1.QueryBackendService']['Invoke']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['query.v1.QueryBackendService']['Invoke']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['query.v1.QueryBackendService']['Invoke']['post']>[0]
      options: Parameters<(typeof client)['query.v1.QueryBackendService']['Invoke']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostQueryV1QueryBackendServiceInvokeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['query.v1.QueryBackendService']['Invoke']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['query.v1.QueryBackendService']['Invoke']['post']>[0]
        options: Parameters<(typeof client)['query.v1.QueryBackendService']['Invoke']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['query.v1.QueryBackendService']['Invoke']['post']>[0]
            options: Parameters<
              (typeof client)['query.v1.QueryBackendService']['Invoke']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['query.v1.QueryBackendService'].Invoke.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostQueryV1QueryFrontendServiceQueryKey() {
  return ['query.v1.QueryFrontendService', '/query.v1.QueryFrontendService/Query', 'POST'] as const
}

export function usePostQueryV1QueryFrontendServiceQuery<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['query.v1.QueryFrontendService']['Query']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['query.v1.QueryFrontendService']['Query']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['query.v1.QueryFrontendService']['Query']['post']>[0]
      options: Parameters<(typeof client)['query.v1.QueryFrontendService']['Query']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostQueryV1QueryFrontendServiceQueryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['query.v1.QueryFrontendService']['Query']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['query.v1.QueryFrontendService']['Query']['post']>[0]
        options: Parameters<(typeof client)['query.v1.QueryFrontendService']['Query']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['query.v1.QueryFrontendService']['Query']['post']>[0]
            options: Parameters<
              (typeof client)['query.v1.QueryFrontendService']['Query']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['query.v1.QueryFrontendService'].Query.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
