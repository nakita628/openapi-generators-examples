import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getHumanLoopsKey() {
  return ['human-loops'] as const
}

export function getHumanLoopsFlowDefinitionArnKey() {
  return ['human-loops#FlowDefinitionArn'] as const
}

export function getGetHumanLoopsHumanLoopNameKey(
  params: Parameters<(typeof client)['human-loops']>[0],
) {
  return ['human-loops', '/human-loops/{HumanLoopName}', params] as const
}

export function useGetHumanLoopsHumanLoopName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['human-loops']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['human-loops']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['human-loops']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['human-loops']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetHumanLoopsHumanLoopNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['human-loops']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['human-loops'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetHumanLoopsHumanLoopName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['human-loops']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['human-loops']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['human-loops']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['human-loops']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetHumanLoopsHumanLoopNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['human-loops']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['human-loops'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteHumanLoopsHumanLoopNameKey() {
  return ['human-loops', '/human-loops/{HumanLoopName}', 'DELETE'] as const
}

export function useDeleteHumanLoopsHumanLoopName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['human-loops']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['human-loops']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['human-loops']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['human-loops']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['human-loops']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteHumanLoopsHumanLoopNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['human-loops']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['human-loops']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['human-loops']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['human-loops']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['human-loops']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['human-loops'](params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetHumanLoopsFlowDefinitionArnKey(
  options: Parameters<(typeof client)['human-loops#FlowDefinitionArn']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['human-loops#FlowDefinitionArn', '/human-loops#FlowDefinitionArn', keyArgs] as const
}

export function useGetHumanLoopsFlowDefinitionArn<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['human-loops#FlowDefinitionArn']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['human-loops#FlowDefinitionArn']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['human-loops#FlowDefinitionArn']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetHumanLoopsFlowDefinitionArnKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['human-loops#FlowDefinitionArn']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['human-loops#FlowDefinitionArn'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetHumanLoopsFlowDefinitionArn<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['human-loops#FlowDefinitionArn']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['human-loops#FlowDefinitionArn']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['human-loops#FlowDefinitionArn']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetHumanLoopsFlowDefinitionArnKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['human-loops#FlowDefinitionArn']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['human-loops#FlowDefinitionArn'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostHumanLoopsKey() {
  return ['human-loops', '/human-loops', 'POST'] as const
}

export function usePostHumanLoops<
  TError = Exclude<Awaited<ReturnType<(typeof client)['human-loops']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['human-loops']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['human-loops']['post']>[0]
      options?: Parameters<(typeof client)['human-loops']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostHumanLoopsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<(typeof client)['human-loops']['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['human-loops']['post']>[0]
        options?: Parameters<(typeof client)['human-loops']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['human-loops']['post']>[0]
            options?: Parameters<(typeof client)['human-loops']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['human-loops'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostHumanLoopsStopKey() {
  return ['human-loops', '/human-loops/stop', 'POST'] as const
}

export function usePostHumanLoopsStop<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['human-loops']['stop']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['human-loops']['stop']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['human-loops']['stop']['post']>[0]
      options?: Parameters<(typeof client)['human-loops']['stop']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostHumanLoopsStopKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['human-loops']['stop']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['human-loops']['stop']['post']>[0]
        options?: Parameters<(typeof client)['human-loops']['stop']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['human-loops']['stop']['post']>[0]
            options?: Parameters<(typeof client)['human-loops']['stop']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['human-loops'].stop.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
