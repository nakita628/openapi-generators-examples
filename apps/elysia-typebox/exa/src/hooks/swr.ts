import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getAgentKey() {
  return ['agent'] as const
}

export function getAnswerKey() {
  return ['answer'] as const
}

export function getBatchesKey() {
  return ['batches'] as const
}

export function getContentsKey() {
  return ['contents'] as const
}

export function getFindSimilarKey() {
  return ['findSimilar'] as const
}

export function getMonitorsKey() {
  return ['monitors'] as const
}

export function getSearchKey() {
  return ['search'] as const
}

export function getV0Key() {
  return ['v0'] as const
}

export function getPostSearchKey() {
  return ['search', '/search', 'POST'] as const
}

export function usePostSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.search.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.search.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.search.post>[0]
      options?: Parameters<typeof client.search.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.search.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.search.post>[0]
        options?: Parameters<typeof client.search.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.search.post>[0]
            options?: Parameters<typeof client.search.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.search.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostContentsKey() {
  return ['contents', '/contents', 'POST'] as const
}

export function usePostContents<
  TError = Exclude<Awaited<ReturnType<typeof client.contents.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.contents.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.contents.post>[0]
      options?: Parameters<typeof client.contents.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostContentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.contents.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.contents.post>[0]
        options?: Parameters<typeof client.contents.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.contents.post>[0]
            options?: Parameters<typeof client.contents.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.contents.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAnswerKey() {
  return ['answer', '/answer', 'POST'] as const
}

export function usePostAnswer<
  TError = Exclude<Awaited<ReturnType<typeof client.answer.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.answer.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.answer.post>[0]
      options?: Parameters<typeof client.answer.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAnswerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.answer.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.answer.post>[0]
        options?: Parameters<typeof client.answer.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.answer.post>[0]
            options?: Parameters<typeof client.answer.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.answer.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostFindSimilarKey() {
  return ['findSimilar', '/findSimilar', 'POST'] as const
}

export function usePostFindSimilar<
  TError = Exclude<Awaited<ReturnType<typeof client.findSimilar.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.findSimilar.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.findSimilar.post>[0]
      options?: Parameters<typeof client.findSimilar.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostFindSimilarKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.findSimilar.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.findSimilar.post>[0]
        options?: Parameters<typeof client.findSimilar.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.findSimilar.post>[0]
            options?: Parameters<typeof client.findSimilar.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.findSimilar.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMonitorsKey(options?: Parameters<typeof client.monitors.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['monitors', '/monitors', keyArgs] as const
}

export function useGetMonitors<
  TError = Exclude<Awaited<ReturnType<typeof client.monitors.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.monitors.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.monitors.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMonitorsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.monitors.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.monitors.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMonitors<
  TError = Exclude<Awaited<ReturnType<typeof client.monitors.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.monitors.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.monitors.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMonitorsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.monitors.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.monitors.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostMonitorsKey() {
  return ['monitors', '/monitors', 'POST'] as const
}

export function usePostMonitors<
  TError = Exclude<Awaited<ReturnType<typeof client.monitors.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.monitors.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.monitors.post>[0]
      options?: Parameters<typeof client.monitors.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMonitorsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.monitors.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.monitors.post>[0]
        options?: Parameters<typeof client.monitors.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.monitors.post>[0]
            options?: Parameters<typeof client.monitors.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.monitors.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMonitorsBatchKey() {
  return ['monitors', '/monitors/batch', 'POST'] as const
}

export function usePostMonitorsBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.monitors.batch.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.monitors.batch.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.monitors.batch.post>[0]
      options?: Parameters<typeof client.monitors.batch.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMonitorsBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.monitors.batch.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.monitors.batch.post>[0]
        options?: Parameters<typeof client.monitors.batch.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.monitors.batch.post>[0]
            options?: Parameters<typeof client.monitors.batch.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.monitors.batch.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMonitorsIdKey(params: Parameters<typeof client.monitors>[0]) {
  return ['monitors', '/monitors/{id}', params] as const
}

export function useGetMonitorsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.monitors>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.monitors>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.monitors>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.monitors>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetMonitorsIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.monitors>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.monitors(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMonitorsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.monitors>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.monitors>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.monitors>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.monitors>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetMonitorsIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.monitors>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.monitors(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteMonitorsIdKey() {
  return ['monitors', '/monitors/{id}', 'DELETE'] as const
}

export function useDeleteMonitorsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.monitors>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.monitors>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.monitors>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.monitors>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.monitors>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteMonitorsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.monitors>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.monitors>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.monitors>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.monitors>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.monitors>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.monitors(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchMonitorsIdKey() {
  return ['monitors', '/monitors/{id}', 'PATCH'] as const
}

export function usePatchMonitorsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.monitors>['patch']>>['error'], null>,
>(
  params: Parameters<typeof client.monitors>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.monitors>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.monitors>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.monitors>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchMonitorsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.monitors>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.monitors>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.monitors>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.monitors>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.monitors>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.monitors(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMonitorsIdTriggerKey() {
  return ['monitors', '/monitors/{id}/trigger', 'POST'] as const
}

export function usePostMonitorsIdTrigger<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.monitors>['trigger']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.monitors>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.monitors>['trigger']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.monitors>['trigger']['post']>[0]
        options?: Parameters<ReturnType<typeof client.monitors>['trigger']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMonitorsIdTriggerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.monitors>['trigger']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.monitors>['trigger']['post']>[0]
        options?: Parameters<ReturnType<typeof client.monitors>['trigger']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.monitors>['trigger']['post']>[0]
            options?: Parameters<ReturnType<typeof client.monitors>['trigger']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.monitors(params).trigger.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMonitorsIdRunsKey(
  params: Parameters<typeof client.monitors>[0],
  options?: Parameters<ReturnType<typeof client.monitors>['runs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['monitors', '/monitors/{id}/runs', params, keyArgs] as const
}

export function useGetMonitorsIdRuns<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.monitors>['runs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.monitors>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.monitors>['runs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.monitors>['runs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMonitorsIdRunsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.monitors>['runs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.monitors(params).runs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMonitorsIdRuns<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.monitors>['runs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.monitors>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.monitors>['runs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.monitors>['runs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMonitorsIdRunsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.monitors>['runs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.monitors(params).runs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMonitorsIdRunsRunIdKey(
  params: Parameters<typeof client.monitors>[0],
  params2: Parameters<ReturnType<typeof client.monitors>['runs']>[0],
) {
  return ['monitors', '/monitors/{id}/runs/{runId}', params, params2] as const
}

export function useGetMonitorsIdRunsRunId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.monitors>['runs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.monitors>[0],
  params2: Parameters<ReturnType<typeof client.monitors>['runs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.monitors>['runs']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.monitors>['runs']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMonitorsIdRunsRunIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.monitors>['runs']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.monitors(params).runs(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMonitorsIdRunsRunId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.monitors>['runs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.monitors>[0],
  params2: Parameters<ReturnType<typeof client.monitors>['runs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.monitors>['runs']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.monitors>['runs']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMonitorsIdRunsRunIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.monitors>['runs']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.monitors(params).runs(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAgentRunsKey(options?: Parameters<typeof client.agent.runs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['agent', '/agent/runs', keyArgs] as const
}

export function useGetAgentRuns<
  TError = Exclude<Awaited<ReturnType<typeof client.agent.runs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.agent.runs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.agent.runs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAgentRunsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.agent.runs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.agent.runs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAgentRuns<
  TError = Exclude<Awaited<ReturnType<typeof client.agent.runs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.agent.runs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.agent.runs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAgentRunsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.agent.runs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.agent.runs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAgentRunsKey() {
  return ['agent', '/agent/runs', 'POST'] as const
}

export function usePostAgentRuns<
  TError = Exclude<Awaited<ReturnType<typeof client.agent.runs.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.agent.runs.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.agent.runs.post>[0]
      options?: Parameters<typeof client.agent.runs.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAgentRunsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.agent.runs.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.agent.runs.post>[0]
        options?: Parameters<typeof client.agent.runs.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.agent.runs.post>[0]
            options?: Parameters<typeof client.agent.runs.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.agent.runs.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAgentRunsIdKey(params: Parameters<typeof client.agent.runs>[0]) {
  return ['agent', '/agent/runs/{id}', params] as const
}

export function useGetAgentRunsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.agent.runs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.agent.runs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.agent.runs>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.agent.runs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAgentRunsIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.agent.runs>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.agent.runs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAgentRunsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.agent.runs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.agent.runs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.agent.runs>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.agent.runs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAgentRunsIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.agent.runs>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.agent.runs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteAgentRunsIdKey() {
  return ['agent', '/agent/runs/{id}', 'DELETE'] as const
}

export function useDeleteAgentRunsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.agent.runs>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.agent.runs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.agent.runs>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.agent.runs>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.agent.runs>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAgentRunsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.agent.runs>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.agent.runs>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.agent.runs>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.agent.runs>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.agent.runs>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.agent.runs(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAgentRunsIdCancelKey() {
  return ['agent', '/agent/runs/{id}/cancel', 'POST'] as const
}

export function usePostAgentRunsIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.agent.runs>['cancel']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.agent.runs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.agent.runs>['cancel']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.agent.runs>['cancel']['post']>[0]
        options?: Parameters<ReturnType<typeof client.agent.runs>['cancel']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAgentRunsIdCancelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.agent.runs>['cancel']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.agent.runs>['cancel']['post']>[0]
        options?: Parameters<ReturnType<typeof client.agent.runs>['cancel']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.agent.runs>['cancel']['post']>[0]
            options?: Parameters<ReturnType<typeof client.agent.runs>['cancel']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.agent.runs(params).cancel.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAgentRunsIdStopKey() {
  return ['agent', '/agent/runs/{id}/stop', 'POST'] as const
}

export function usePostAgentRunsIdStop<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.agent.runs>['stop']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.agent.runs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.agent.runs>['stop']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.agent.runs>['stop']['post']>[0]
        options?: Parameters<ReturnType<typeof client.agent.runs>['stop']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAgentRunsIdStopKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.agent.runs>['stop']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.agent.runs>['stop']['post']>[0]
        options?: Parameters<ReturnType<typeof client.agent.runs>['stop']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.agent.runs>['stop']['post']>[0]
            options?: Parameters<ReturnType<typeof client.agent.runs>['stop']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.agent.runs(params).stop.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAgentRunsIdEventsKey(
  params: Parameters<typeof client.agent.runs>[0],
  options?: Parameters<ReturnType<typeof client.agent.runs>['events']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['agent', '/agent/runs/{id}/events', params, keyArgs] as const
}

export function useGetAgentRunsIdEvents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.agent.runs>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.agent.runs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.agent.runs>['events']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.agent.runs>['events']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAgentRunsIdEventsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.agent.runs>['events']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.agent.runs(params).events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAgentRunsIdEvents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.agent.runs>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.agent.runs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.agent.runs>['events']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.agent.runs>['events']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAgentRunsIdEventsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.agent.runs>['events']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.agent.runs(params).events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBatchesKey(options: Parameters<typeof client.batches.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['batches', '/batches', keyArgs] as const
}

export function useGetBatches<
  TError = Exclude<Awaited<ReturnType<typeof client.batches.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.batches.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.batches.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBatchesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.batches.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.batches.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBatches<
  TError = Exclude<Awaited<ReturnType<typeof client.batches.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.batches.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.batches.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBatchesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.batches.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.batches.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostBatchesKey() {
  return ['batches', '/batches', 'POST'] as const
}

export function usePostBatches<
  TError = Exclude<Awaited<ReturnType<typeof client.batches.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.batches.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.batches.post>[0]
      options: Parameters<typeof client.batches.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBatchesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.batches.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.batches.post>[0]
        options: Parameters<typeof client.batches.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.batches.post>[0]
            options: Parameters<typeof client.batches.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.batches.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBatchesIdKey(params: Parameters<typeof client.batches>[0]) {
  return ['batches', '/batches/{id}', params] as const
}

export function useGetBatchesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.batches>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.batches>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.batches>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.batches>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetBatchesIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.batches>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.batches(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBatchesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.batches>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.batches>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.batches>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.batches>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetBatchesIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.batches>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.batches(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteBatchesIdKey() {
  return ['batches', '/batches/{id}', 'DELETE'] as const
}

export function useDeleteBatchesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.batches>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.batches>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.batches>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.batches>['delete']>[0]
        options: Parameters<ReturnType<typeof client.batches>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteBatchesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.batches>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.batches>['delete']>[0]
        options: Parameters<ReturnType<typeof client.batches>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.batches>['delete']>[0]
            options: Parameters<ReturnType<typeof client.batches>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.batches(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostBatchesIdCancelKey() {
  return ['batches', '/batches/{id}/cancel', 'POST'] as const
}

export function usePostBatchesIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.batches>['cancel']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.batches>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.batches>['cancel']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.batches>['cancel']['post']>[0]
        options: Parameters<ReturnType<typeof client.batches>['cancel']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBatchesIdCancelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.batches>['cancel']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.batches>['cancel']['post']>[0]
        options: Parameters<ReturnType<typeof client.batches>['cancel']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.batches>['cancel']['post']>[0]
            options: Parameters<ReturnType<typeof client.batches>['cancel']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.batches(params).cancel.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV0TeamsMeKey() {
  return ['v0', '/v0/teams/me'] as const
}

export function useGetV0TeamsMe<
  TError = Exclude<Awaited<ReturnType<typeof client.v0.teams.me.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v0.teams.me.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v0.teams.me.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV0TeamsMeKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v0.teams.me.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v0.teams.me.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV0TeamsMe<
  TError = Exclude<Awaited<ReturnType<typeof client.v0.teams.me.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v0.teams.me.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v0.teams.me.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV0TeamsMeKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v0.teams.me.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v0.teams.me.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV0WebsetsKey(options?: Parameters<typeof client.v0.websets.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v0', '/v0/websets', keyArgs] as const
}

export function useGetV0Websets<
  TError = Exclude<Awaited<ReturnType<typeof client.v0.websets.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v0.websets.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v0.websets.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV0WebsetsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v0.websets.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v0.websets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV0Websets<
  TError = Exclude<Awaited<ReturnType<typeof client.v0.websets.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v0.websets.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v0.websets.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV0WebsetsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v0.websets.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v0.websets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV0WebsetsKey() {
  return ['v0', '/v0/websets', 'POST'] as const
}

export function usePostV0Websets<
  TError = Exclude<Awaited<ReturnType<typeof client.v0.websets.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v0.websets.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v0.websets.post>[0]
      options?: Parameters<typeof client.v0.websets.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV0WebsetsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v0.websets.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v0.websets.post>[0]
        options?: Parameters<typeof client.v0.websets.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v0.websets.post>[0]
            options?: Parameters<typeof client.v0.websets.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v0.websets.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV0WebsetsIdKey(
  params: Parameters<typeof client.v0.websets>[0],
  options?: Parameters<ReturnType<typeof client.v0.websets>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v0', '/v0/websets/{id}', params, keyArgs] as const
}

export function useGetV0WebsetsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v0.websets>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v0.websets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v0.websets>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v0.websets>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV0WebsetsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v0.websets>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v0.websets(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV0WebsetsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v0.websets>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v0.websets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v0.websets>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v0.websets>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV0WebsetsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v0.websets>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v0.websets(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV0WebsetsIdKey() {
  return ['v0', '/v0/websets/{id}', 'POST'] as const
}

export function usePostV0WebsetsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v0.websets>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v0.websets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v0.websets>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v0.websets>['post']>[0]
        options?: Parameters<ReturnType<typeof client.v0.websets>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV0WebsetsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v0.websets>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v0.websets>['post']>[0]
        options?: Parameters<ReturnType<typeof client.v0.websets>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v0.websets>['post']>[0]
            options?: Parameters<ReturnType<typeof client.v0.websets>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v0.websets(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV0WebsetsIdKey() {
  return ['v0', '/v0/websets/{id}', 'DELETE'] as const
}

export function useDeleteV0WebsetsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v0.websets>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v0.websets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v0.websets>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v0.websets>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v0.websets>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV0WebsetsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v0.websets>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v0.websets>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v0.websets>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v0.websets>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v0.websets>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v0.websets(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV0WebsetsIdCancelKey() {
  return ['v0', '/v0/websets/{id}/cancel', 'POST'] as const
}

export function usePostV0WebsetsIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v0.websets>['cancel']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v0.websets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v0.websets>['cancel']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v0.websets>['cancel']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v0.websets>['cancel']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV0WebsetsIdCancelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v0.websets>['cancel']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v0.websets>['cancel']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v0.websets>['cancel']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v0.websets>['cancel']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v0.websets>['cancel']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v0.websets(params).cancel.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV0WebsetsWebsetSearchesKey() {
  return ['v0', '/v0/websets/{webset}/searches', 'POST'] as const
}

export function usePostV0WebsetsWebsetSearches<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v0.websets>['searches']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v0.websets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v0.websets>['searches']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v0.websets>['searches']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v0.websets>['searches']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV0WebsetsWebsetSearchesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v0.websets>['searches']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v0.websets>['searches']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v0.websets>['searches']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v0.websets>['searches']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v0.websets>['searches']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v0.websets(params).searches.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV0WebsetsWebsetSearchesIdKey(
  params: Parameters<typeof client.v0.websets>[0],
  params2: Parameters<ReturnType<typeof client.v0.websets>['searches']>[0],
) {
  return ['v0', '/v0/websets/{webset}/searches/{id}', params, params2] as const
}

export function useGetV0WebsetsWebsetSearchesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v0.websets>['searches']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v0.websets>[0],
  params2: Parameters<ReturnType<typeof client.v0.websets>['searches']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v0.websets>['searches']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v0.websets>['searches']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV0WebsetsWebsetSearchesIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v0.websets>['searches']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v0.websets(params).searches(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV0WebsetsWebsetSearchesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v0.websets>['searches']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v0.websets>[0],
  params2: Parameters<ReturnType<typeof client.v0.websets>['searches']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v0.websets>['searches']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v0.websets>['searches']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV0WebsetsWebsetSearchesIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v0.websets>['searches']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v0.websets(params).searches(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV0WebsetsWebsetSearchesIdCancelKey() {
  return ['v0', '/v0/websets/{webset}/searches/{id}/cancel', 'POST'] as const
}

export function usePostV0WebsetsWebsetSearchesIdCancel<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v0.websets>['searches']>['cancel']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v0.websets>[0],
  params2: Parameters<ReturnType<typeof client.v0.websets>['searches']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v0.websets>['searches']>['cancel']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v0.websets>['searches']>['cancel']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v0.websets>['searches']>['cancel']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV0WebsetsWebsetSearchesIdCancelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v0.websets>['searches']>['cancel']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v0.websets>['searches']>['cancel']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v0.websets>['searches']>['cancel']['post']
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
              ReturnType<ReturnType<typeof client.v0.websets>['searches']>['cancel']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v0.websets>['searches']>['cancel']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v0
          .websets(params)
          .searches(params2)
          .cancel.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV0WebsetsWebsetEnrichmentsKey() {
  return ['v0', '/v0/websets/{webset}/enrichments', 'POST'] as const
}

export function usePostV0WebsetsWebsetEnrichments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v0.websets>['enrichments']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v0.websets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v0.websets>['enrichments']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v0.websets>['enrichments']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v0.websets>['enrichments']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV0WebsetsWebsetEnrichmentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v0.websets>['enrichments']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v0.websets>['enrichments']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v0.websets>['enrichments']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v0.websets>['enrichments']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v0.websets>['enrichments']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v0
          .websets(params)
          .enrichments.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV0WebsetsWebsetEnrichmentsIdKey(
  params: Parameters<typeof client.v0.websets>[0],
  params2: Parameters<ReturnType<typeof client.v0.websets>['enrichments']>[0],
) {
  return ['v0', '/v0/websets/{webset}/enrichments/{id}', params, params2] as const
}

export function useGetV0WebsetsWebsetEnrichmentsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v0.websets>['enrichments']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v0.websets>[0],
  params2: Parameters<ReturnType<typeof client.v0.websets>['enrichments']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v0.websets>['enrichments']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v0.websets>['enrichments']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV0WebsetsWebsetEnrichmentsIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v0.websets>['enrichments']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v0
          .websets(params)
          .enrichments(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV0WebsetsWebsetEnrichmentsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v0.websets>['enrichments']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v0.websets>[0],
  params2: Parameters<ReturnType<typeof client.v0.websets>['enrichments']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v0.websets>['enrichments']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v0.websets>['enrichments']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV0WebsetsWebsetEnrichmentsIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v0.websets>['enrichments']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v0
          .websets(params)
          .enrichments(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV0WebsetsWebsetEnrichmentsIdKey() {
  return ['v0', '/v0/websets/{webset}/enrichments/{id}', 'DELETE'] as const
}

export function useDeleteV0WebsetsWebsetEnrichmentsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v0.websets>['enrichments']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v0.websets>[0],
  params2: Parameters<ReturnType<typeof client.v0.websets>['enrichments']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v0.websets>['enrichments']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v0.websets>['enrichments']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v0.websets>['enrichments']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV0WebsetsWebsetEnrichmentsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v0.websets>['enrichments']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v0.websets>['enrichments']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v0.websets>['enrichments']>['delete']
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
              ReturnType<ReturnType<typeof client.v0.websets>['enrichments']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v0.websets>['enrichments']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v0
          .websets(params)
          .enrichments(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV0WebsetsWebsetEnrichmentsIdKey() {
  return ['v0', '/v0/websets/{webset}/enrichments/{id}', 'PATCH'] as const
}

export function usePatchV0WebsetsWebsetEnrichmentsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v0.websets>['enrichments']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v0.websets>[0],
  params2: Parameters<ReturnType<typeof client.v0.websets>['enrichments']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v0.websets>['enrichments']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v0.websets>['enrichments']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v0.websets>['enrichments']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV0WebsetsWebsetEnrichmentsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v0.websets>['enrichments']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v0.websets>['enrichments']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v0.websets>['enrichments']>['patch']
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
              ReturnType<ReturnType<typeof client.v0.websets>['enrichments']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v0.websets>['enrichments']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v0
          .websets(params)
          .enrichments(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV0WebsetsWebsetEnrichmentsIdCancelKey() {
  return ['v0', '/v0/websets/{webset}/enrichments/{id}/cancel', 'POST'] as const
}

export function usePostV0WebsetsWebsetEnrichmentsIdCancel<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v0.websets>['enrichments']>['cancel']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v0.websets>[0],
  params2: Parameters<ReturnType<typeof client.v0.websets>['enrichments']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v0.websets>['enrichments']>['cancel']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v0.websets>['enrichments']>['cancel']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v0.websets>['enrichments']>['cancel']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV0WebsetsWebsetEnrichmentsIdCancelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v0.websets>['enrichments']>['cancel']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v0.websets>['enrichments']>['cancel']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v0.websets>['enrichments']>['cancel']['post']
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
              ReturnType<ReturnType<typeof client.v0.websets>['enrichments']>['cancel']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v0.websets>['enrichments']>['cancel']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v0
          .websets(params)
          .enrichments(params2)
          .cancel.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV0WebsetsWebsetItemsIdKey(
  params: Parameters<typeof client.v0.websets>[0],
  params2: Parameters<ReturnType<typeof client.v0.websets>['items']>[0],
) {
  return ['v0', '/v0/websets/{webset}/items/{id}', params, params2] as const
}

export function useGetV0WebsetsWebsetItemsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v0.websets>['items']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v0.websets>[0],
  params2: Parameters<ReturnType<typeof client.v0.websets>['items']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v0.websets>['items']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v0.websets>['items']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV0WebsetsWebsetItemsIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v0.websets>['items']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v0.websets(params).items(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV0WebsetsWebsetItemsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v0.websets>['items']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v0.websets>[0],
  params2: Parameters<ReturnType<typeof client.v0.websets>['items']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v0.websets>['items']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v0.websets>['items']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV0WebsetsWebsetItemsIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v0.websets>['items']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v0.websets(params).items(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV0WebsetsWebsetItemsIdKey() {
  return ['v0', '/v0/websets/{webset}/items/{id}', 'DELETE'] as const
}

export function useDeleteV0WebsetsWebsetItemsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v0.websets>['items']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v0.websets>[0],
  params2: Parameters<ReturnType<typeof client.v0.websets>['items']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v0.websets>['items']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.v0.websets>['items']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.v0.websets>['items']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV0WebsetsWebsetItemsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v0.websets>['items']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.v0.websets>['items']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.v0.websets>['items']>['delete']>[1]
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
              ReturnType<ReturnType<typeof client.v0.websets>['items']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v0.websets>['items']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v0
          .websets(params)
          .items(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV0WebsetsWebsetItemsKey(
  params: Parameters<typeof client.v0.websets>[0],
  options?: Parameters<ReturnType<typeof client.v0.websets>['items']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v0', '/v0/websets/{webset}/items', params, keyArgs] as const
}

export function useGetV0WebsetsWebsetItems<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v0.websets>['items']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v0.websets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v0.websets>['items']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v0.websets>['items']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV0WebsetsWebsetItemsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v0.websets>['items']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v0.websets(params).items.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV0WebsetsWebsetItems<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v0.websets>['items']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v0.websets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v0.websets>['items']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v0.websets>['items']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV0WebsetsWebsetItemsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v0.websets>['items']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v0.websets(params).items.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV0WebsetsPreviewKey() {
  return ['v0', '/v0/websets/preview', 'POST'] as const
}

export function usePostV0WebsetsPreview<
  TError = Exclude<Awaited<ReturnType<typeof client.v0.websets.preview.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v0.websets.preview.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v0.websets.preview.post>[0]
      options?: Parameters<typeof client.v0.websets.preview.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV0WebsetsPreviewKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v0.websets.preview.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v0.websets.preview.post>[0]
        options?: Parameters<typeof client.v0.websets.preview.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v0.websets.preview.post>[0]
            options?: Parameters<typeof client.v0.websets.preview.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v0.websets.preview.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV0MonitorsKey(options?: Parameters<typeof client.v0.monitors.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v0', '/v0/monitors', keyArgs] as const
}

export function useGetV0Monitors<
  TError = Exclude<Awaited<ReturnType<typeof client.v0.monitors.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v0.monitors.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v0.monitors.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV0MonitorsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v0.monitors.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v0.monitors.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV0Monitors<
  TError = Exclude<Awaited<ReturnType<typeof client.v0.monitors.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v0.monitors.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v0.monitors.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV0MonitorsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v0.monitors.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v0.monitors.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV0MonitorsKey() {
  return ['v0', '/v0/monitors', 'POST'] as const
}

export function usePostV0Monitors<
  TError = Exclude<Awaited<ReturnType<typeof client.v0.monitors.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v0.monitors.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v0.monitors.post>[0]
      options?: Parameters<typeof client.v0.monitors.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV0MonitorsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v0.monitors.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v0.monitors.post>[0]
        options?: Parameters<typeof client.v0.monitors.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v0.monitors.post>[0]
            options?: Parameters<typeof client.v0.monitors.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v0.monitors.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV0MonitorsIdKey(params: Parameters<typeof client.v0.monitors>[0]) {
  return ['v0', '/v0/monitors/{id}', params] as const
}

export function useGetV0MonitorsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v0.monitors>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v0.monitors>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v0.monitors>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v0.monitors>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV0MonitorsIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v0.monitors>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v0.monitors(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV0MonitorsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v0.monitors>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v0.monitors>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v0.monitors>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v0.monitors>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV0MonitorsIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v0.monitors>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v0.monitors(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV0MonitorsIdKey() {
  return ['v0', '/v0/monitors/{id}', 'DELETE'] as const
}

export function useDeleteV0MonitorsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v0.monitors>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v0.monitors>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v0.monitors>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v0.monitors>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v0.monitors>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV0MonitorsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v0.monitors>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v0.monitors>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v0.monitors>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v0.monitors>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v0.monitors>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v0.monitors(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV0MonitorsIdKey() {
  return ['v0', '/v0/monitors/{id}', 'PATCH'] as const
}

export function usePatchV0MonitorsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v0.monitors>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v0.monitors>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v0.monitors>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v0.monitors>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v0.monitors>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV0MonitorsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v0.monitors>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v0.monitors>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v0.monitors>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v0.monitors>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v0.monitors>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v0.monitors(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV0MonitorsMonitorRunsKey(params: Parameters<typeof client.v0.monitors>[0]) {
  return ['v0', '/v0/monitors/{monitor}/runs', params] as const
}

export function useGetV0MonitorsMonitorRuns<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v0.monitors>['runs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v0.monitors>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v0.monitors>['runs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v0.monitors>['runs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV0MonitorsMonitorRunsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v0.monitors>['runs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v0.monitors(params).runs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV0MonitorsMonitorRuns<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v0.monitors>['runs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v0.monitors>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v0.monitors>['runs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v0.monitors>['runs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV0MonitorsMonitorRunsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v0.monitors>['runs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v0.monitors(params).runs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV0MonitorsMonitorRunsIdKey(
  params: Parameters<typeof client.v0.monitors>[0],
  params2: Parameters<ReturnType<typeof client.v0.monitors>['runs']>[0],
) {
  return ['v0', '/v0/monitors/{monitor}/runs/{id}', params, params2] as const
}

export function useGetV0MonitorsMonitorRunsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v0.monitors>['runs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v0.monitors>[0],
  params2: Parameters<ReturnType<typeof client.v0.monitors>['runs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v0.monitors>['runs']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v0.monitors>['runs']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV0MonitorsMonitorRunsIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v0.monitors>['runs']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v0.monitors(params).runs(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV0MonitorsMonitorRunsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v0.monitors>['runs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v0.monitors>[0],
  params2: Parameters<ReturnType<typeof client.v0.monitors>['runs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v0.monitors>['runs']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v0.monitors>['runs']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV0MonitorsMonitorRunsIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v0.monitors>['runs']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v0.monitors(params).runs(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV0ImportsKey(options?: Parameters<typeof client.v0.imports.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v0', '/v0/imports', keyArgs] as const
}

export function useGetV0Imports<
  TError = Exclude<Awaited<ReturnType<typeof client.v0.imports.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v0.imports.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v0.imports.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV0ImportsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v0.imports.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v0.imports.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV0Imports<
  TError = Exclude<Awaited<ReturnType<typeof client.v0.imports.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v0.imports.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v0.imports.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV0ImportsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v0.imports.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v0.imports.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV0ImportsKey() {
  return ['v0', '/v0/imports', 'POST'] as const
}

export function usePostV0Imports<
  TError = Exclude<Awaited<ReturnType<typeof client.v0.imports.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v0.imports.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v0.imports.post>[0]
      options?: Parameters<typeof client.v0.imports.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV0ImportsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v0.imports.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v0.imports.post>[0]
        options?: Parameters<typeof client.v0.imports.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v0.imports.post>[0]
            options?: Parameters<typeof client.v0.imports.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v0.imports.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV0ImportsIdKey(params: Parameters<typeof client.v0.imports>[0]) {
  return ['v0', '/v0/imports/{id}', params] as const
}

export function useGetV0ImportsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v0.imports>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v0.imports>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v0.imports>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v0.imports>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV0ImportsIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v0.imports>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v0.imports(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV0ImportsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v0.imports>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v0.imports>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v0.imports>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v0.imports>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV0ImportsIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v0.imports>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v0.imports(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV0ImportsIdKey() {
  return ['v0', '/v0/imports/{id}', 'DELETE'] as const
}

export function useDeleteV0ImportsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v0.imports>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v0.imports>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v0.imports>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v0.imports>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v0.imports>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV0ImportsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v0.imports>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v0.imports>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v0.imports>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v0.imports>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v0.imports>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v0.imports(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV0ImportsIdKey() {
  return ['v0', '/v0/imports/{id}', 'PATCH'] as const
}

export function usePatchV0ImportsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v0.imports>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v0.imports>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v0.imports>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v0.imports>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v0.imports>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV0ImportsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v0.imports>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v0.imports>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v0.imports>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v0.imports>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v0.imports>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v0.imports(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV0WebhooksKey(options?: Parameters<typeof client.v0.webhooks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v0', '/v0/webhooks', keyArgs] as const
}

export function useGetV0Webhooks<
  TError = Exclude<Awaited<ReturnType<typeof client.v0.webhooks.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v0.webhooks.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v0.webhooks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV0WebhooksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v0.webhooks.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v0.webhooks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV0Webhooks<
  TError = Exclude<Awaited<ReturnType<typeof client.v0.webhooks.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v0.webhooks.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v0.webhooks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV0WebhooksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v0.webhooks.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v0.webhooks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV0WebhooksKey() {
  return ['v0', '/v0/webhooks', 'POST'] as const
}

export function usePostV0Webhooks<
  TError = Exclude<Awaited<ReturnType<typeof client.v0.webhooks.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v0.webhooks.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v0.webhooks.post>[0]
      options?: Parameters<typeof client.v0.webhooks.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV0WebhooksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v0.webhooks.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v0.webhooks.post>[0]
        options?: Parameters<typeof client.v0.webhooks.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v0.webhooks.post>[0]
            options?: Parameters<typeof client.v0.webhooks.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v0.webhooks.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV0WebhooksIdKey(params: Parameters<typeof client.v0.webhooks>[0]) {
  return ['v0', '/v0/webhooks/{id}', params] as const
}

export function useGetV0WebhooksId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v0.webhooks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v0.webhooks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v0.webhooks>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v0.webhooks>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV0WebhooksIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v0.webhooks>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v0.webhooks(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV0WebhooksId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v0.webhooks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v0.webhooks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v0.webhooks>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v0.webhooks>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV0WebhooksIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v0.webhooks>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v0.webhooks(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV0WebhooksIdKey() {
  return ['v0', '/v0/webhooks/{id}', 'DELETE'] as const
}

export function useDeleteV0WebhooksId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v0.webhooks>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v0.webhooks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v0.webhooks>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v0.webhooks>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v0.webhooks>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV0WebhooksIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v0.webhooks>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v0.webhooks>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v0.webhooks>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v0.webhooks>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v0.webhooks>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v0.webhooks(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV0WebhooksIdKey() {
  return ['v0', '/v0/webhooks/{id}', 'PATCH'] as const
}

export function usePatchV0WebhooksId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v0.webhooks>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v0.webhooks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v0.webhooks>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v0.webhooks>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v0.webhooks>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV0WebhooksIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v0.webhooks>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v0.webhooks>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v0.webhooks>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v0.webhooks>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v0.webhooks>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v0.webhooks(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV0WebhooksIdAttemptsKey(
  params: Parameters<typeof client.v0.webhooks>[0],
  options?: Parameters<ReturnType<typeof client.v0.webhooks>['attempts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v0', '/v0/webhooks/{id}/attempts', params, keyArgs] as const
}

export function useGetV0WebhooksIdAttempts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v0.webhooks>['attempts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v0.webhooks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v0.webhooks>['attempts']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v0.webhooks>['attempts']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV0WebhooksIdAttemptsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v0.webhooks>['attempts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v0.webhooks(params).attempts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV0WebhooksIdAttempts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v0.webhooks>['attempts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v0.webhooks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v0.webhooks>['attempts']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v0.webhooks>['attempts']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV0WebhooksIdAttemptsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v0.webhooks>['attempts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v0.webhooks(params).attempts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV0EventsKey(options?: Parameters<typeof client.v0.events.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v0', '/v0/events', keyArgs] as const
}

export function useGetV0Events<
  TError = Exclude<Awaited<ReturnType<typeof client.v0.events.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v0.events.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v0.events.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV0EventsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v0.events.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v0.events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV0Events<
  TError = Exclude<Awaited<ReturnType<typeof client.v0.events.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v0.events.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v0.events.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV0EventsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v0.events.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v0.events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV0EventsIdKey(params: Parameters<typeof client.v0.events>[0]) {
  return ['v0', '/v0/events/{id}', params] as const
}

export function useGetV0EventsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v0.events>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v0.events>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v0.events>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v0.events>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV0EventsIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v0.events>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v0.events(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV0EventsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v0.events>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v0.events>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v0.events>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v0.events>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV0EventsIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v0.events>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v0.events(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
