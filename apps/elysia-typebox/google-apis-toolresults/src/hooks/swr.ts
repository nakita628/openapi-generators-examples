import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getToolresultsKey() {
  return ['toolresults'] as const
}

export function getGetToolresultsV1beta3ProjectsProjectIdHistoriesKey(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  options?: Parameters<
    ReturnType<typeof client.toolresults.v1beta3.projects>['histories']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'toolresults',
    '/toolresults/v1beta3/projects/{projectId}/histories',
    params,
    keyArgs,
  ] as const
}

export function useGetToolresultsV1beta3ProjectsProjectIdHistories<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.toolresults.v1beta3.projects>['histories']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetToolresultsV1beta3ProjectsProjectIdHistoriesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.toolresults.v1beta3
          .projects(params)
          .histories.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetToolresultsV1beta3ProjectsProjectIdHistories<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.toolresults.v1beta3.projects>['histories']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetToolresultsV1beta3ProjectsProjectIdHistoriesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.toolresults.v1beta3
          .projects(params)
          .histories.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostToolresultsV1beta3ProjectsProjectIdHistoriesKey() {
  return ['toolresults', '/toolresults/v1beta3/projects/{projectId}/histories', 'POST'] as const
}

export function usePostToolresultsV1beta3ProjectsProjectIdHistories<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.toolresults.v1beta3.projects>['histories']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.toolresults.v1beta3.projects>['histories']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostToolresultsV1beta3ProjectsProjectIdHistoriesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.toolresults.v1beta3.projects>['histories']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.toolresults.v1beta3.projects>['histories']['post']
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
              ReturnType<typeof client.toolresults.v1beta3.projects>['histories']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.toolresults.v1beta3.projects>['histories']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.toolresults.v1beta3
          .projects(params)
          .histories.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdKey(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
) {
  return [
    'toolresults',
    '/toolresults/v1beta3/projects/{projectId}/histories/{historyId}',
    params,
    params2,
  ] as const
}

export function useGetToolresultsV1beta3ProjectsProjectIdHistoriesHistoryId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.toolresults.v1beta3
          .projects(params)
          .histories(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetToolresultsV1beta3ProjectsProjectIdHistoriesHistoryId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.toolresults.v1beta3
          .projects(params)
          .histories(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsKey(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
    >['executions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'toolresults',
    '/toolresults/v1beta3/projects/{projectId}/histories/{historyId}/executions',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
        >['executions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
            >['executions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
      >['executions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
            >['executions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.toolresults.v1beta3
          .projects(params)
          .histories(params2)
          .executions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
        >['executions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
            >['executions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
      >['executions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
            >['executions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.toolresults.v1beta3
          .projects(params)
          .histories(params2)
          .executions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsKey() {
  return [
    'toolresults',
    '/toolresults/v1beta3/projects/{projectId}/histories/{historyId}/executions',
    'POST',
  ] as const
}

export function usePostToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
        >['executions']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
            >['executions']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
          >['executions']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
          >['executions']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
            >['executions']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
          >['executions']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
          >['executions']['post']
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
              ReturnType<
                ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
              >['executions']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
              >['executions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.toolresults.v1beta3
          .projects(params)
          .histories(params2)
          .executions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdKey(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
  >[0],
) {
  return [
    'toolresults',
    '/toolresults/v1beta3/projects/{projectId}/histories/{historyId}/executions/{executionId}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
          >['executions']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
              >['executions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
        >['executions']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
              >['executions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.toolresults.v1beta3
          .projects(params)
          .histories(params2)
          .executions(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
          >['executions']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
              >['executions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
        >['executions']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
              >['executions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.toolresults.v1beta3
          .projects(params)
          .histories(params2)
          .executions(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdKey() {
  return [
    'toolresults',
    '/toolresults/v1beta3/projects/{projectId}/histories/{historyId}/executions/{executionId}',
    'PATCH',
  ] as const
}

export function usePatchToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
          >['executions']
        >['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
              >['executions']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
            >['executions']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
            >['executions']
          >['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPatchToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
              >['executions']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
            >['executions']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
            >['executions']
          >['patch']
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
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                >['executions']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                >['executions']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.toolresults.v1beta3
          .projects(params)
          .histories(params2)
          .executions(params3)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdClustersKey(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
  >[0],
) {
  return [
    'toolresults',
    '/toolresults/v1beta3/projects/{projectId}/histories/{historyId}/executions/{executionId}/clusters',
    params,
    params2,
    params3,
  ] as const
}

export function useGetToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdClusters<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
          >['executions']
        >['clusters']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
              >['executions']
            >['clusters']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
        >['executions']
      >['clusters']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdClustersKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
              >['executions']
            >['clusters']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.toolresults.v1beta3
          .projects(params)
          .histories(params2)
          .executions(params3)
          .clusters.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdClusters<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
          >['executions']
        >['clusters']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
              >['executions']
            >['clusters']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
        >['executions']
      >['clusters']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdClustersKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
              >['executions']
            >['clusters']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.toolresults.v1beta3
          .projects(params)
          .histories(params2)
          .executions(params3)
          .clusters.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdClustersClusterIdKey(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >['clusters']
  >[0],
) {
  return [
    'toolresults',
    '/toolresults/v1beta3/projects/{projectId}/histories/{historyId}/executions/{executionId}/clusters/{clusterId}',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function useGetToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdClustersClusterId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
            >['executions']
          >['clusters']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >['clusters']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                >['executions']
              >['clusters']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
          >['executions']
        >['clusters']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdClustersClusterIdKey(
            params,
            params2,
            params3,
            params4,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                >['executions']
              >['clusters']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.toolresults.v1beta3
          .projects(params)
          .histories(params2)
          .executions(params3)
          .clusters(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdClustersClusterId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
            >['executions']
          >['clusters']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >['clusters']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                >['executions']
              >['clusters']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
          >['executions']
        >['clusters']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdClustersClusterIdKey(
            params,
            params2,
            params3,
            params4,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                >['executions']
              >['clusters']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.toolresults.v1beta3
          .projects(params)
          .histories(params2)
          .executions(params3)
          .clusters(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdEnvironmentsKey(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >['environments']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'toolresults',
    '/toolresults/v1beta3/projects/{projectId}/histories/{historyId}/executions/{executionId}/environments',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function useGetToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdEnvironments<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
          >['executions']
        >['environments']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
              >['executions']
            >['environments']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
        >['executions']
      >['environments']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdEnvironmentsKey(
            params,
            params2,
            params3,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
              >['executions']
            >['environments']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.toolresults.v1beta3
          .projects(params)
          .histories(params2)
          .executions(params3)
          .environments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdEnvironments<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
          >['executions']
        >['environments']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
              >['executions']
            >['environments']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
        >['executions']
      >['environments']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdEnvironmentsKey(
            params,
            params2,
            params3,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
              >['executions']
            >['environments']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.toolresults.v1beta3
          .projects(params)
          .histories(params2)
          .executions(params3)
          .environments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdEnvironmentsEnvironmentIdKey(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >['environments']
  >[0],
) {
  return [
    'toolresults',
    '/toolresults/v1beta3/projects/{projectId}/histories/{historyId}/executions/{executionId}/environments/{environmentId}',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function useGetToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdEnvironmentsEnvironmentId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
            >['executions']
          >['environments']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >['environments']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                >['executions']
              >['environments']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
          >['executions']
        >['environments']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdEnvironmentsEnvironmentIdKey(
            params,
            params2,
            params3,
            params4,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                >['executions']
              >['environments']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.toolresults.v1beta3
          .projects(params)
          .histories(params2)
          .executions(params3)
          .environments(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdEnvironmentsEnvironmentId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
            >['executions']
          >['environments']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >['environments']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                >['executions']
              >['environments']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
          >['executions']
        >['environments']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdEnvironmentsEnvironmentIdKey(
            params,
            params2,
            params3,
            params4,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                >['executions']
              >['environments']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.toolresults.v1beta3
          .projects(params)
          .histories(params2)
          .executions(params3)
          .environments(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsKey(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >['steps']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'toolresults',
    '/toolresults/v1beta3/projects/{projectId}/histories/{historyId}/executions/{executionId}/steps',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function useGetToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdSteps<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
          >['executions']
        >['steps']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
              >['executions']
            >['steps']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
        >['executions']
      >['steps']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsKey(
            params,
            params2,
            params3,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
              >['executions']
            >['steps']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.toolresults.v1beta3
          .projects(params)
          .histories(params2)
          .executions(params3)
          .steps.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdSteps<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
          >['executions']
        >['steps']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
              >['executions']
            >['steps']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
        >['executions']
      >['steps']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsKey(
            params,
            params2,
            params3,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
              >['executions']
            >['steps']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.toolresults.v1beta3
          .projects(params)
          .histories(params2)
          .executions(params3)
          .steps.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsKey() {
  return [
    'toolresults',
    '/toolresults/v1beta3/projects/{projectId}/histories/{historyId}/executions/{executionId}/steps',
    'POST',
  ] as const
}

export function usePostToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdSteps<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
          >['executions']
        >['steps']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
              >['executions']
            >['steps']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
            >['executions']
          >['steps']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
            >['executions']
          >['steps']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
              >['executions']
            >['steps']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
            >['executions']
          >['steps']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
            >['executions']
          >['steps']['post']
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
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                >['executions']
              >['steps']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                >['executions']
              >['steps']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.toolresults.v1beta3
          .projects(params)
          .histories(params2)
          .executions(params3)
          .steps.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdKey(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >['steps']
  >[0],
) {
  return [
    'toolresults',
    '/toolresults/v1beta3/projects/{projectId}/histories/{historyId}/executions/{executionId}/steps/{stepId}',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function useGetToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
            >['executions']
          >['steps']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >['steps']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                >['executions']
              >['steps']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
          >['executions']
        >['steps']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdKey(
            params,
            params2,
            params3,
            params4,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                >['executions']
              >['steps']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.toolresults.v1beta3
          .projects(params)
          .histories(params2)
          .executions(params3)
          .steps(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
            >['executions']
          >['steps']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >['steps']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                >['executions']
              >['steps']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
          >['executions']
        >['steps']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdKey(
            params,
            params2,
            params3,
            params4,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                >['executions']
              >['steps']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.toolresults.v1beta3
          .projects(params)
          .histories(params2)
          .executions(params3)
          .steps(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdKey() {
  return [
    'toolresults',
    '/toolresults/v1beta3/projects/{projectId}/histories/{historyId}/executions/{executionId}/steps/{stepId}',
    'PATCH',
  ] as const
}

export function usePatchToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
            >['executions']
          >['steps']
        >['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >['steps']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                >['executions']
              >['steps']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
              >['executions']
            >['steps']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
              >['executions']
            >['steps']
          >['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPatchToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                >['executions']
              >['steps']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
              >['executions']
            >['steps']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
              >['executions']
            >['steps']
          >['patch']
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
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                  >['executions']
                >['steps']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                  >['executions']
                >['steps']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.toolresults.v1beta3
          .projects(params)
          .histories(params2)
          .executions(params3)
          .steps(params4)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfMetricsSummaryKey(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >['steps']
  >[0],
) {
  return [
    'toolresults',
    '/toolresults/v1beta3/projects/{projectId}/histories/{historyId}/executions/{executionId}/steps/{stepId}/perfMetricsSummary',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function useGetToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfMetricsSummary<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
            >['executions']
          >['steps']
        >['perfMetricsSummary']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >['steps']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                >['executions']
              >['steps']
            >['perfMetricsSummary']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
          >['executions']
        >['steps']
      >['perfMetricsSummary']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfMetricsSummaryKey(
            params,
            params2,
            params3,
            params4,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                >['executions']
              >['steps']
            >['perfMetricsSummary']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.toolresults.v1beta3
          .projects(params)
          .histories(params2)
          .executions(params3)
          .steps(params4)
          .perfMetricsSummary.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfMetricsSummary<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
            >['executions']
          >['steps']
        >['perfMetricsSummary']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >['steps']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                >['executions']
              >['steps']
            >['perfMetricsSummary']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
          >['executions']
        >['steps']
      >['perfMetricsSummary']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfMetricsSummaryKey(
            params,
            params2,
            params3,
            params4,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                >['executions']
              >['steps']
            >['perfMetricsSummary']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.toolresults.v1beta3
          .projects(params)
          .histories(params2)
          .executions(params3)
          .steps(params4)
          .perfMetricsSummary.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfMetricsSummaryKey() {
  return [
    'toolresults',
    '/toolresults/v1beta3/projects/{projectId}/histories/{historyId}/executions/{executionId}/steps/{stepId}/perfMetricsSummary',
    'POST',
  ] as const
}

export function usePostToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfMetricsSummary<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
            >['executions']
          >['steps']
        >['perfMetricsSummary']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >['steps']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                >['executions']
              >['steps']
            >['perfMetricsSummary']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
              >['executions']
            >['steps']
          >['perfMetricsSummary']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
              >['executions']
            >['steps']
          >['perfMetricsSummary']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfMetricsSummaryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                >['executions']
              >['steps']
            >['perfMetricsSummary']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
              >['executions']
            >['steps']
          >['perfMetricsSummary']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
              >['executions']
            >['steps']
          >['perfMetricsSummary']['post']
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
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                  >['executions']
                >['steps']
              >['perfMetricsSummary']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                  >['executions']
                >['steps']
              >['perfMetricsSummary']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.toolresults.v1beta3
          .projects(params)
          .histories(params2)
          .executions(params3)
          .steps(params4)
          .perfMetricsSummary.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfSampleSeriesKey(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >['steps']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
        >['executions']
      >['steps']
    >['perfSampleSeries']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'toolresults',
    '/toolresults/v1beta3/projects/{projectId}/histories/{historyId}/executions/{executionId}/steps/{stepId}/perfSampleSeries',
    params,
    params2,
    params3,
    params4,
    keyArgs,
  ] as const
}

export function useGetToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfSampleSeries<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
            >['executions']
          >['steps']
        >['perfSampleSeries']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >['steps']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                >['executions']
              >['steps']
            >['perfSampleSeries']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
          >['executions']
        >['steps']
      >['perfSampleSeries']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfSampleSeriesKey(
            params,
            params2,
            params3,
            params4,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                >['executions']
              >['steps']
            >['perfSampleSeries']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.toolresults.v1beta3
          .projects(params)
          .histories(params2)
          .executions(params3)
          .steps(params4)
          .perfSampleSeries.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfSampleSeries<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
            >['executions']
          >['steps']
        >['perfSampleSeries']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >['steps']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                >['executions']
              >['steps']
            >['perfSampleSeries']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
          >['executions']
        >['steps']
      >['perfSampleSeries']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfSampleSeriesKey(
            params,
            params2,
            params3,
            params4,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                >['executions']
              >['steps']
            >['perfSampleSeries']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.toolresults.v1beta3
          .projects(params)
          .histories(params2)
          .executions(params3)
          .steps(params4)
          .perfSampleSeries.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfSampleSeriesKey() {
  return [
    'toolresults',
    '/toolresults/v1beta3/projects/{projectId}/histories/{historyId}/executions/{executionId}/steps/{stepId}/perfSampleSeries',
    'POST',
  ] as const
}

export function usePostToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfSampleSeries<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
            >['executions']
          >['steps']
        >['perfSampleSeries']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >['steps']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                >['executions']
              >['steps']
            >['perfSampleSeries']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
              >['executions']
            >['steps']
          >['perfSampleSeries']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
              >['executions']
            >['steps']
          >['perfSampleSeries']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfSampleSeriesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                >['executions']
              >['steps']
            >['perfSampleSeries']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
              >['executions']
            >['steps']
          >['perfSampleSeries']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
              >['executions']
            >['steps']
          >['perfSampleSeries']['post']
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
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                  >['executions']
                >['steps']
              >['perfSampleSeries']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                  >['executions']
                >['steps']
              >['perfSampleSeries']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.toolresults.v1beta3
          .projects(params)
          .histories(params2)
          .executions(params3)
          .steps(params4)
          .perfSampleSeries.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfSampleSeriesSampleSeriesIdKey(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >['steps']
  >[0],
  params5: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
        >['executions']
      >['steps']
    >['perfSampleSeries']
  >[0],
) {
  return [
    'toolresults',
    '/toolresults/v1beta3/projects/{projectId}/histories/{historyId}/executions/{executionId}/steps/{stepId}/perfSampleSeries/{sampleSeriesId}',
    params,
    params2,
    params3,
    params4,
    params5,
  ] as const
}

export function useGetToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfSampleSeriesSampleSeriesId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
              >['executions']
            >['steps']
          >['perfSampleSeries']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >['steps']
  >[0],
  params5: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
        >['executions']
      >['steps']
    >['perfSampleSeries']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                  >['executions']
                >['steps']
              >['perfSampleSeries']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
            >['executions']
          >['steps']
        >['perfSampleSeries']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfSampleSeriesSampleSeriesIdKey(
            params,
            params2,
            params3,
            params4,
            params5,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                  >['executions']
                >['steps']
              >['perfSampleSeries']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.toolresults.v1beta3
          .projects(params)
          .histories(params2)
          .executions(params3)
          .steps(params4)
          .perfSampleSeries(params5)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfSampleSeriesSampleSeriesId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
              >['executions']
            >['steps']
          >['perfSampleSeries']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >['steps']
  >[0],
  params5: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
        >['executions']
      >['steps']
    >['perfSampleSeries']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                  >['executions']
                >['steps']
              >['perfSampleSeries']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
            >['executions']
          >['steps']
        >['perfSampleSeries']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfSampleSeriesSampleSeriesIdKey(
            params,
            params2,
            params3,
            params4,
            params5,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                  >['executions']
                >['steps']
              >['perfSampleSeries']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.toolresults.v1beta3
          .projects(params)
          .histories(params2)
          .executions(params3)
          .steps(params4)
          .perfSampleSeries(params5)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfSampleSeriesSampleSeriesIdSamplesKey(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >['steps']
  >[0],
  params5: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
        >['executions']
      >['steps']
    >['perfSampleSeries']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
          >['executions']
        >['steps']
      >['perfSampleSeries']
    >['samples']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'toolresults',
    '/toolresults/v1beta3/projects/{projectId}/histories/{historyId}/executions/{executionId}/steps/{stepId}/perfSampleSeries/{sampleSeriesId}/samples',
    params,
    params2,
    params3,
    params4,
    params5,
    keyArgs,
  ] as const
}

export function useGetToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfSampleSeriesSampleSeriesIdSamples<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
              >['executions']
            >['steps']
          >['perfSampleSeries']
        >['samples']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >['steps']
  >[0],
  params5: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
        >['executions']
      >['steps']
    >['perfSampleSeries']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                  >['executions']
                >['steps']
              >['perfSampleSeries']
            >['samples']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
            >['executions']
          >['steps']
        >['perfSampleSeries']
      >['samples']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfSampleSeriesSampleSeriesIdSamplesKey(
            params,
            params2,
            params3,
            params4,
            params5,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                  >['executions']
                >['steps']
              >['perfSampleSeries']
            >['samples']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.toolresults.v1beta3
          .projects(params)
          .histories(params2)
          .executions(params3)
          .steps(params4)
          .perfSampleSeries(params5)
          .samples.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfSampleSeriesSampleSeriesIdSamples<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
              >['executions']
            >['steps']
          >['perfSampleSeries']
        >['samples']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >['steps']
  >[0],
  params5: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
        >['executions']
      >['steps']
    >['perfSampleSeries']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                  >['executions']
                >['steps']
              >['perfSampleSeries']
            >['samples']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
            >['executions']
          >['steps']
        >['perfSampleSeries']
      >['samples']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfSampleSeriesSampleSeriesIdSamplesKey(
            params,
            params2,
            params3,
            params4,
            params5,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                  >['executions']
                >['steps']
              >['perfSampleSeries']
            >['samples']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.toolresults.v1beta3
          .projects(params)
          .histories(params2)
          .executions(params3)
          .steps(params4)
          .perfSampleSeries(params5)
          .samples.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfSampleSeriesSampleSeriesIdSamplesBatchCreateKey() {
  return [
    'toolresults',
    '/toolresults/v1beta3/projects/{projectId}/histories/{historyId}/executions/{executionId}/steps/{stepId}/perfSampleSeries/{sampleSeriesId}/samples:batchCreate',
    'POST',
  ] as const
}

export function usePostToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfSampleSeriesSampleSeriesIdSamplesBatchCreate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
              >['executions']
            >['steps']
          >['perfSampleSeries']
        >['samples:batchCreate']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >['steps']
  >[0],
  params5: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
        >['executions']
      >['steps']
    >['perfSampleSeries']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                  >['executions']
                >['steps']
              >['perfSampleSeries']
            >['samples:batchCreate']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                >['executions']
              >['steps']
            >['perfSampleSeries']
          >['samples:batchCreate']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                >['executions']
              >['steps']
            >['perfSampleSeries']
          >['samples:batchCreate']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdPerfSampleSeriesSampleSeriesIdSamplesBatchCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                  >['executions']
                >['steps']
              >['perfSampleSeries']
            >['samples:batchCreate']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                >['executions']
              >['steps']
            >['perfSampleSeries']
          >['samples:batchCreate']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                >['executions']
              >['steps']
            >['perfSampleSeries']
          >['samples:batchCreate']['post']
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
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<
                      ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                    >['executions']
                  >['steps']
                >['perfSampleSeries']
              >['samples:batchCreate']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<
                      ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                    >['executions']
                  >['steps']
                >['perfSampleSeries']
              >['samples:batchCreate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.toolresults.v1beta3
          .projects(params)
          .histories(params2)
          .executions(params3)
          .steps(params4)
          .perfSampleSeries(params5)
          ['samples:batchCreate'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdTestCasesKey(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >['steps']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
        >['executions']
      >['steps']
    >['testCases']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'toolresults',
    '/toolresults/v1beta3/projects/{projectId}/histories/{historyId}/executions/{executionId}/steps/{stepId}/testCases',
    params,
    params2,
    params3,
    params4,
    keyArgs,
  ] as const
}

export function useGetToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdTestCases<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
            >['executions']
          >['steps']
        >['testCases']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >['steps']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                >['executions']
              >['steps']
            >['testCases']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
          >['executions']
        >['steps']
      >['testCases']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdTestCasesKey(
            params,
            params2,
            params3,
            params4,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                >['executions']
              >['steps']
            >['testCases']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.toolresults.v1beta3
          .projects(params)
          .histories(params2)
          .executions(params3)
          .steps(params4)
          .testCases.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdTestCases<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
            >['executions']
          >['steps']
        >['testCases']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >['steps']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                >['executions']
              >['steps']
            >['testCases']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
          >['executions']
        >['steps']
      >['testCases']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdTestCasesKey(
            params,
            params2,
            params3,
            params4,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                >['executions']
              >['steps']
            >['testCases']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.toolresults.v1beta3
          .projects(params)
          .histories(params2)
          .executions(params3)
          .steps(params4)
          .testCases.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdTestCasesTestCaseIdKey(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >['steps']
  >[0],
  params5: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
        >['executions']
      >['steps']
    >['testCases']
  >[0],
) {
  return [
    'toolresults',
    '/toolresults/v1beta3/projects/{projectId}/histories/{historyId}/executions/{executionId}/steps/{stepId}/testCases/{testCaseId}',
    params,
    params2,
    params3,
    params4,
    params5,
  ] as const
}

export function useGetToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdTestCasesTestCaseId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
              >['executions']
            >['steps']
          >['testCases']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >['steps']
  >[0],
  params5: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
        >['executions']
      >['steps']
    >['testCases']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                  >['executions']
                >['steps']
              >['testCases']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
            >['executions']
          >['steps']
        >['testCases']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdTestCasesTestCaseIdKey(
            params,
            params2,
            params3,
            params4,
            params5,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                  >['executions']
                >['steps']
              >['testCases']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.toolresults.v1beta3
          .projects(params)
          .histories(params2)
          .executions(params3)
          .steps(params4)
          .testCases(params5)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdTestCasesTestCaseId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
              >['executions']
            >['steps']
          >['testCases']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >['steps']
  >[0],
  params5: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
        >['executions']
      >['steps']
    >['testCases']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                  >['executions']
                >['steps']
              >['testCases']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
            >['executions']
          >['steps']
        >['testCases']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdTestCasesTestCaseIdKey(
            params,
            params2,
            params3,
            params4,
            params5,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                  >['executions']
                >['steps']
              >['testCases']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.toolresults.v1beta3
          .projects(params)
          .histories(params2)
          .executions(params3)
          .steps(params4)
          .testCases(params5)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdThumbnailsKey(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >['steps']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
        >['executions']
      >['steps']
    >['thumbnails']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'toolresults',
    '/toolresults/v1beta3/projects/{projectId}/histories/{historyId}/executions/{executionId}/steps/{stepId}/thumbnails',
    params,
    params2,
    params3,
    params4,
    keyArgs,
  ] as const
}

export function useGetToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdThumbnails<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
            >['executions']
          >['steps']
        >['thumbnails']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >['steps']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                >['executions']
              >['steps']
            >['thumbnails']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
          >['executions']
        >['steps']
      >['thumbnails']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdThumbnailsKey(
            params,
            params2,
            params3,
            params4,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                >['executions']
              >['steps']
            >['thumbnails']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.toolresults.v1beta3
          .projects(params)
          .histories(params2)
          .executions(params3)
          .steps(params4)
          .thumbnails.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdThumbnails<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
            >['executions']
          >['steps']
        >['thumbnails']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  params2: Parameters<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['histories']>['executions']
    >['steps']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                >['executions']
              >['steps']
            >['thumbnails']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
          >['executions']
        >['steps']
      >['thumbnails']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetToolresultsV1beta3ProjectsProjectIdHistoriesHistoryIdExecutionsExecutionIdStepsStepIdThumbnailsKey(
            params,
            params2,
            params3,
            params4,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.toolresults.v1beta3.projects>['histories']
                >['executions']
              >['steps']
            >['thumbnails']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.toolresults.v1beta3
          .projects(params)
          .histories(params2)
          .executions(params3)
          .steps(params4)
          .thumbnails.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetToolresultsV1beta3ProjectsProjectIdSettingsKey(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
) {
  return ['toolresults', '/toolresults/v1beta3/projects/{projectId}/settings', params] as const
}

export function useGetToolresultsV1beta3ProjectsProjectIdSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['settings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['settings']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.toolresults.v1beta3.projects>['settings']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetToolresultsV1beta3ProjectsProjectIdSettingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['settings']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.toolresults.v1beta3
          .projects(params)
          .settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetToolresultsV1beta3ProjectsProjectIdSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['settings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.toolresults.v1beta3.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['settings']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.toolresults.v1beta3.projects>['settings']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetToolresultsV1beta3ProjectsProjectIdSettingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.toolresults.v1beta3.projects>['settings']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.toolresults.v1beta3
          .projects(params)
          .settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
