import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getEndpointKey() {
  return ['endpoint'] as const
}

export function getSuiteDefinitionsKey() {
  return ['suiteDefinitions'] as const
}

export function getSuiteRunsKey() {
  return ['suiteRuns'] as const
}

export function getTagsKey() {
  return ['tags'] as const
}

export function getGetSuiteDefinitionsKey(
  options?: Parameters<typeof client.suiteDefinitions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['suiteDefinitions', '/suiteDefinitions', keyArgs] as const
}

export function useGetSuiteDefinitions<
  TError = Exclude<Awaited<ReturnType<typeof client.suiteDefinitions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.suiteDefinitions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.suiteDefinitions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSuiteDefinitionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.suiteDefinitions.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.suiteDefinitions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSuiteDefinitions<
  TError = Exclude<Awaited<ReturnType<typeof client.suiteDefinitions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.suiteDefinitions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.suiteDefinitions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSuiteDefinitionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.suiteDefinitions.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.suiteDefinitions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSuiteDefinitionsKey() {
  return ['suiteDefinitions', '/suiteDefinitions', 'POST'] as const
}

export function usePostSuiteDefinitions<
  TError = Exclude<Awaited<ReturnType<typeof client.suiteDefinitions.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.suiteDefinitions.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.suiteDefinitions.post>[0]
      options?: Parameters<typeof client.suiteDefinitions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSuiteDefinitionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.suiteDefinitions.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.suiteDefinitions.post>[0]
        options?: Parameters<typeof client.suiteDefinitions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.suiteDefinitions.post>[0]
            options?: Parameters<typeof client.suiteDefinitions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.suiteDefinitions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSuiteDefinitionsSuiteDefinitionIdKey(
  params: Parameters<typeof client.suiteDefinitions>[0],
  options?: Parameters<ReturnType<typeof client.suiteDefinitions>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['suiteDefinitions', '/suiteDefinitions/{suiteDefinitionId}', params, keyArgs] as const
}

export function useGetSuiteDefinitionsSuiteDefinitionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.suiteDefinitions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.suiteDefinitions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.suiteDefinitions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.suiteDefinitions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSuiteDefinitionsSuiteDefinitionIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.suiteDefinitions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.suiteDefinitions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSuiteDefinitionsSuiteDefinitionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.suiteDefinitions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.suiteDefinitions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.suiteDefinitions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.suiteDefinitions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSuiteDefinitionsSuiteDefinitionIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.suiteDefinitions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.suiteDefinitions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteSuiteDefinitionsSuiteDefinitionIdKey() {
  return ['suiteDefinitions', '/suiteDefinitions/{suiteDefinitionId}', 'DELETE'] as const
}

export function useDeleteSuiteDefinitionsSuiteDefinitionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.suiteDefinitions>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.suiteDefinitions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.suiteDefinitions>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.suiteDefinitions>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.suiteDefinitions>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSuiteDefinitionsSuiteDefinitionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.suiteDefinitions>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.suiteDefinitions>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.suiteDefinitions>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.suiteDefinitions>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.suiteDefinitions>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.suiteDefinitions(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchSuiteDefinitionsSuiteDefinitionIdKey() {
  return ['suiteDefinitions', '/suiteDefinitions/{suiteDefinitionId}', 'PATCH'] as const
}

export function usePatchSuiteDefinitionsSuiteDefinitionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.suiteDefinitions>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.suiteDefinitions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.suiteDefinitions>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.suiteDefinitions>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.suiteDefinitions>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchSuiteDefinitionsSuiteDefinitionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.suiteDefinitions>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.suiteDefinitions>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.suiteDefinitions>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.suiteDefinitions>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.suiteDefinitions>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.suiteDefinitions(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetEndpointKey(options?: Parameters<typeof client.endpoint.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['endpoint', '/endpoint', keyArgs] as const
}

export function useGetEndpoint<
  TError = Exclude<Awaited<ReturnType<typeof client.endpoint.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.endpoint.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.endpoint.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEndpointKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.endpoint.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.endpoint.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEndpoint<
  TError = Exclude<Awaited<ReturnType<typeof client.endpoint.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.endpoint.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.endpoint.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEndpointKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.endpoint.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.endpoint.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSuiteDefinitionsSuiteDefinitionIdSuiteRunsSuiteRunIdKey(
  params: Parameters<typeof client.suiteDefinitions>[0],
  params2: Parameters<ReturnType<typeof client.suiteDefinitions>['suiteRuns']>[0],
) {
  return [
    'suiteDefinitions',
    '/suiteDefinitions/{suiteDefinitionId}/suiteRuns/{suiteRunId}',
    params,
    params2,
  ] as const
}

export function useGetSuiteDefinitionsSuiteDefinitionIdSuiteRunsSuiteRunId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.suiteDefinitions>['suiteRuns']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.suiteDefinitions>[0],
  params2: Parameters<ReturnType<typeof client.suiteDefinitions>['suiteRuns']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.suiteDefinitions>['suiteRuns']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.suiteDefinitions>['suiteRuns']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSuiteDefinitionsSuiteDefinitionIdSuiteRunsSuiteRunIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.suiteDefinitions>['suiteRuns']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .suiteDefinitions(params)
          .suiteRuns(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSuiteDefinitionsSuiteDefinitionIdSuiteRunsSuiteRunId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.suiteDefinitions>['suiteRuns']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.suiteDefinitions>[0],
  params2: Parameters<ReturnType<typeof client.suiteDefinitions>['suiteRuns']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.suiteDefinitions>['suiteRuns']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.suiteDefinitions>['suiteRuns']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSuiteDefinitionsSuiteDefinitionIdSuiteRunsSuiteRunIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.suiteDefinitions>['suiteRuns']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .suiteDefinitions(params)
          .suiteRuns(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSuiteDefinitionsSuiteDefinitionIdSuiteRunsSuiteRunIdReportKey(
  params: Parameters<typeof client.suiteDefinitions>[0],
  params2: Parameters<ReturnType<typeof client.suiteDefinitions>['suiteRuns']>[0],
) {
  return [
    'suiteDefinitions',
    '/suiteDefinitions/{suiteDefinitionId}/suiteRuns/{suiteRunId}/report',
    params,
    params2,
  ] as const
}

export function useGetSuiteDefinitionsSuiteDefinitionIdSuiteRunsSuiteRunIdReport<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.suiteDefinitions>['suiteRuns']>['report']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.suiteDefinitions>[0],
  params2: Parameters<ReturnType<typeof client.suiteDefinitions>['suiteRuns']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.suiteDefinitions>['suiteRuns']>['report']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.suiteDefinitions>['suiteRuns']>['report']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSuiteDefinitionsSuiteDefinitionIdSuiteRunsSuiteRunIdReportKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.suiteDefinitions>['suiteRuns']>['report']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .suiteDefinitions(params)
          .suiteRuns(params2)
          .report.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSuiteDefinitionsSuiteDefinitionIdSuiteRunsSuiteRunIdReport<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.suiteDefinitions>['suiteRuns']>['report']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.suiteDefinitions>[0],
  params2: Parameters<ReturnType<typeof client.suiteDefinitions>['suiteRuns']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.suiteDefinitions>['suiteRuns']>['report']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.suiteDefinitions>['suiteRuns']>['report']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSuiteDefinitionsSuiteDefinitionIdSuiteRunsSuiteRunIdReportKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.suiteDefinitions>['suiteRuns']>['report']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .suiteDefinitions(params)
          .suiteRuns(params2)
          .report.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSuiteRunsKey(options?: Parameters<typeof client.suiteRuns.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['suiteRuns', '/suiteRuns', keyArgs] as const
}

export function useGetSuiteRuns<
  TError = Exclude<Awaited<ReturnType<typeof client.suiteRuns.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.suiteRuns.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.suiteRuns.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSuiteRunsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.suiteRuns.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.suiteRuns.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSuiteRuns<
  TError = Exclude<Awaited<ReturnType<typeof client.suiteRuns.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.suiteRuns.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.suiteRuns.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSuiteRunsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.suiteRuns.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.suiteRuns.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTagsResourceArnKey(params: Parameters<typeof client.tags>[0]) {
  return ['tags', '/tags/{resourceArn}', params] as const
}

export function useGetTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTagsResourceArnKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tags(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTagsResourceArnKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tags(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTagsResourceArnKey() {
  return ['tags', '/tags/{resourceArn}', 'POST'] as const
}

export function usePostTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tags>['post']>[0]
        options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTagsResourceArnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tags>['post']>[0]
        options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.tags>['post']>[0]
            options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tags(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSuiteDefinitionsSuiteDefinitionIdSuiteRunsKey() {
  return ['suiteDefinitions', '/suiteDefinitions/{suiteDefinitionId}/suiteRuns', 'POST'] as const
}

export function usePostSuiteDefinitionsSuiteDefinitionIdSuiteRuns<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.suiteDefinitions>['suiteRuns']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.suiteDefinitions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.suiteDefinitions>['suiteRuns']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.suiteDefinitions>['suiteRuns']['post']>[0]
        options?: Parameters<ReturnType<typeof client.suiteDefinitions>['suiteRuns']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSuiteDefinitionsSuiteDefinitionIdSuiteRunsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.suiteDefinitions>['suiteRuns']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.suiteDefinitions>['suiteRuns']['post']>[0]
        options?: Parameters<ReturnType<typeof client.suiteDefinitions>['suiteRuns']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.suiteDefinitions>['suiteRuns']['post']>[0]
            options?: Parameters<ReturnType<typeof client.suiteDefinitions>['suiteRuns']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .suiteDefinitions(params)
          .suiteRuns.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSuiteDefinitionsSuiteDefinitionIdSuiteRunsSuiteRunIdStopKey() {
  return [
    'suiteDefinitions',
    '/suiteDefinitions/{suiteDefinitionId}/suiteRuns/{suiteRunId}/stop',
    'POST',
  ] as const
}

export function usePostSuiteDefinitionsSuiteDefinitionIdSuiteRunsSuiteRunIdStop<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.suiteDefinitions>['suiteRuns']>['stop']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.suiteDefinitions>[0],
  params2: Parameters<ReturnType<typeof client.suiteDefinitions>['suiteRuns']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.suiteDefinitions>['suiteRuns']>['stop']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.suiteDefinitions>['suiteRuns']>['stop']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.suiteDefinitions>['suiteRuns']>['stop']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSuiteDefinitionsSuiteDefinitionIdSuiteRunsSuiteRunIdStopKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.suiteDefinitions>['suiteRuns']>['stop']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.suiteDefinitions>['suiteRuns']>['stop']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.suiteDefinitions>['suiteRuns']>['stop']['post']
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
              ReturnType<ReturnType<typeof client.suiteDefinitions>['suiteRuns']>['stop']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.suiteDefinitions>['suiteRuns']>['stop']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .suiteDefinitions(params)
          .suiteRuns(params2)
          .stop.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
