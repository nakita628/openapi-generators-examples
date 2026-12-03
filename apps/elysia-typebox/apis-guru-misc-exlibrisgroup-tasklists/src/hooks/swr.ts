import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getAlmawsKey() {
  return ['almaws'] as const
}

export function getGetAlmawsV1TaskListsPrintoutsKey(
  options?: Parameters<(typeof client.almaws.v1)['task-lists']['printouts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['almaws', '/almaws/v1/task-lists/printouts', keyArgs] as const
}

export function useGetAlmawsV1TaskListsPrintouts<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.almaws.v1)['task-lists']['printouts']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.almaws.v1)['task-lists']['printouts']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.almaws.v1)['task-lists']['printouts']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAlmawsV1TaskListsPrintoutsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.almaws.v1)['task-lists']['printouts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.almaws.v1['task-lists'].printouts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAlmawsV1TaskListsPrintouts<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.almaws.v1)['task-lists']['printouts']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.almaws.v1)['task-lists']['printouts']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.almaws.v1)['task-lists']['printouts']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAlmawsV1TaskListsPrintoutsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.almaws.v1)['task-lists']['printouts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.almaws.v1['task-lists'].printouts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAlmawsV1TaskListsPrintoutsKey() {
  return ['almaws', '/almaws/v1/task-lists/printouts', 'POST'] as const
}

export function usePostAlmawsV1TaskListsPrintouts<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.almaws.v1)['task-lists']['printouts']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.almaws.v1)['task-lists']['printouts']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.almaws.v1)['task-lists']['printouts']['post']>[0]
      options: Parameters<(typeof client.almaws.v1)['task-lists']['printouts']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAlmawsV1TaskListsPrintoutsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.almaws.v1)['task-lists']['printouts']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.almaws.v1)['task-lists']['printouts']['post']>[0]
        options: Parameters<(typeof client.almaws.v1)['task-lists']['printouts']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client.almaws.v1)['task-lists']['printouts']['post']>[0]
            options: Parameters<(typeof client.almaws.v1)['task-lists']['printouts']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.almaws.v1['task-lists'].printouts.post(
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

export function getGetAlmawsV1TaskListsPrintoutsPrintoutIdKey(
  params: Parameters<(typeof client.almaws.v1)['task-lists']['printouts']>[0],
) {
  return ['almaws', '/almaws/v1/task-lists/printouts/{printout_id}', params] as const
}

export function useGetAlmawsV1TaskListsPrintoutsPrintoutId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.almaws.v1)['task-lists']['printouts']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.almaws.v1)['task-lists']['printouts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.almaws.v1)['task-lists']['printouts']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.almaws.v1)['task-lists']['printouts']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAlmawsV1TaskListsPrintoutsPrintoutIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.almaws.v1)['task-lists']['printouts']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.almaws.v1['task-lists']
          .printouts(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAlmawsV1TaskListsPrintoutsPrintoutId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.almaws.v1)['task-lists']['printouts']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.almaws.v1)['task-lists']['printouts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.almaws.v1)['task-lists']['printouts']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.almaws.v1)['task-lists']['printouts']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAlmawsV1TaskListsPrintoutsPrintoutIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.almaws.v1)['task-lists']['printouts']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.almaws.v1['task-lists']
          .printouts(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAlmawsV1TaskListsPrintoutsPrintoutIdKey() {
  return ['almaws', '/almaws/v1/task-lists/printouts/{printout_id}', 'POST'] as const
}

export function usePostAlmawsV1TaskListsPrintoutsPrintoutId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.almaws.v1)['task-lists']['printouts']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.almaws.v1)['task-lists']['printouts']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.almaws.v1)['task-lists']['printouts']>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.almaws.v1)['task-lists']['printouts']>['post']
        >[0]
        options: Parameters<
          ReturnType<(typeof client.almaws.v1)['task-lists']['printouts']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAlmawsV1TaskListsPrintoutsPrintoutIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.almaws.v1)['task-lists']['printouts']>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.almaws.v1)['task-lists']['printouts']>['post']
        >[0]
        options: Parameters<
          ReturnType<(typeof client.almaws.v1)['task-lists']['printouts']>['post']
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
              ReturnType<(typeof client.almaws.v1)['task-lists']['printouts']>['post']
            >[0]
            options: Parameters<
              ReturnType<(typeof client.almaws.v1)['task-lists']['printouts']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.almaws.v1['task-lists']
          .printouts(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAlmawsV1TaskListsRequestedResourcesKey(
  options: Parameters<(typeof client.almaws.v1)['task-lists']['requested-resources']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['almaws', '/almaws/v1/task-lists/requested-resources', keyArgs] as const
}

export function useGetAlmawsV1TaskListsRequestedResources<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.almaws.v1)['task-lists']['requested-resources']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.almaws.v1)['task-lists']['requested-resources']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.almaws.v1)['task-lists']['requested-resources']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAlmawsV1TaskListsRequestedResourcesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.almaws.v1)['task-lists']['requested-resources']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.almaws.v1['task-lists']['requested-resources'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAlmawsV1TaskListsRequestedResources<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.almaws.v1)['task-lists']['requested-resources']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.almaws.v1)['task-lists']['requested-resources']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.almaws.v1)['task-lists']['requested-resources']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAlmawsV1TaskListsRequestedResourcesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.almaws.v1)['task-lists']['requested-resources']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.almaws.v1['task-lists']['requested-resources'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAlmawsV1TaskListsRequestedResourcesKey() {
  return ['almaws', '/almaws/v1/task-lists/requested-resources', 'POST'] as const
}

export function usePostAlmawsV1TaskListsRequestedResources<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.almaws.v1)['task-lists']['requested-resources']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.almaws.v1)['task-lists']['requested-resources']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.almaws.v1)['task-lists']['requested-resources']['post']>[0]
      options?: Parameters<
        (typeof client.almaws.v1)['task-lists']['requested-resources']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAlmawsV1TaskListsRequestedResourcesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.almaws.v1)['task-lists']['requested-resources']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.almaws.v1)['task-lists']['requested-resources']['post']>[0]
        options?: Parameters<
          (typeof client.almaws.v1)['task-lists']['requested-resources']['post']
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
              (typeof client.almaws.v1)['task-lists']['requested-resources']['post']
            >[0]
            options?: Parameters<
              (typeof client.almaws.v1)['task-lists']['requested-resources']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.almaws.v1['task-lists']['requested-resources'].post(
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

export function getGetAlmawsV1TaskListsRsLendingRequestsKey(
  options?: Parameters<(typeof client.almaws.v1)['task-lists']['rs']['lending-requests']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['almaws', '/almaws/v1/task-lists/rs/lending-requests', keyArgs] as const
}

export function useGetAlmawsV1TaskListsRsLendingRequests<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.almaws.v1)['task-lists']['rs']['lending-requests']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.almaws.v1)['task-lists']['rs']['lending-requests']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.almaws.v1)['task-lists']['rs']['lending-requests']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAlmawsV1TaskListsRsLendingRequestsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client.almaws.v1)['task-lists']['rs']['lending-requests']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.almaws.v1['task-lists'].rs['lending-requests'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAlmawsV1TaskListsRsLendingRequests<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.almaws.v1)['task-lists']['rs']['lending-requests']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.almaws.v1)['task-lists']['rs']['lending-requests']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.almaws.v1)['task-lists']['rs']['lending-requests']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAlmawsV1TaskListsRsLendingRequestsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client.almaws.v1)['task-lists']['rs']['lending-requests']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.almaws.v1['task-lists'].rs['lending-requests'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAlmawsV1TaskListsRsLendingRequestsKey() {
  return ['almaws', '/almaws/v1/task-lists/rs/lending-requests', 'POST'] as const
}

export function usePostAlmawsV1TaskListsRsLendingRequests<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.almaws.v1)['task-lists']['rs']['lending-requests']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.almaws.v1)['task-lists']['rs']['lending-requests']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<
        (typeof client.almaws.v1)['task-lists']['rs']['lending-requests']['post']
      >[0]
      options?: Parameters<
        (typeof client.almaws.v1)['task-lists']['rs']['lending-requests']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAlmawsV1TaskListsRsLendingRequestsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.almaws.v1)['task-lists']['rs']['lending-requests']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          (typeof client.almaws.v1)['task-lists']['rs']['lending-requests']['post']
        >[0]
        options?: Parameters<
          (typeof client.almaws.v1)['task-lists']['rs']['lending-requests']['post']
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
              (typeof client.almaws.v1)['task-lists']['rs']['lending-requests']['post']
            >[0]
            options?: Parameters<
              (typeof client.almaws.v1)['task-lists']['rs']['lending-requests']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.almaws.v1['task-lists'].rs['lending-requests'].post(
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

export function getGetAlmawsV1TaskListsTestKey() {
  return ['almaws', '/almaws/v1/task-lists/test'] as const
}

export function useGetAlmawsV1TaskListsTest<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.almaws.v1)['task-lists']['test']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.almaws.v1)['task-lists']['test']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.almaws.v1)['task-lists']['test']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAlmawsV1TaskListsTestKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.almaws.v1)['task-lists']['test']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.almaws.v1['task-lists'].test.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAlmawsV1TaskListsTest<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.almaws.v1)['task-lists']['test']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.almaws.v1)['task-lists']['test']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.almaws.v1)['task-lists']['test']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAlmawsV1TaskListsTestKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.almaws.v1)['task-lists']['test']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.almaws.v1['task-lists'].test.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAlmawsV1TaskListsTestKey() {
  return ['almaws', '/almaws/v1/task-lists/test', 'POST'] as const
}

export function usePostAlmawsV1TaskListsTest<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.almaws.v1)['task-lists']['test']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.almaws.v1)['task-lists']['test']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.almaws.v1)['task-lists']['test']['post']>[0]
      options?: Parameters<(typeof client.almaws.v1)['task-lists']['test']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAlmawsV1TaskListsTestKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.almaws.v1)['task-lists']['test']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.almaws.v1)['task-lists']['test']['post']>[0]
        options?: Parameters<(typeof client.almaws.v1)['task-lists']['test']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client.almaws.v1)['task-lists']['test']['post']>[0]
            options?: Parameters<(typeof client.almaws.v1)['task-lists']['test']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.almaws.v1['task-lists'].test.post(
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
