import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getV3beta1Key() {
  return ['v3beta1'] as const
}

export function getGetV3beta1AgentTestCasesCalculateCoverageKey(
  params: Parameters<typeof client.v3beta1>[0],
  options?: Parameters<ReturnType<typeof client.v3beta1>['testCases:calculateCoverage']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3beta1', '/v3beta1/{agent}/testCases:calculateCoverage', params, keyArgs] as const
}

export function useGetV3beta1AgentTestCasesCalculateCoverage<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v3beta1>['testCases:calculateCoverage']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v3beta1>['testCases:calculateCoverage']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v3beta1>['testCases:calculateCoverage']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3beta1AgentTestCasesCalculateCoverageKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v3beta1>['testCases:calculateCoverage']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .v3beta1(params)
          ['testCases:calculateCoverage'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV3beta1AgentTestCasesCalculateCoverage<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v3beta1>['testCases:calculateCoverage']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v3beta1>['testCases:calculateCoverage']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v3beta1>['testCases:calculateCoverage']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3beta1AgentTestCasesCalculateCoverageKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v3beta1>['testCases:calculateCoverage']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .v3beta1(params)
          ['testCases:calculateCoverage'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV3beta1NameKey(
  params: Parameters<typeof client.v3beta1>[0],
  options?: Parameters<ReturnType<typeof client.v3beta1>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3beta1', '/v3beta1/{name}', params, keyArgs] as const
}

export function useGetV3beta1Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3beta1>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3beta1>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v3beta1>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3beta1NameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3beta1>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3beta1(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV3beta1Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3beta1>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3beta1>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v3beta1>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3beta1NameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3beta1>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3beta1(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV3beta1NameKey() {
  return ['v3beta1', '/v3beta1/{name}', 'DELETE'] as const
}

export function useDeleteV3beta1Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3beta1>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3beta1>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v3beta1>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v3beta1>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV3beta1NameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3beta1>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v3beta1>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v3beta1>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v3beta1>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v3beta1>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v3beta1(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV3beta1NameKey() {
  return ['v3beta1', '/v3beta1/{name}', 'PATCH'] as const
}

export function usePatchV3beta1Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3beta1>['patch']>>['error'], null>,
>(
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3beta1>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v3beta1>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v3beta1>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV3beta1NameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3beta1>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v3beta1>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v3beta1>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v3beta1>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v3beta1>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v3beta1(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV3beta1NameLocationsKey(
  params: Parameters<typeof client.v3beta1>[0],
  options?: Parameters<ReturnType<typeof client.v3beta1>['locations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3beta1', '/v3beta1/{name}/locations', params, keyArgs] as const
}

export function useGetV3beta1NameLocations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['locations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3beta1>['locations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v3beta1>['locations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3beta1NameLocationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3beta1>['locations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3beta1(params).locations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV3beta1NameLocations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['locations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3beta1>['locations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v3beta1>['locations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3beta1NameLocationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3beta1>['locations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3beta1(params).locations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV3beta1NameOperationsKey(
  params: Parameters<typeof client.v3beta1>[0],
  options?: Parameters<ReturnType<typeof client.v3beta1>['operations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3beta1', '/v3beta1/{name}/operations', params, keyArgs] as const
}

export function useGetV3beta1NameOperations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['operations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3beta1>['operations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v3beta1>['operations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3beta1NameOperationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3beta1>['operations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3beta1(params).operations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV3beta1NameOperations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['operations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3beta1>['operations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v3beta1>['operations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3beta1NameOperationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3beta1>['operations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3beta1(params).operations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV3beta1ParentAgentsKey(
  params: Parameters<typeof client.v3beta1>[0],
  options?: Parameters<ReturnType<typeof client.v3beta1>['agents']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3beta1', '/v3beta1/{parent}/agents', params, keyArgs] as const
}

export function useGetV3beta1ParentAgents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['agents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3beta1>['agents']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v3beta1>['agents']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3beta1ParentAgentsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3beta1>['agents']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3beta1(params).agents.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV3beta1ParentAgents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['agents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3beta1>['agents']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v3beta1>['agents']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3beta1ParentAgentsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3beta1>['agents']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3beta1(params).agents.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV3beta1ParentAgentsKey() {
  return ['v3beta1', '/v3beta1/{parent}/agents', 'POST'] as const
}

export function usePostV3beta1ParentAgents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['agents']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3beta1>['agents']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v3beta1>['agents']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v3beta1>['agents']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV3beta1ParentAgentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3beta1>['agents']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v3beta1>['agents']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v3beta1>['agents']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v3beta1>['agents']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v3beta1>['agents']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v3beta1(params).agents.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV3beta1ParentChangelogsKey(
  params: Parameters<typeof client.v3beta1>[0],
  options?: Parameters<ReturnType<typeof client.v3beta1>['changelogs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3beta1', '/v3beta1/{parent}/changelogs', params, keyArgs] as const
}

export function useGetV3beta1ParentChangelogs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['changelogs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3beta1>['changelogs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v3beta1>['changelogs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3beta1ParentChangelogsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3beta1>['changelogs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3beta1(params).changelogs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV3beta1ParentChangelogs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['changelogs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3beta1>['changelogs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v3beta1>['changelogs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3beta1ParentChangelogsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3beta1>['changelogs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3beta1(params).changelogs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV3beta1ParentContinuousTestResultsKey(
  params: Parameters<typeof client.v3beta1>[0],
  options?: Parameters<ReturnType<typeof client.v3beta1>['continuousTestResults']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3beta1', '/v3beta1/{parent}/continuousTestResults', params, keyArgs] as const
}

export function useGetV3beta1ParentContinuousTestResults<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['continuousTestResults']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3beta1>['continuousTestResults']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v3beta1>['continuousTestResults']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3beta1ParentContinuousTestResultsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3beta1>['continuousTestResults']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .v3beta1(params)
          .continuousTestResults.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV3beta1ParentContinuousTestResults<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['continuousTestResults']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3beta1>['continuousTestResults']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v3beta1>['continuousTestResults']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3beta1ParentContinuousTestResultsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3beta1>['continuousTestResults']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .v3beta1(params)
          .continuousTestResults.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV3beta1ParentDeploymentsKey(
  params: Parameters<typeof client.v3beta1>[0],
  options?: Parameters<ReturnType<typeof client.v3beta1>['deployments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3beta1', '/v3beta1/{parent}/deployments', params, keyArgs] as const
}

export function useGetV3beta1ParentDeployments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['deployments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3beta1>['deployments']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v3beta1>['deployments']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3beta1ParentDeploymentsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3beta1>['deployments']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3beta1(params).deployments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV3beta1ParentDeployments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['deployments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3beta1>['deployments']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v3beta1>['deployments']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3beta1ParentDeploymentsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3beta1>['deployments']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3beta1(params).deployments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV3beta1ParentEntityTypesKey(
  params: Parameters<typeof client.v3beta1>[0],
  options?: Parameters<ReturnType<typeof client.v3beta1>['entityTypes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3beta1', '/v3beta1/{parent}/entityTypes', params, keyArgs] as const
}

export function useGetV3beta1ParentEntityTypes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['entityTypes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3beta1>['entityTypes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v3beta1>['entityTypes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3beta1ParentEntityTypesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3beta1>['entityTypes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3beta1(params).entityTypes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV3beta1ParentEntityTypes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['entityTypes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3beta1>['entityTypes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v3beta1>['entityTypes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3beta1ParentEntityTypesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3beta1>['entityTypes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3beta1(params).entityTypes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV3beta1ParentEntityTypesKey() {
  return ['v3beta1', '/v3beta1/{parent}/entityTypes', 'POST'] as const
}

export function usePostV3beta1ParentEntityTypes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['entityTypes']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3beta1>['entityTypes']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v3beta1>['entityTypes']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v3beta1>['entityTypes']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV3beta1ParentEntityTypesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3beta1>['entityTypes']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v3beta1>['entityTypes']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v3beta1>['entityTypes']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v3beta1>['entityTypes']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v3beta1>['entityTypes']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v3beta1(params).entityTypes.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV3beta1ParentEnvironmentsKey(
  params: Parameters<typeof client.v3beta1>[0],
  options?: Parameters<ReturnType<typeof client.v3beta1>['environments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3beta1', '/v3beta1/{parent}/environments', params, keyArgs] as const
}

export function useGetV3beta1ParentEnvironments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['environments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3beta1>['environments']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v3beta1>['environments']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3beta1ParentEnvironmentsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3beta1>['environments']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3beta1(params).environments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV3beta1ParentEnvironments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['environments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3beta1>['environments']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v3beta1>['environments']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3beta1ParentEnvironmentsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3beta1>['environments']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3beta1(params).environments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV3beta1ParentEnvironmentsKey() {
  return ['v3beta1', '/v3beta1/{parent}/environments', 'POST'] as const
}

export function usePostV3beta1ParentEnvironments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['environments']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3beta1>['environments']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v3beta1>['environments']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v3beta1>['environments']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV3beta1ParentEnvironmentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3beta1>['environments']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v3beta1>['environments']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v3beta1>['environments']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v3beta1>['environments']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v3beta1>['environments']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .v3beta1(params)
          .environments.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV3beta1ParentExperimentsKey(
  params: Parameters<typeof client.v3beta1>[0],
  options?: Parameters<ReturnType<typeof client.v3beta1>['experiments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3beta1', '/v3beta1/{parent}/experiments', params, keyArgs] as const
}

export function useGetV3beta1ParentExperiments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['experiments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3beta1>['experiments']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v3beta1>['experiments']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3beta1ParentExperimentsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3beta1>['experiments']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3beta1(params).experiments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV3beta1ParentExperiments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['experiments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3beta1>['experiments']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v3beta1>['experiments']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3beta1ParentExperimentsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3beta1>['experiments']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3beta1(params).experiments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV3beta1ParentExperimentsKey() {
  return ['v3beta1', '/v3beta1/{parent}/experiments', 'POST'] as const
}

export function usePostV3beta1ParentExperiments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['experiments']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3beta1>['experiments']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v3beta1>['experiments']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v3beta1>['experiments']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV3beta1ParentExperimentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3beta1>['experiments']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v3beta1>['experiments']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v3beta1>['experiments']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v3beta1>['experiments']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v3beta1>['experiments']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v3beta1(params).experiments.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV3beta1ParentFlowsKey(
  params: Parameters<typeof client.v3beta1>[0],
  options?: Parameters<ReturnType<typeof client.v3beta1>['flows']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3beta1', '/v3beta1/{parent}/flows', params, keyArgs] as const
}

export function useGetV3beta1ParentFlows<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['flows']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3beta1>['flows']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v3beta1>['flows']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3beta1ParentFlowsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3beta1>['flows']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3beta1(params).flows.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV3beta1ParentFlows<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['flows']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3beta1>['flows']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v3beta1>['flows']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3beta1ParentFlowsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3beta1>['flows']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3beta1(params).flows.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV3beta1ParentFlowsKey() {
  return ['v3beta1', '/v3beta1/{parent}/flows', 'POST'] as const
}

export function usePostV3beta1ParentFlows<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['flows']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3beta1>['flows']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v3beta1>['flows']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v3beta1>['flows']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV3beta1ParentFlowsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3beta1>['flows']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v3beta1>['flows']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v3beta1>['flows']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v3beta1>['flows']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v3beta1>['flows']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v3beta1(params).flows.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV3beta1ParentFlowsImportKey() {
  return ['v3beta1', '/v3beta1/{parent}/flows:import', 'POST'] as const
}

export function usePostV3beta1ParentFlowsImport<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['flows:import']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3beta1>['flows:import']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v3beta1>['flows:import']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v3beta1>['flows:import']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV3beta1ParentFlowsImportKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3beta1>['flows:import']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v3beta1>['flows:import']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v3beta1>['flows:import']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v3beta1>['flows:import']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v3beta1>['flows:import']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .v3beta1(params)
          ['flows:import'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV3beta1ParentIntentsKey(
  params: Parameters<typeof client.v3beta1>[0],
  options?: Parameters<ReturnType<typeof client.v3beta1>['intents']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3beta1', '/v3beta1/{parent}/intents', params, keyArgs] as const
}

export function useGetV3beta1ParentIntents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['intents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3beta1>['intents']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v3beta1>['intents']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3beta1ParentIntentsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3beta1>['intents']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3beta1(params).intents.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV3beta1ParentIntents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['intents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3beta1>['intents']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v3beta1>['intents']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3beta1ParentIntentsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3beta1>['intents']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3beta1(params).intents.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV3beta1ParentIntentsKey() {
  return ['v3beta1', '/v3beta1/{parent}/intents', 'POST'] as const
}

export function usePostV3beta1ParentIntents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['intents']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3beta1>['intents']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v3beta1>['intents']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v3beta1>['intents']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV3beta1ParentIntentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3beta1>['intents']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v3beta1>['intents']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v3beta1>['intents']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v3beta1>['intents']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v3beta1>['intents']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v3beta1(params).intents.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV3beta1ParentPagesKey(
  params: Parameters<typeof client.v3beta1>[0],
  options?: Parameters<ReturnType<typeof client.v3beta1>['pages']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3beta1', '/v3beta1/{parent}/pages', params, keyArgs] as const
}

export function useGetV3beta1ParentPages<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['pages']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3beta1>['pages']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v3beta1>['pages']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3beta1ParentPagesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3beta1>['pages']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3beta1(params).pages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV3beta1ParentPages<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['pages']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3beta1>['pages']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v3beta1>['pages']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3beta1ParentPagesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3beta1>['pages']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3beta1(params).pages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV3beta1ParentPagesKey() {
  return ['v3beta1', '/v3beta1/{parent}/pages', 'POST'] as const
}

export function usePostV3beta1ParentPages<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['pages']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3beta1>['pages']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v3beta1>['pages']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v3beta1>['pages']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV3beta1ParentPagesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3beta1>['pages']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v3beta1>['pages']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v3beta1>['pages']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v3beta1>['pages']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v3beta1>['pages']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v3beta1(params).pages.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV3beta1ParentResultsKey(
  params: Parameters<typeof client.v3beta1>[0],
  options?: Parameters<ReturnType<typeof client.v3beta1>['results']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3beta1', '/v3beta1/{parent}/results', params, keyArgs] as const
}

export function useGetV3beta1ParentResults<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['results']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3beta1>['results']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v3beta1>['results']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3beta1ParentResultsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3beta1>['results']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3beta1(params).results.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV3beta1ParentResults<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['results']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3beta1>['results']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v3beta1>['results']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3beta1ParentResultsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3beta1>['results']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3beta1(params).results.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV3beta1ParentSecuritySettingsKey(
  params: Parameters<typeof client.v3beta1>[0],
  options?: Parameters<ReturnType<typeof client.v3beta1>['securitySettings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3beta1', '/v3beta1/{parent}/securitySettings', params, keyArgs] as const
}

export function useGetV3beta1ParentSecuritySettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['securitySettings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3beta1>['securitySettings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v3beta1>['securitySettings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3beta1ParentSecuritySettingsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3beta1>['securitySettings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3beta1(params).securitySettings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV3beta1ParentSecuritySettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['securitySettings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3beta1>['securitySettings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v3beta1>['securitySettings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3beta1ParentSecuritySettingsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3beta1>['securitySettings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3beta1(params).securitySettings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV3beta1ParentSecuritySettingsKey() {
  return ['v3beta1', '/v3beta1/{parent}/securitySettings', 'POST'] as const
}

export function usePostV3beta1ParentSecuritySettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['securitySettings']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3beta1>['securitySettings']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v3beta1>['securitySettings']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v3beta1>['securitySettings']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV3beta1ParentSecuritySettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3beta1>['securitySettings']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v3beta1>['securitySettings']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v3beta1>['securitySettings']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v3beta1>['securitySettings']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v3beta1>['securitySettings']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .v3beta1(params)
          .securitySettings.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV3beta1ParentTestCasesKey(
  params: Parameters<typeof client.v3beta1>[0],
  options?: Parameters<ReturnType<typeof client.v3beta1>['testCases']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3beta1', '/v3beta1/{parent}/testCases', params, keyArgs] as const
}

export function useGetV3beta1ParentTestCases<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['testCases']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3beta1>['testCases']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v3beta1>['testCases']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3beta1ParentTestCasesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3beta1>['testCases']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3beta1(params).testCases.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV3beta1ParentTestCases<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['testCases']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3beta1>['testCases']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v3beta1>['testCases']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3beta1ParentTestCasesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3beta1>['testCases']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3beta1(params).testCases.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV3beta1ParentTestCasesKey() {
  return ['v3beta1', '/v3beta1/{parent}/testCases', 'POST'] as const
}

export function usePostV3beta1ParentTestCases<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['testCases']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3beta1>['testCases']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v3beta1>['testCases']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v3beta1>['testCases']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV3beta1ParentTestCasesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3beta1>['testCases']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v3beta1>['testCases']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v3beta1>['testCases']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v3beta1>['testCases']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v3beta1>['testCases']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v3beta1(params).testCases.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV3beta1ParentTestCasesBatchDeleteKey() {
  return ['v3beta1', '/v3beta1/{parent}/testCases:batchDelete', 'POST'] as const
}

export function usePostV3beta1ParentTestCasesBatchDelete<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v3beta1>['testCases:batchDelete']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3beta1>['testCases:batchDelete']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v3beta1>['testCases:batchDelete']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v3beta1>['testCases:batchDelete']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV3beta1ParentTestCasesBatchDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3beta1>['testCases:batchDelete']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v3beta1>['testCases:batchDelete']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v3beta1>['testCases:batchDelete']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v3beta1>['testCases:batchDelete']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v3beta1>['testCases:batchDelete']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .v3beta1(params)
          ['testCases:batchDelete'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV3beta1ParentTestCasesBatchRunKey() {
  return ['v3beta1', '/v3beta1/{parent}/testCases:batchRun', 'POST'] as const
}

export function usePostV3beta1ParentTestCasesBatchRun<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['testCases:batchRun']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3beta1>['testCases:batchRun']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v3beta1>['testCases:batchRun']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v3beta1>['testCases:batchRun']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV3beta1ParentTestCasesBatchRunKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3beta1>['testCases:batchRun']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v3beta1>['testCases:batchRun']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v3beta1>['testCases:batchRun']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v3beta1>['testCases:batchRun']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v3beta1>['testCases:batchRun']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .v3beta1(params)
          ['testCases:batchRun'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV3beta1ParentTestCasesExportKey() {
  return ['v3beta1', '/v3beta1/{parent}/testCases:export', 'POST'] as const
}

export function usePostV3beta1ParentTestCasesExport<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['testCases:export']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3beta1>['testCases:export']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v3beta1>['testCases:export']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v3beta1>['testCases:export']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV3beta1ParentTestCasesExportKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3beta1>['testCases:export']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v3beta1>['testCases:export']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v3beta1>['testCases:export']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v3beta1>['testCases:export']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v3beta1>['testCases:export']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .v3beta1(params)
          ['testCases:export'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV3beta1ParentTestCasesImportKey() {
  return ['v3beta1', '/v3beta1/{parent}/testCases:import', 'POST'] as const
}

export function usePostV3beta1ParentTestCasesImport<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['testCases:import']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3beta1>['testCases:import']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v3beta1>['testCases:import']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v3beta1>['testCases:import']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV3beta1ParentTestCasesImportKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3beta1>['testCases:import']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v3beta1>['testCases:import']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v3beta1>['testCases:import']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v3beta1>['testCases:import']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v3beta1>['testCases:import']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .v3beta1(params)
          ['testCases:import'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV3beta1ParentTransitionRouteGroupsKey(
  params: Parameters<typeof client.v3beta1>[0],
  options?: Parameters<ReturnType<typeof client.v3beta1>['transitionRouteGroups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3beta1', '/v3beta1/{parent}/transitionRouteGroups', params, keyArgs] as const
}

export function useGetV3beta1ParentTransitionRouteGroups<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['transitionRouteGroups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3beta1>['transitionRouteGroups']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v3beta1>['transitionRouteGroups']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3beta1ParentTransitionRouteGroupsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3beta1>['transitionRouteGroups']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .v3beta1(params)
          .transitionRouteGroups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV3beta1ParentTransitionRouteGroups<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['transitionRouteGroups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3beta1>['transitionRouteGroups']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v3beta1>['transitionRouteGroups']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3beta1ParentTransitionRouteGroupsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3beta1>['transitionRouteGroups']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .v3beta1(params)
          .transitionRouteGroups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV3beta1ParentTransitionRouteGroupsKey() {
  return ['v3beta1', '/v3beta1/{parent}/transitionRouteGroups', 'POST'] as const
}

export function usePostV3beta1ParentTransitionRouteGroups<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v3beta1>['transitionRouteGroups']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3beta1>['transitionRouteGroups']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v3beta1>['transitionRouteGroups']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v3beta1>['transitionRouteGroups']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV3beta1ParentTransitionRouteGroupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3beta1>['transitionRouteGroups']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v3beta1>['transitionRouteGroups']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v3beta1>['transitionRouteGroups']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v3beta1>['transitionRouteGroups']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v3beta1>['transitionRouteGroups']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .v3beta1(params)
          .transitionRouteGroups.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV3beta1ParentVersionsKey(
  params: Parameters<typeof client.v3beta1>[0],
  options?: Parameters<ReturnType<typeof client.v3beta1>['versions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3beta1', '/v3beta1/{parent}/versions', params, keyArgs] as const
}

export function useGetV3beta1ParentVersions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3beta1>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v3beta1>['versions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3beta1ParentVersionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3beta1>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3beta1(params).versions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV3beta1ParentVersions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3beta1>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v3beta1>['versions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3beta1ParentVersionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3beta1>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3beta1(params).versions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV3beta1ParentVersionsKey() {
  return ['v3beta1', '/v3beta1/{parent}/versions', 'POST'] as const
}

export function usePostV3beta1ParentVersions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['versions']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3beta1>['versions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v3beta1>['versions']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v3beta1>['versions']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV3beta1ParentVersionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3beta1>['versions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v3beta1>['versions']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v3beta1>['versions']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v3beta1>['versions']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v3beta1>['versions']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v3beta1(params).versions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV3beta1ParentWebhooksKey(
  params: Parameters<typeof client.v3beta1>[0],
  options?: Parameters<ReturnType<typeof client.v3beta1>['webhooks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3beta1', '/v3beta1/{parent}/webhooks', params, keyArgs] as const
}

export function useGetV3beta1ParentWebhooks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['webhooks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3beta1>['webhooks']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v3beta1>['webhooks']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3beta1ParentWebhooksKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3beta1>['webhooks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3beta1(params).webhooks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV3beta1ParentWebhooks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['webhooks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3beta1>['webhooks']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v3beta1>['webhooks']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3beta1ParentWebhooksKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3beta1>['webhooks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3beta1(params).webhooks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV3beta1ParentWebhooksKey() {
  return ['v3beta1', '/v3beta1/{parent}/webhooks', 'POST'] as const
}

export function usePostV3beta1ParentWebhooks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3beta1>['webhooks']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3beta1>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3beta1>['webhooks']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v3beta1>['webhooks']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v3beta1>['webhooks']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV3beta1ParentWebhooksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3beta1>['webhooks']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v3beta1>['webhooks']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v3beta1>['webhooks']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v3beta1>['webhooks']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v3beta1>['webhooks']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v3beta1(params).webhooks.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
