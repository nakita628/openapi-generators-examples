import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getImportApplicationUsageKey() {
  return ['importApplicationUsage'] as const
}

export function getReportDefinitionKey() {
  return ['reportDefinition'] as const
}

export function getGetReportDefinitionReportIdKey(
  params: Parameters<typeof client.reportDefinition>[0],
) {
  return ['reportDefinition', '/reportDefinition/{reportId}', params] as const
}

export function useGetReportDefinitionReportId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.reportDefinition>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.reportDefinition>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.reportDefinition>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.reportDefinition>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReportDefinitionReportIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.reportDefinition>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.reportDefinition(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetReportDefinitionReportId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.reportDefinition>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.reportDefinition>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.reportDefinition>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.reportDefinition>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReportDefinitionReportIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.reportDefinition>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.reportDefinition(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutReportDefinitionReportIdKey() {
  return ['reportDefinition', '/reportDefinition/{reportId}', 'PUT'] as const
}

export function usePutReportDefinitionReportId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.reportDefinition>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.reportDefinition>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.reportDefinition>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.reportDefinition>['put']>[0]
        options?: Parameters<ReturnType<typeof client.reportDefinition>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutReportDefinitionReportIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.reportDefinition>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.reportDefinition>['put']>[0]
        options?: Parameters<ReturnType<typeof client.reportDefinition>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.reportDefinition>['put']>[0]
            options?: Parameters<ReturnType<typeof client.reportDefinition>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.reportDefinition(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteReportDefinitionReportIdKey() {
  return ['reportDefinition', '/reportDefinition/{reportId}', 'DELETE'] as const
}

export function useDeleteReportDefinitionReportId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.reportDefinition>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.reportDefinition>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.reportDefinition>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.reportDefinition>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.reportDefinition>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteReportDefinitionReportIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.reportDefinition>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.reportDefinition>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.reportDefinition>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.reportDefinition>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.reportDefinition>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.reportDefinition(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostImportApplicationUsageKey() {
  return ['importApplicationUsage', '/importApplicationUsage', 'POST'] as const
}

export function usePostImportApplicationUsage<
  TError = Exclude<Awaited<ReturnType<typeof client.importApplicationUsage.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.importApplicationUsage.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.importApplicationUsage.post>[0]
      options?: Parameters<typeof client.importApplicationUsage.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostImportApplicationUsageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.importApplicationUsage.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.importApplicationUsage.post>[0]
        options?: Parameters<typeof client.importApplicationUsage.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.importApplicationUsage.post>[0]
            options?: Parameters<typeof client.importApplicationUsage.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.importApplicationUsage.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetReportDefinitionKey(
  options?: Parameters<typeof client.reportDefinition.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['reportDefinition', '/reportDefinition', keyArgs] as const
}

export function useGetReportDefinition<
  TError = Exclude<Awaited<ReturnType<typeof client.reportDefinition.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.reportDefinition.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.reportDefinition.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReportDefinitionKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.reportDefinition.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.reportDefinition.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetReportDefinition<
  TError = Exclude<Awaited<ReturnType<typeof client.reportDefinition.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.reportDefinition.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.reportDefinition.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReportDefinitionKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.reportDefinition.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.reportDefinition.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostReportDefinitionKey() {
  return ['reportDefinition', '/reportDefinition', 'POST'] as const
}

export function usePostReportDefinition<
  TError = Exclude<Awaited<ReturnType<typeof client.reportDefinition.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.reportDefinition.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.reportDefinition.post>[0]
      options?: Parameters<typeof client.reportDefinition.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostReportDefinitionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.reportDefinition.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.reportDefinition.post>[0]
        options?: Parameters<typeof client.reportDefinition.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.reportDefinition.post>[0]
            options?: Parameters<typeof client.reportDefinition.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.reportDefinition.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
