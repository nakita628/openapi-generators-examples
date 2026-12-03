import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getPostApiPolicyEngineEvaluateKey() {
  return ['api', '/api/policy-engine/evaluate', 'POST'] as const
}

export function usePostApiPolicyEngineEvaluate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['policy-engine']['evaluate']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['policy-engine']['evaluate']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['policy-engine']['evaluate']['post']>[0]
      options: Parameters<(typeof client.api)['policy-engine']['evaluate']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiPolicyEngineEvaluateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['policy-engine']['evaluate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['policy-engine']['evaluate']['post']>[0]
        options: Parameters<(typeof client.api)['policy-engine']['evaluate']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['policy-engine']['evaluate']['post']>[0]
            options: Parameters<(typeof client.api)['policy-engine']['evaluate']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['policy-engine'].evaluate.post(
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

export function getGetApiPolicyEnginePoliciesKey() {
  return ['api', '/api/policy-engine/policies'] as const
}

export function useGetApiPolicyEnginePolicies<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['policy-engine']['policies']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['policy-engine']['policies']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api)['policy-engine']['policies']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPolicyEnginePoliciesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['policy-engine']['policies']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['policy-engine'].policies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPolicyEnginePolicies<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['policy-engine']['policies']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['policy-engine']['policies']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api)['policy-engine']['policies']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPolicyEnginePoliciesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['policy-engine']['policies']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['policy-engine'].policies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiPolicyEnginePoliciesIdKey(
  params: Parameters<(typeof client.api)['policy-engine']['policies']>[0],
) {
  return ['api', '/api/policy-engine/policies/{id}', params] as const
}

export function useGetApiPolicyEnginePoliciesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['policy-engine']['policies']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['policy-engine']['policies']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['policy-engine']['policies']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.api)['policy-engine']['policies']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPolicyEnginePoliciesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['policy-engine']['policies']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['policy-engine']
          .policies(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPolicyEnginePoliciesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['policy-engine']['policies']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['policy-engine']['policies']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['policy-engine']['policies']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.api)['policy-engine']['policies']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPolicyEnginePoliciesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['policy-engine']['policies']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['policy-engine']
          .policies(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiPolicyEnginePoliciesIdKey() {
  return ['api', '/api/policy-engine/policies/{id}', 'PUT'] as const
}

export function usePutApiPolicyEnginePoliciesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['policy-engine']['policies']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['policy-engine']['policies']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['policy-engine']['policies']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['policy-engine']['policies']>['put']>[0]
        options: Parameters<ReturnType<(typeof client.api)['policy-engine']['policies']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiPolicyEnginePoliciesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['policy-engine']['policies']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['policy-engine']['policies']>['put']>[0]
        options: Parameters<ReturnType<(typeof client.api)['policy-engine']['policies']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api)['policy-engine']['policies']>['put']>[0]
            options: Parameters<
              ReturnType<(typeof client.api)['policy-engine']['policies']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api['policy-engine']
          .policies(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiPolicyEnginePoliciesIdKey() {
  return ['api', '/api/policy-engine/policies/{id}', 'POST'] as const
}

export function usePostApiPolicyEnginePoliciesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['policy-engine']['policies']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['policy-engine']['policies']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['policy-engine']['policies']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['policy-engine']['policies']>['post']>[0]
        options: Parameters<ReturnType<(typeof client.api)['policy-engine']['policies']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiPolicyEnginePoliciesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['policy-engine']['policies']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api)['policy-engine']['policies']>['post']>[0]
        options: Parameters<ReturnType<(typeof client.api)['policy-engine']['policies']>['post']>[1]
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
              ReturnType<(typeof client.api)['policy-engine']['policies']>['post']
            >[0]
            options: Parameters<
              ReturnType<(typeof client.api)['policy-engine']['policies']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api['policy-engine']
          .policies(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiPolicyEnginePoliciesIdKey() {
  return ['api', '/api/policy-engine/policies/{id}', 'DELETE'] as const
}

export function useDeleteApiPolicyEnginePoliciesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['policy-engine']['policies']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['policy-engine']['policies']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['policy-engine']['policies']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['policy-engine']['policies']>['delete']>[0]
        options: Parameters<
          ReturnType<(typeof client.api)['policy-engine']['policies']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiPolicyEnginePoliciesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api)['policy-engine']['policies']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api)['policy-engine']['policies']>['delete']>[0]
        options: Parameters<
          ReturnType<(typeof client.api)['policy-engine']['policies']>['delete']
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
              ReturnType<(typeof client.api)['policy-engine']['policies']>['delete']
            >[0]
            options: Parameters<
              ReturnType<(typeof client.api)['policy-engine']['policies']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api['policy-engine']
          .policies(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
