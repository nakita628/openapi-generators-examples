import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getGetApiAccountCollectionFlowsKey(
  options?: Parameters<typeof client.api.account_collection_flows.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/account_collection_flows', keyArgs] as const
}

export function useGetApiAccountCollectionFlows<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.account_collection_flows.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.account_collection_flows.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.account_collection_flows.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAccountCollectionFlowsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.account_collection_flows.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.account_collection_flows.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAccountCollectionFlows<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.account_collection_flows.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.account_collection_flows.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.account_collection_flows.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAccountCollectionFlowsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.account_collection_flows.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.account_collection_flows.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiAccountCollectionFlowsKey() {
  return ['api', '/api/account_collection_flows', 'POST'] as const
}

export function usePostApiAccountCollectionFlows<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.account_collection_flows.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.account_collection_flows.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.account_collection_flows.post>[0]
      options?: Parameters<typeof client.api.account_collection_flows.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiAccountCollectionFlowsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.account_collection_flows.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.account_collection_flows.post>[0]
        options?: Parameters<typeof client.api.account_collection_flows.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.account_collection_flows.post>[0]
            options?: Parameters<typeof client.api.account_collection_flows.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.account_collection_flows.post(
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

export function getGetApiAccountCollectionFlowsIdKey(
  params: Parameters<typeof client.api.account_collection_flows>[0],
) {
  return ['api', '/api/account_collection_flows/{id}', params] as const
}

export function useGetApiAccountCollectionFlowsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.account_collection_flows>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.account_collection_flows>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.account_collection_flows>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.account_collection_flows>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAccountCollectionFlowsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.account_collection_flows>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.account_collection_flows(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAccountCollectionFlowsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.account_collection_flows>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.account_collection_flows>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.account_collection_flows>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.account_collection_flows>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAccountCollectionFlowsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.account_collection_flows>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.account_collection_flows(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchApiAccountCollectionFlowsIdKey() {
  return ['api', '/api/account_collection_flows/{id}', 'PATCH'] as const
}

export function usePatchApiAccountCollectionFlowsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.account_collection_flows>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.account_collection_flows>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.account_collection_flows>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.account_collection_flows>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.account_collection_flows>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiAccountCollectionFlowsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.account_collection_flows>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.account_collection_flows>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.account_collection_flows>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.account_collection_flows>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.account_collection_flows>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api
          .account_collection_flows(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiBulkRequestsKey(
  options?: Parameters<typeof client.api.bulk_requests.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/bulk_requests', keyArgs] as const
}

export function useGetApiBulkRequests<
  TError = Exclude<Awaited<ReturnType<typeof client.api.bulk_requests.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.bulk_requests.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.bulk_requests.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiBulkRequestsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.bulk_requests.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.bulk_requests.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiBulkRequests<
  TError = Exclude<Awaited<ReturnType<typeof client.api.bulk_requests.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.bulk_requests.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.bulk_requests.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiBulkRequestsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.bulk_requests.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.bulk_requests.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiBulkRequestsKey() {
  return ['api', '/api/bulk_requests', 'POST'] as const
}

export function usePostApiBulkRequests<
  TError = Exclude<Awaited<ReturnType<typeof client.api.bulk_requests.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.bulk_requests.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.bulk_requests.post>[0]
      options?: Parameters<typeof client.api.bulk_requests.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiBulkRequestsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.bulk_requests.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.bulk_requests.post>[0]
        options?: Parameters<typeof client.api.bulk_requests.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.bulk_requests.post>[0]
            options?: Parameters<typeof client.api.bulk_requests.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.bulk_requests.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiBulkRequestsIdKey(params: Parameters<typeof client.api.bulk_requests>[0]) {
  return ['api', '/api/bulk_requests/{id}', params] as const
}

export function useGetApiBulkRequestsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.bulk_requests>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.bulk_requests>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.bulk_requests>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.bulk_requests>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiBulkRequestsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.bulk_requests>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.bulk_requests(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiBulkRequestsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.bulk_requests>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.bulk_requests>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.bulk_requests>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.bulk_requests>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiBulkRequestsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.bulk_requests>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.bulk_requests(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiBulkResultsKey(
  options?: Parameters<typeof client.api.bulk_results.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/bulk_results', keyArgs] as const
}

export function useGetApiBulkResults<
  TError = Exclude<Awaited<ReturnType<typeof client.api.bulk_results.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.bulk_results.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.bulk_results.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiBulkResultsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.bulk_results.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.bulk_results.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiBulkResults<
  TError = Exclude<Awaited<ReturnType<typeof client.api.bulk_results.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.bulk_results.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.bulk_results.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiBulkResultsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.bulk_results.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.bulk_results.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiBulkResultsIdKey(params: Parameters<typeof client.api.bulk_results>[0]) {
  return ['api', '/api/bulk_results/{id}', params] as const
}

export function useGetApiBulkResultsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.bulk_results>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.bulk_results>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.bulk_results>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.bulk_results>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiBulkResultsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.bulk_results>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.bulk_results(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiBulkResultsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.bulk_results>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.bulk_results>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.bulk_results>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.bulk_results>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiBulkResultsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.bulk_results>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.bulk_results(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiCasesKey(options?: Parameters<typeof client.api.cases.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/cases', keyArgs] as const
}

export function useGetApiCases<
  TError = Exclude<Awaited<ReturnType<typeof client.api.cases.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.cases.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.cases.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCasesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.cases.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.cases.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCases<
  TError = Exclude<Awaited<ReturnType<typeof client.api.cases.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.cases.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.cases.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCasesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.cases.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.cases.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiCasesIdKey(params: Parameters<typeof client.api.cases>[0]) {
  return ['api', '/api/cases/{id}', params] as const
}

export function useGetApiCasesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.cases>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.cases>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.cases>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.cases>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiCasesIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.cases>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.cases(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCasesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.cases>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.cases>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.cases>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.cases>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiCasesIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.cases>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.cases(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiConnectionLegalEntitiesKey(
  options?: Parameters<typeof client.api.connection_legal_entities.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/connection_legal_entities', keyArgs] as const
}

export function useGetApiConnectionLegalEntities<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.connection_legal_entities.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.connection_legal_entities.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.connection_legal_entities.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiConnectionLegalEntitiesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.connection_legal_entities.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.connection_legal_entities.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiConnectionLegalEntities<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.connection_legal_entities.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.connection_legal_entities.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.connection_legal_entities.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiConnectionLegalEntitiesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.connection_legal_entities.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.connection_legal_entities.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiConnectionLegalEntitiesKey() {
  return ['api', '/api/connection_legal_entities', 'POST'] as const
}

export function usePostApiConnectionLegalEntities<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.connection_legal_entities.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.connection_legal_entities.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.connection_legal_entities.post>[0]
      options?: Parameters<typeof client.api.connection_legal_entities.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiConnectionLegalEntitiesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.connection_legal_entities.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.connection_legal_entities.post>[0]
        options?: Parameters<typeof client.api.connection_legal_entities.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.connection_legal_entities.post>[0]
            options?: Parameters<typeof client.api.connection_legal_entities.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.connection_legal_entities.post(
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

export function getGetApiConnectionLegalEntitiesIdKey(
  params: Parameters<typeof client.api.connection_legal_entities>[0],
) {
  return ['api', '/api/connection_legal_entities/{id}', params] as const
}

export function useGetApiConnectionLegalEntitiesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.connection_legal_entities>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.connection_legal_entities>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.connection_legal_entities>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.connection_legal_entities>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiConnectionLegalEntitiesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.connection_legal_entities>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api
          .connection_legal_entities(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiConnectionLegalEntitiesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.connection_legal_entities>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.connection_legal_entities>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.connection_legal_entities>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.connection_legal_entities>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiConnectionLegalEntitiesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.connection_legal_entities>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api
          .connection_legal_entities(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchApiConnectionLegalEntitiesIdKey() {
  return ['api', '/api/connection_legal_entities/{id}', 'PATCH'] as const
}

export function usePatchApiConnectionLegalEntitiesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.connection_legal_entities>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.connection_legal_entities>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.connection_legal_entities>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.connection_legal_entities>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.connection_legal_entities>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiConnectionLegalEntitiesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.connection_legal_entities>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.connection_legal_entities>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.connection_legal_entities>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.connection_legal_entities>['patch']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.connection_legal_entities>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api
          .connection_legal_entities(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiConnectionsKey(
  options?: Parameters<typeof client.api.connections.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/connections', keyArgs] as const
}

export function useGetApiConnections<
  TError = Exclude<Awaited<ReturnType<typeof client.api.connections.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.connections.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.connections.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiConnectionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.connections.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.connections.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiConnections<
  TError = Exclude<Awaited<ReturnType<typeof client.api.connections.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.connections.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.connections.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiConnectionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.connections.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.connections.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiCounterpartiesKey(
  options?: Parameters<typeof client.api.counterparties.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/counterparties', keyArgs] as const
}

export function useGetApiCounterparties<
  TError = Exclude<Awaited<ReturnType<typeof client.api.counterparties.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.counterparties.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.counterparties.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCounterpartiesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.counterparties.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.counterparties.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCounterparties<
  TError = Exclude<Awaited<ReturnType<typeof client.api.counterparties.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.counterparties.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.counterparties.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCounterpartiesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.counterparties.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.counterparties.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiCounterpartiesKey() {
  return ['api', '/api/counterparties', 'POST'] as const
}

export function usePostApiCounterparties<
  TError = Exclude<Awaited<ReturnType<typeof client.api.counterparties.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.counterparties.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.counterparties.post>[0]
      options?: Parameters<typeof client.api.counterparties.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiCounterpartiesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.counterparties.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.counterparties.post>[0]
        options?: Parameters<typeof client.api.counterparties.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.counterparties.post>[0]
            options?: Parameters<typeof client.api.counterparties.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.counterparties.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiCounterpartiesIdKey(
  params: Parameters<typeof client.api.counterparties>[0],
) {
  return ['api', '/api/counterparties/{id}', params] as const
}

export function useGetApiCounterpartiesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.counterparties>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.counterparties>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.counterparties>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.counterparties>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCounterpartiesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.counterparties>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.counterparties(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCounterpartiesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.counterparties>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.counterparties>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.counterparties>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.counterparties>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCounterpartiesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.counterparties>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.counterparties(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiCounterpartiesIdKey() {
  return ['api', '/api/counterparties/{id}', 'DELETE'] as const
}

export function useDeleteApiCounterpartiesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.counterparties>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.counterparties>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.counterparties>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.counterparties>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.counterparties>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiCounterpartiesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.counterparties>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.counterparties>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.counterparties>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.counterparties>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.counterparties>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api
          .counterparties(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiCounterpartiesIdKey() {
  return ['api', '/api/counterparties/{id}', 'PATCH'] as const
}

export function usePatchApiCounterpartiesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.counterparties>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.counterparties>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.counterparties>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.counterparties>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.counterparties>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiCounterpartiesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.counterparties>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.counterparties>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.counterparties>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.counterparties>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.counterparties>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.counterparties(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiCounterpartiesIdCollectAccountKey() {
  return ['api', '/api/counterparties/{id}/collect_account', 'POST'] as const
}

export function usePostApiCounterpartiesIdCollectAccount<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.counterparties>['collect_account']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.counterparties>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.counterparties>['collect_account']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.counterparties>['collect_account']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.counterparties>['collect_account']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiCounterpartiesIdCollectAccountKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.counterparties>['collect_account']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.counterparties>['collect_account']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.counterparties>['collect_account']['post']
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
              ReturnType<typeof client.api.counterparties>['collect_account']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.counterparties>['collect_account']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api
          .counterparties(params)
          .collect_account.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiDocumentsKey(options?: Parameters<typeof client.api.documents.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/documents', keyArgs] as const
}

export function useGetApiDocuments<
  TError = Exclude<Awaited<ReturnType<typeof client.api.documents.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.documents.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.documents.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiDocumentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.documents.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.documents.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiDocuments<
  TError = Exclude<Awaited<ReturnType<typeof client.api.documents.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.documents.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.documents.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiDocumentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.documents.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.documents.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiDocumentsKey() {
  return ['api', '/api/documents', 'POST'] as const
}

export function usePostApiDocuments<
  TError = Exclude<Awaited<ReturnType<typeof client.api.documents.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.documents.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.documents.post>[0]
      options?: Parameters<typeof client.api.documents.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiDocumentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.documents.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.documents.post>[0]
        options?: Parameters<typeof client.api.documents.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.documents.post>[0]
            options?: Parameters<typeof client.api.documents.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.documents.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiDocumentsIdKey(params: Parameters<typeof client.api.documents>[0]) {
  return ['api', '/api/documents/{id}', params] as const
}

export function useGetApiDocumentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.documents>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.documents>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.documents>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.documents>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiDocumentsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.documents>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.documents(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiDocumentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.documents>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.documents>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.documents>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.documents>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiDocumentsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.documents>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.documents(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiDocumentsIdDownloadKey(
  params: Parameters<typeof client.api.documents>[0],
) {
  return ['api', '/api/documents/{id}/download', params] as const
}

export function useGetApiDocumentsIdDownload<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.documents>['download']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.documents>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.documents>['download']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.documents>['download']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiDocumentsIdDownloadKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.documents>['download']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.documents(params).download.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiDocumentsIdDownload<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.documents>['download']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.documents>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.documents>['download']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.documents>['download']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiDocumentsIdDownloadKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.documents>['download']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.documents(params).download.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiEmbeddableFlowsKey(
  options?: Parameters<typeof client.api.embeddable_flows.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/embeddable_flows', keyArgs] as const
}

export function useGetApiEmbeddableFlows<
  TError = Exclude<Awaited<ReturnType<typeof client.api.embeddable_flows.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.embeddable_flows.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.embeddable_flows.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiEmbeddableFlowsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.embeddable_flows.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.embeddable_flows.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiEmbeddableFlows<
  TError = Exclude<Awaited<ReturnType<typeof client.api.embeddable_flows.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.embeddable_flows.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.embeddable_flows.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiEmbeddableFlowsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.embeddable_flows.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.embeddable_flows.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiEmbeddableFlowsKey() {
  return ['api', '/api/embeddable_flows', 'POST'] as const
}

export function usePostApiEmbeddableFlows<
  TError = Exclude<Awaited<ReturnType<typeof client.api.embeddable_flows.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.embeddable_flows.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.embeddable_flows.post>[0]
      options?: Parameters<typeof client.api.embeddable_flows.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiEmbeddableFlowsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.embeddable_flows.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.embeddable_flows.post>[0]
        options?: Parameters<typeof client.api.embeddable_flows.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.embeddable_flows.post>[0]
            options?: Parameters<typeof client.api.embeddable_flows.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.embeddable_flows.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiEmbeddableFlowsIdKey(
  params: Parameters<typeof client.api.embeddable_flows>[0],
) {
  return ['api', '/api/embeddable_flows/{id}', params] as const
}

export function useGetApiEmbeddableFlowsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.embeddable_flows>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.embeddable_flows>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.embeddable_flows>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.embeddable_flows>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiEmbeddableFlowsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.embeddable_flows>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.embeddable_flows(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiEmbeddableFlowsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.embeddable_flows>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.embeddable_flows>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.embeddable_flows>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.embeddable_flows>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiEmbeddableFlowsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.embeddable_flows>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.embeddable_flows(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchApiEmbeddableFlowsIdKey() {
  return ['api', '/api/embeddable_flows/{id}', 'PATCH'] as const
}

export function usePatchApiEmbeddableFlowsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.embeddable_flows>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.embeddable_flows>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.embeddable_flows>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.embeddable_flows>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.embeddable_flows>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiEmbeddableFlowsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.embeddable_flows>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.embeddable_flows>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.embeddable_flows>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.embeddable_flows>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.embeddable_flows>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api
          .embeddable_flows(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiEventsKey(options?: Parameters<typeof client.api.events.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/events', keyArgs] as const
}

export function useGetApiEvents<
  TError = Exclude<Awaited<ReturnType<typeof client.api.events.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.events.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.events.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiEventsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.events.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiEvents<
  TError = Exclude<Awaited<ReturnType<typeof client.api.events.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.events.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.events.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiEventsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.events.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiEventsIdKey(params: Parameters<typeof client.api.events>[0]) {
  return ['api', '/api/events/{id}', params] as const
}

export function useGetApiEventsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.events>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.events>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.events>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.events>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiEventsIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.events>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.events(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiEventsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.events>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.events>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.events>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.events>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiEventsIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.events>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.events(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiExpectedPaymentsKey(
  options?: Parameters<typeof client.api.expected_payments.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/expected_payments', keyArgs] as const
}

export function useGetApiExpectedPayments<
  TError = Exclude<Awaited<ReturnType<typeof client.api.expected_payments.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.expected_payments.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.expected_payments.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiExpectedPaymentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.expected_payments.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.expected_payments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiExpectedPayments<
  TError = Exclude<Awaited<ReturnType<typeof client.api.expected_payments.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.expected_payments.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.expected_payments.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiExpectedPaymentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.expected_payments.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.expected_payments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiExpectedPaymentsKey() {
  return ['api', '/api/expected_payments', 'POST'] as const
}

export function usePostApiExpectedPayments<
  TError = Exclude<Awaited<ReturnType<typeof client.api.expected_payments.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.expected_payments.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.expected_payments.post>[0]
      options?: Parameters<typeof client.api.expected_payments.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiExpectedPaymentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.expected_payments.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.expected_payments.post>[0]
        options?: Parameters<typeof client.api.expected_payments.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.expected_payments.post>[0]
            options?: Parameters<typeof client.api.expected_payments.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.expected_payments.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiExpectedPaymentsIdKey(
  params: Parameters<typeof client.api.expected_payments>[0],
) {
  return ['api', '/api/expected_payments/{id}', params] as const
}

export function useGetApiExpectedPaymentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.expected_payments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.expected_payments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.expected_payments>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.expected_payments>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiExpectedPaymentsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.expected_payments>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.expected_payments(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiExpectedPaymentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.expected_payments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.expected_payments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.expected_payments>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.expected_payments>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiExpectedPaymentsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.expected_payments>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.expected_payments(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiExpectedPaymentsIdKey() {
  return ['api', '/api/expected_payments/{id}', 'DELETE'] as const
}

export function useDeleteApiExpectedPaymentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.expected_payments>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.expected_payments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.expected_payments>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.expected_payments>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.expected_payments>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiExpectedPaymentsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.expected_payments>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.expected_payments>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.expected_payments>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.expected_payments>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.expected_payments>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api
          .expected_payments(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiExpectedPaymentsIdKey() {
  return ['api', '/api/expected_payments/{id}', 'PATCH'] as const
}

export function usePatchApiExpectedPaymentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.expected_payments>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.expected_payments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.expected_payments>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.expected_payments>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.expected_payments>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiExpectedPaymentsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.expected_payments>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.expected_payments>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.expected_payments>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.expected_payments>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.expected_payments>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api
          .expected_payments(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiExternalAccountsKey(
  options?: Parameters<typeof client.api.external_accounts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/external_accounts', keyArgs] as const
}

export function useGetApiExternalAccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.api.external_accounts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.external_accounts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.external_accounts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiExternalAccountsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.external_accounts.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.external_accounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiExternalAccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.api.external_accounts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.external_accounts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.external_accounts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiExternalAccountsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.external_accounts.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.external_accounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiExternalAccountsKey() {
  return ['api', '/api/external_accounts', 'POST'] as const
}

export function usePostApiExternalAccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.api.external_accounts.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.external_accounts.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.external_accounts.post>[0]
      options?: Parameters<typeof client.api.external_accounts.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiExternalAccountsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.external_accounts.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.external_accounts.post>[0]
        options?: Parameters<typeof client.api.external_accounts.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.external_accounts.post>[0]
            options?: Parameters<typeof client.api.external_accounts.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.external_accounts.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiExternalAccountsIdKey(
  params: Parameters<typeof client.api.external_accounts>[0],
) {
  return ['api', '/api/external_accounts/{id}', params] as const
}

export function useGetApiExternalAccountsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.external_accounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.external_accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.external_accounts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.external_accounts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiExternalAccountsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.external_accounts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.external_accounts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiExternalAccountsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.external_accounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.external_accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.external_accounts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.external_accounts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiExternalAccountsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.external_accounts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.external_accounts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiExternalAccountsIdKey() {
  return ['api', '/api/external_accounts/{id}', 'DELETE'] as const
}

export function useDeleteApiExternalAccountsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.external_accounts>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.external_accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.external_accounts>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.external_accounts>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.external_accounts>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiExternalAccountsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.external_accounts>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.external_accounts>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.external_accounts>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.external_accounts>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.external_accounts>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api
          .external_accounts(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiExternalAccountsIdKey() {
  return ['api', '/api/external_accounts/{id}', 'PATCH'] as const
}

export function usePatchApiExternalAccountsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.external_accounts>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.external_accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.external_accounts>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.external_accounts>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.external_accounts>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiExternalAccountsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.external_accounts>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.external_accounts>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.external_accounts>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.external_accounts>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.external_accounts>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api
          .external_accounts(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiExternalAccountsIdCompleteVerificationKey() {
  return ['api', '/api/external_accounts/{id}/complete_verification', 'POST'] as const
}

export function usePostApiExternalAccountsIdCompleteVerification<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.external_accounts>['complete_verification']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.external_accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.external_accounts>['complete_verification']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.external_accounts>['complete_verification']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.external_accounts>['complete_verification']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiExternalAccountsIdCompleteVerificationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.external_accounts>['complete_verification']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.external_accounts>['complete_verification']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.external_accounts>['complete_verification']['post']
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
              ReturnType<typeof client.api.external_accounts>['complete_verification']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.external_accounts>['complete_verification']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api
          .external_accounts(params)
          .complete_verification.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiExternalAccountsIdVerifyKey() {
  return ['api', '/api/external_accounts/{id}/verify', 'POST'] as const
}

export function usePostApiExternalAccountsIdVerify<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.external_accounts>['verify']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.external_accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.external_accounts>['verify']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.external_accounts>['verify']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.external_accounts>['verify']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiExternalAccountsIdVerifyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.external_accounts>['verify']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.external_accounts>['verify']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.external_accounts>['verify']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.external_accounts>['verify']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.external_accounts>['verify']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api
          .external_accounts(params)
          .verify.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiForeignExchangeQuotesKey(
  options?: Parameters<typeof client.api.foreign_exchange_quotes.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/foreign_exchange_quotes', keyArgs] as const
}

export function useGetApiForeignExchangeQuotes<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.foreign_exchange_quotes.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.foreign_exchange_quotes.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.foreign_exchange_quotes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiForeignExchangeQuotesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.foreign_exchange_quotes.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.foreign_exchange_quotes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiForeignExchangeQuotes<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.foreign_exchange_quotes.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.foreign_exchange_quotes.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.foreign_exchange_quotes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiForeignExchangeQuotesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.foreign_exchange_quotes.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.foreign_exchange_quotes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiForeignExchangeQuotesKey() {
  return ['api', '/api/foreign_exchange_quotes', 'POST'] as const
}

export function usePostApiForeignExchangeQuotes<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.foreign_exchange_quotes.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.foreign_exchange_quotes.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.foreign_exchange_quotes.post>[0]
      options?: Parameters<typeof client.api.foreign_exchange_quotes.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiForeignExchangeQuotesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.foreign_exchange_quotes.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.foreign_exchange_quotes.post>[0]
        options?: Parameters<typeof client.api.foreign_exchange_quotes.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.foreign_exchange_quotes.post>[0]
            options?: Parameters<typeof client.api.foreign_exchange_quotes.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.foreign_exchange_quotes.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiForeignExchangeQuotesIdKey(
  params: Parameters<typeof client.api.foreign_exchange_quotes>[0],
) {
  return ['api', '/api/foreign_exchange_quotes/{id}', params] as const
}

export function useGetApiForeignExchangeQuotesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.foreign_exchange_quotes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.foreign_exchange_quotes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.foreign_exchange_quotes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.foreign_exchange_quotes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiForeignExchangeQuotesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.foreign_exchange_quotes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.foreign_exchange_quotes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiForeignExchangeQuotesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.foreign_exchange_quotes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.foreign_exchange_quotes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.foreign_exchange_quotes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.foreign_exchange_quotes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiForeignExchangeQuotesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.foreign_exchange_quotes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.foreign_exchange_quotes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiHoldsKey(options?: Parameters<typeof client.api.holds.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/holds', keyArgs] as const
}

export function useGetApiHolds<
  TError = Exclude<Awaited<ReturnType<typeof client.api.holds.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.holds.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.holds.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiHoldsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.holds.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.holds.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiHolds<
  TError = Exclude<Awaited<ReturnType<typeof client.api.holds.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.holds.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.holds.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiHoldsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.holds.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.holds.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiHoldsKey() {
  return ['api', '/api/holds', 'POST'] as const
}

export function usePostApiHolds<
  TError = Exclude<Awaited<ReturnType<typeof client.api.holds.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.holds.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.holds.post>[0]
      options?: Parameters<typeof client.api.holds.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiHoldsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.holds.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.holds.post>[0]
        options?: Parameters<typeof client.api.holds.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.holds.post>[0]
            options?: Parameters<typeof client.api.holds.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.holds.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiHoldsIdKey(params: Parameters<typeof client.api.holds>[0]) {
  return ['api', '/api/holds/{id}', params] as const
}

export function useGetApiHoldsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.holds>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.holds>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.holds>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.holds>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiHoldsIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.holds>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.holds(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiHoldsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.holds>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.holds>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.holds>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.holds>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiHoldsIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.holds>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.holds(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchApiHoldsIdKey() {
  return ['api', '/api/holds/{id}', 'PATCH'] as const
}

export function usePatchApiHoldsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.holds>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.holds>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.holds>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.holds>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.holds>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiHoldsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.holds>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.holds>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.holds>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.holds>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.holds>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.holds(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiIdentificationsKey() {
  return ['api', '/api/identifications', 'POST'] as const
}

export function usePostApiIdentifications<
  TError = Exclude<Awaited<ReturnType<typeof client.api.identifications.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.identifications.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.identifications.post>[0]
      options?: Parameters<typeof client.api.identifications.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiIdentificationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.identifications.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.identifications.post>[0]
        options?: Parameters<typeof client.api.identifications.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.identifications.post>[0]
            options?: Parameters<typeof client.api.identifications.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.identifications.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiIdentificationsIdKey(
  params: Parameters<typeof client.api.identifications>[0],
) {
  return ['api', '/api/identifications/{id}', params] as const
}

export function useGetApiIdentificationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.identifications>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.identifications>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.identifications>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.identifications>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiIdentificationsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.identifications>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.identifications(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiIdentificationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.identifications>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.identifications>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.identifications>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.identifications>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiIdentificationsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.identifications>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.identifications(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchApiIdentificationsIdKey() {
  return ['api', '/api/identifications/{id}', 'PATCH'] as const
}

export function usePatchApiIdentificationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.identifications>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.identifications>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.identifications>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.identifications>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.identifications>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiIdentificationsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.identifications>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.identifications>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.identifications>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.identifications>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.identifications>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api
          .identifications(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiIncomingPaymentDetailsKey(
  options?: Parameters<typeof client.api.incoming_payment_details.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/incoming_payment_details', keyArgs] as const
}

export function useGetApiIncomingPaymentDetails<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.incoming_payment_details.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.incoming_payment_details.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.incoming_payment_details.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiIncomingPaymentDetailsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.incoming_payment_details.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.incoming_payment_details.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiIncomingPaymentDetails<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.incoming_payment_details.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.incoming_payment_details.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.incoming_payment_details.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiIncomingPaymentDetailsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.incoming_payment_details.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.incoming_payment_details.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiIncomingPaymentDetailsIdKey(
  params: Parameters<typeof client.api.incoming_payment_details>[0],
) {
  return ['api', '/api/incoming_payment_details/{id}', params] as const
}

export function useGetApiIncomingPaymentDetailsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.incoming_payment_details>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.incoming_payment_details>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.incoming_payment_details>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.incoming_payment_details>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiIncomingPaymentDetailsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.incoming_payment_details>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.incoming_payment_details(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiIncomingPaymentDetailsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.incoming_payment_details>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.incoming_payment_details>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.incoming_payment_details>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.incoming_payment_details>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiIncomingPaymentDetailsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.incoming_payment_details>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.incoming_payment_details(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchApiIncomingPaymentDetailsIdKey() {
  return ['api', '/api/incoming_payment_details/{id}', 'PATCH'] as const
}

export function usePatchApiIncomingPaymentDetailsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.incoming_payment_details>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.incoming_payment_details>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.incoming_payment_details>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.incoming_payment_details>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.incoming_payment_details>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiIncomingPaymentDetailsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.incoming_payment_details>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.incoming_payment_details>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.incoming_payment_details>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.incoming_payment_details>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.incoming_payment_details>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api
          .incoming_payment_details(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiInternalAccountsKey(
  options?: Parameters<typeof client.api.internal_accounts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/internal_accounts', keyArgs] as const
}

export function useGetApiInternalAccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.api.internal_accounts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.internal_accounts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.internal_accounts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiInternalAccountsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.internal_accounts.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.internal_accounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiInternalAccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.api.internal_accounts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.internal_accounts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.internal_accounts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiInternalAccountsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.internal_accounts.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.internal_accounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiInternalAccountsKey() {
  return ['api', '/api/internal_accounts', 'POST'] as const
}

export function usePostApiInternalAccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.api.internal_accounts.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.internal_accounts.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.internal_accounts.post>[0]
      options?: Parameters<typeof client.api.internal_accounts.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiInternalAccountsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.internal_accounts.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.internal_accounts.post>[0]
        options?: Parameters<typeof client.api.internal_accounts.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.internal_accounts.post>[0]
            options?: Parameters<typeof client.api.internal_accounts.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.internal_accounts.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiInternalAccountsIdKey(
  params: Parameters<typeof client.api.internal_accounts>[0],
) {
  return ['api', '/api/internal_accounts/{id}', params] as const
}

export function useGetApiInternalAccountsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.internal_accounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.internal_accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.internal_accounts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.internal_accounts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiInternalAccountsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.internal_accounts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.internal_accounts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiInternalAccountsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.internal_accounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.internal_accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.internal_accounts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.internal_accounts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiInternalAccountsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.internal_accounts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.internal_accounts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchApiInternalAccountsIdKey() {
  return ['api', '/api/internal_accounts/{id}', 'PATCH'] as const
}

export function usePatchApiInternalAccountsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.internal_accounts>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.internal_accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.internal_accounts>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.internal_accounts>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.internal_accounts>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiInternalAccountsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.internal_accounts>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.internal_accounts>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.internal_accounts>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.internal_accounts>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.internal_accounts>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api
          .internal_accounts(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiInternalAccountsIdRequestClosureKey() {
  return ['api', '/api/internal_accounts/{id}/request_closure', 'POST'] as const
}

export function usePostApiInternalAccountsIdRequestClosure<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.internal_accounts>['request_closure']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.internal_accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.internal_accounts>['request_closure']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.internal_accounts>['request_closure']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.internal_accounts>['request_closure']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiInternalAccountsIdRequestClosureKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.internal_accounts>['request_closure']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.internal_accounts>['request_closure']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.internal_accounts>['request_closure']['post']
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
              ReturnType<typeof client.api.internal_accounts>['request_closure']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.internal_accounts>['request_closure']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api
          .internal_accounts(params)
          .request_closure.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiInternalAccountsInternalAccountIdAccountCapabilitiesIdKey() {
  return [
    'api',
    '/api/internal_accounts/{internal_account_id}/account_capabilities/{id}',
    'PATCH',
  ] as const
}

export function usePatchApiInternalAccountsInternalAccountIdAccountCapabilitiesId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.internal_accounts>['account_capabilities']>['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.internal_accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.internal_accounts>['account_capabilities']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.internal_accounts>['account_capabilities']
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
            ReturnType<typeof client.api.internal_accounts>['account_capabilities']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.internal_accounts>['account_capabilities']
          >['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiInternalAccountsInternalAccountIdAccountCapabilitiesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.internal_accounts>['account_capabilities']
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
            ReturnType<typeof client.api.internal_accounts>['account_capabilities']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.internal_accounts>['account_capabilities']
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
                ReturnType<typeof client.api.internal_accounts>['account_capabilities']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.internal_accounts>['account_capabilities']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api
          .internal_accounts(params)
          .account_capabilities(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiInternalAccountsInternalAccountIdBalanceReportsKey(
  params: Parameters<typeof client.api.internal_accounts>[0],
  options?: Parameters<
    ReturnType<typeof client.api.internal_accounts>['balance_reports']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/internal_accounts/{internal_account_id}/balance_reports',
    params,
    keyArgs,
  ] as const
}

export function useGetApiInternalAccountsInternalAccountIdBalanceReports<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.internal_accounts>['balance_reports']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.internal_accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.internal_accounts>['balance_reports']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.api.internal_accounts>['balance_reports']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiInternalAccountsInternalAccountIdBalanceReportsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.internal_accounts>['balance_reports']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api
          .internal_accounts(params)
          .balance_reports.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiInternalAccountsInternalAccountIdBalanceReports<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.internal_accounts>['balance_reports']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.internal_accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.internal_accounts>['balance_reports']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.api.internal_accounts>['balance_reports']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiInternalAccountsInternalAccountIdBalanceReportsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.internal_accounts>['balance_reports']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api
          .internal_accounts(params)
          .balance_reports.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiInternalAccountsInternalAccountIdBalanceReportsKey() {
  return ['api', '/api/internal_accounts/{internal_account_id}/balance_reports', 'POST'] as const
}

export function usePostApiInternalAccountsInternalAccountIdBalanceReports<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.internal_accounts>['balance_reports']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.internal_accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.internal_accounts>['balance_reports']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.internal_accounts>['balance_reports']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.internal_accounts>['balance_reports']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiInternalAccountsInternalAccountIdBalanceReportsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.internal_accounts>['balance_reports']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.internal_accounts>['balance_reports']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.internal_accounts>['balance_reports']['post']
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
              ReturnType<typeof client.api.internal_accounts>['balance_reports']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.internal_accounts>['balance_reports']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api
          .internal_accounts(params)
          .balance_reports.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiInternalAccountsInternalAccountIdBalanceReportsIdKey(
  params: Parameters<typeof client.api.internal_accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.internal_accounts>['balance_reports']>[0],
) {
  return [
    'api',
    '/api/internal_accounts/{internal_account_id}/balance_reports/{id}',
    params,
    params2,
  ] as const
}

export function useGetApiInternalAccountsInternalAccountIdBalanceReportsId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.internal_accounts>['balance_reports']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.internal_accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.internal_accounts>['balance_reports']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.internal_accounts>['balance_reports']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.internal_accounts>['balance_reports']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiInternalAccountsInternalAccountIdBalanceReportsIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.internal_accounts>['balance_reports']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api
          .internal_accounts(params)
          .balance_reports(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiInternalAccountsInternalAccountIdBalanceReportsId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.internal_accounts>['balance_reports']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.internal_accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.internal_accounts>['balance_reports']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.internal_accounts>['balance_reports']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.internal_accounts>['balance_reports']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiInternalAccountsInternalAccountIdBalanceReportsIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.internal_accounts>['balance_reports']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api
          .internal_accounts(params)
          .balance_reports(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiInternalAccountsInternalAccountIdBalanceReportsIdKey() {
  return [
    'api',
    '/api/internal_accounts/{internal_account_id}/balance_reports/{id}',
    'DELETE',
  ] as const
}

export function useDeleteApiInternalAccountsInternalAccountIdBalanceReportsId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.internal_accounts>['balance_reports']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.internal_accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.internal_accounts>['balance_reports']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.internal_accounts>['balance_reports']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.internal_accounts>['balance_reports']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.internal_accounts>['balance_reports']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiInternalAccountsInternalAccountIdBalanceReportsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.internal_accounts>['balance_reports']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.internal_accounts>['balance_reports']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.internal_accounts>['balance_reports']>['delete']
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
                ReturnType<typeof client.api.internal_accounts>['balance_reports']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.internal_accounts>['balance_reports']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api
          .internal_accounts(params)
          .balance_reports(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiInvoicesKey(options?: Parameters<typeof client.api.invoices.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/invoices', keyArgs] as const
}

export function useGetApiInvoices<
  TError = Exclude<Awaited<ReturnType<typeof client.api.invoices.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.invoices.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.invoices.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiInvoicesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.invoices.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.invoices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiInvoices<
  TError = Exclude<Awaited<ReturnType<typeof client.api.invoices.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.invoices.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.invoices.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiInvoicesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.invoices.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.invoices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiInvoicesKey() {
  return ['api', '/api/invoices', 'POST'] as const
}

export function usePostApiInvoices<
  TError = Exclude<Awaited<ReturnType<typeof client.api.invoices.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.invoices.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.invoices.post>[0]
      options?: Parameters<typeof client.api.invoices.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiInvoicesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.invoices.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.invoices.post>[0]
        options?: Parameters<typeof client.api.invoices.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.invoices.post>[0]
            options?: Parameters<typeof client.api.invoices.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.invoices.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiInvoicesIdKey(params: Parameters<typeof client.api.invoices>[0]) {
  return ['api', '/api/invoices/{id}', params] as const
}

export function useGetApiInvoicesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.invoices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.invoices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.invoices>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.invoices>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiInvoicesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.invoices>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.invoices(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiInvoicesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.invoices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.invoices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.invoices>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.invoices>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiInvoicesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.invoices>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.invoices(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchApiInvoicesIdKey() {
  return ['api', '/api/invoices/{id}', 'PATCH'] as const
}

export function usePatchApiInvoicesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.invoices>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.invoices>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.invoices>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.invoices>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.invoices>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiInvoicesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.invoices>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.invoices>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.invoices>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.invoices>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.invoices>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.invoices(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApiInvoicesIdPaymentOrdersPaymentOrderIdKey() {
  return ['api', '/api/invoices/{id}/payment_orders/{payment_order_id}', 'PUT'] as const
}

export function usePutApiInvoicesIdPaymentOrdersPaymentOrderId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.invoices>['payment_orders']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.invoices>[0],
  params2: Parameters<ReturnType<typeof client.api.invoices>['payment_orders']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.invoices>['payment_orders']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.invoices>['payment_orders']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.invoices>['payment_orders']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiInvoicesIdPaymentOrdersPaymentOrderIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.invoices>['payment_orders']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.invoices>['payment_orders']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.invoices>['payment_orders']>['put']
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
              ReturnType<ReturnType<typeof client.api.invoices>['payment_orders']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.invoices>['payment_orders']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api
          .invoices(params)
          .payment_orders(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiInvoicesInvoiceIdInvoiceLineItemsKey(
  params: Parameters<typeof client.api.invoices>[0],
  options?: Parameters<ReturnType<typeof client.api.invoices>['invoice_line_items']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/invoices/{invoice_id}/invoice_line_items', params, keyArgs] as const
}

export function useGetApiInvoicesInvoiceIdInvoiceLineItems<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.invoices>['invoice_line_items']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.invoices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.invoices>['invoice_line_items']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.invoices>['invoice_line_items']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiInvoicesInvoiceIdInvoiceLineItemsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.invoices>['invoice_line_items']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api
          .invoices(params)
          .invoice_line_items.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiInvoicesInvoiceIdInvoiceLineItems<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.invoices>['invoice_line_items']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.invoices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.invoices>['invoice_line_items']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.invoices>['invoice_line_items']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiInvoicesInvoiceIdInvoiceLineItemsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.invoices>['invoice_line_items']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api
          .invoices(params)
          .invoice_line_items.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiInvoicesInvoiceIdInvoiceLineItemsKey() {
  return ['api', '/api/invoices/{invoice_id}/invoice_line_items', 'POST'] as const
}

export function usePostApiInvoicesInvoiceIdInvoiceLineItems<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.invoices>['invoice_line_items']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.invoices>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.invoices>['invoice_line_items']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.invoices>['invoice_line_items']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.invoices>['invoice_line_items']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiInvoicesInvoiceIdInvoiceLineItemsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.invoices>['invoice_line_items']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.invoices>['invoice_line_items']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.invoices>['invoice_line_items']['post']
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
              ReturnType<typeof client.api.invoices>['invoice_line_items']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.invoices>['invoice_line_items']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api
          .invoices(params)
          .invoice_line_items.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiInvoicesInvoiceIdInvoiceLineItemsIdKey(
  params: Parameters<typeof client.api.invoices>[0],
  params2: Parameters<ReturnType<typeof client.api.invoices>['invoice_line_items']>[0],
) {
  return ['api', '/api/invoices/{invoice_id}/invoice_line_items/{id}', params, params2] as const
}

export function useGetApiInvoicesInvoiceIdInvoiceLineItemsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.invoices>['invoice_line_items']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.invoices>[0],
  params2: Parameters<ReturnType<typeof client.api.invoices>['invoice_line_items']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.invoices>['invoice_line_items']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.invoices>['invoice_line_items']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiInvoicesInvoiceIdInvoiceLineItemsIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.invoices>['invoice_line_items']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api
          .invoices(params)
          .invoice_line_items(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiInvoicesInvoiceIdInvoiceLineItemsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.invoices>['invoice_line_items']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.invoices>[0],
  params2: Parameters<ReturnType<typeof client.api.invoices>['invoice_line_items']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.invoices>['invoice_line_items']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.invoices>['invoice_line_items']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiInvoicesInvoiceIdInvoiceLineItemsIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.invoices>['invoice_line_items']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api
          .invoices(params)
          .invoice_line_items(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiInvoicesInvoiceIdInvoiceLineItemsIdKey() {
  return ['api', '/api/invoices/{invoice_id}/invoice_line_items/{id}', 'DELETE'] as const
}

export function useDeleteApiInvoicesInvoiceIdInvoiceLineItemsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.invoices>['invoice_line_items']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.invoices>[0],
  params2: Parameters<ReturnType<typeof client.api.invoices>['invoice_line_items']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.invoices>['invoice_line_items']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.invoices>['invoice_line_items']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.invoices>['invoice_line_items']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiInvoicesInvoiceIdInvoiceLineItemsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.invoices>['invoice_line_items']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.invoices>['invoice_line_items']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.invoices>['invoice_line_items']>['delete']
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
              ReturnType<ReturnType<typeof client.api.invoices>['invoice_line_items']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.invoices>['invoice_line_items']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api
          .invoices(params)
          .invoice_line_items(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiInvoicesInvoiceIdInvoiceLineItemsIdKey() {
  return ['api', '/api/invoices/{invoice_id}/invoice_line_items/{id}', 'PATCH'] as const
}

export function usePatchApiInvoicesInvoiceIdInvoiceLineItemsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.invoices>['invoice_line_items']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.invoices>[0],
  params2: Parameters<ReturnType<typeof client.api.invoices>['invoice_line_items']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.invoices>['invoice_line_items']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.invoices>['invoice_line_items']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.invoices>['invoice_line_items']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiInvoicesInvoiceIdInvoiceLineItemsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.invoices>['invoice_line_items']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.invoices>['invoice_line_items']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.invoices>['invoice_line_items']>['patch']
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
              ReturnType<ReturnType<typeof client.api.invoices>['invoice_line_items']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.invoices>['invoice_line_items']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api
          .invoices(params)
          .invoice_line_items(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiJournalEntriesKey(
  options: Parameters<typeof client.api.journal_entries.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/journal_entries', keyArgs] as const
}

export function useGetApiJournalEntries<
  TError = Exclude<Awaited<ReturnType<typeof client.api.journal_entries.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.journal_entries.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.journal_entries.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiJournalEntriesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.journal_entries.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.journal_entries.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiJournalEntries<
  TError = Exclude<Awaited<ReturnType<typeof client.api.journal_entries.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.journal_entries.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.journal_entries.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiJournalEntriesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.journal_entries.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.journal_entries.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiJournalEntriesIdKey(
  params: Parameters<typeof client.api.journal_entries>[0],
) {
  return ['api', '/api/journal_entries/{id}', params] as const
}

export function useGetApiJournalEntriesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.journal_entries>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.journal_entries>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.journal_entries>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.journal_entries>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiJournalEntriesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.journal_entries>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.journal_entries(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiJournalEntriesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.journal_entries>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.journal_entries>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.journal_entries>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.journal_entries>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiJournalEntriesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.journal_entries>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.journal_entries(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiJournalReportsKey(
  options?: Parameters<typeof client.api.journal_reports.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/journal_reports', keyArgs] as const
}

export function useGetApiJournalReports<
  TError = Exclude<Awaited<ReturnType<typeof client.api.journal_reports.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.journal_reports.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.journal_reports.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiJournalReportsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.journal_reports.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.journal_reports.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiJournalReports<
  TError = Exclude<Awaited<ReturnType<typeof client.api.journal_reports.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.journal_reports.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.journal_reports.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiJournalReportsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.journal_reports.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.journal_reports.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiJournalReportsIdKey(
  params: Parameters<typeof client.api.journal_reports>[0],
) {
  return ['api', '/api/journal_reports/{id}', params] as const
}

export function useGetApiJournalReportsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.journal_reports>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.journal_reports>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.journal_reports>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.journal_reports>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiJournalReportsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.journal_reports>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.journal_reports(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiJournalReportsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.journal_reports>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.journal_reports>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.journal_reports>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.journal_reports>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiJournalReportsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.journal_reports>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.journal_reports(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchApiJournalReportsIdKey() {
  return ['api', '/api/journal_reports/{id}', 'PATCH'] as const
}

export function usePatchApiJournalReportsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.journal_reports>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.journal_reports>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.journal_reports>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.journal_reports>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.journal_reports>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiJournalReportsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.journal_reports>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.journal_reports>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.journal_reports>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.journal_reports>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.journal_reports>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api
          .journal_reports(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiJournalSourcesKey(
  options?: Parameters<typeof client.api.journal_sources.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/journal_sources', keyArgs] as const
}

export function useGetApiJournalSources<
  TError = Exclude<Awaited<ReturnType<typeof client.api.journal_sources.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.journal_sources.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.journal_sources.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiJournalSourcesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.journal_sources.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.journal_sources.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiJournalSources<
  TError = Exclude<Awaited<ReturnType<typeof client.api.journal_sources.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.journal_sources.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.journal_sources.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiJournalSourcesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.journal_sources.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.journal_sources.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiJournalSourcesIdKey(
  params: Parameters<typeof client.api.journal_sources>[0],
) {
  return ['api', '/api/journal_sources/{id}', params] as const
}

export function useGetApiJournalSourcesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.journal_sources>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.journal_sources>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.journal_sources>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.journal_sources>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiJournalSourcesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.journal_sources>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.journal_sources(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiJournalSourcesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.journal_sources>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.journal_sources>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.journal_sources>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.journal_sources>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiJournalSourcesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.journal_sources>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.journal_sources(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiLedgerAccountBalanceMonitorsKey(
  options?: Parameters<typeof client.api.ledger_account_balance_monitors.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/ledger_account_balance_monitors', keyArgs] as const
}

export function useGetApiLedgerAccountBalanceMonitors<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.ledger_account_balance_monitors.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.ledger_account_balance_monitors.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.ledger_account_balance_monitors.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiLedgerAccountBalanceMonitorsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.ledger_account_balance_monitors.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.ledger_account_balance_monitors.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiLedgerAccountBalanceMonitors<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.ledger_account_balance_monitors.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.ledger_account_balance_monitors.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.ledger_account_balance_monitors.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiLedgerAccountBalanceMonitorsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.ledger_account_balance_monitors.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.ledger_account_balance_monitors.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiLedgerAccountBalanceMonitorsKey() {
  return ['api', '/api/ledger_account_balance_monitors', 'POST'] as const
}

export function usePostApiLedgerAccountBalanceMonitors<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.ledger_account_balance_monitors.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.ledger_account_balance_monitors.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.ledger_account_balance_monitors.post>[0]
      options?: Parameters<typeof client.api.ledger_account_balance_monitors.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiLedgerAccountBalanceMonitorsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.ledger_account_balance_monitors.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.ledger_account_balance_monitors.post>[0]
        options?: Parameters<typeof client.api.ledger_account_balance_monitors.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.ledger_account_balance_monitors.post>[0]
            options?: Parameters<typeof client.api.ledger_account_balance_monitors.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.ledger_account_balance_monitors.post(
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

export function getGetApiLedgerAccountBalanceMonitorsIdKey(
  params: Parameters<typeof client.api.ledger_account_balance_monitors>[0],
) {
  return ['api', '/api/ledger_account_balance_monitors/{id}', params] as const
}

export function useGetApiLedgerAccountBalanceMonitorsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.ledger_account_balance_monitors>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.ledger_account_balance_monitors>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.ledger_account_balance_monitors>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.ledger_account_balance_monitors>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiLedgerAccountBalanceMonitorsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.ledger_account_balance_monitors>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api
          .ledger_account_balance_monitors(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiLedgerAccountBalanceMonitorsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.ledger_account_balance_monitors>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.ledger_account_balance_monitors>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.ledger_account_balance_monitors>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.ledger_account_balance_monitors>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiLedgerAccountBalanceMonitorsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.ledger_account_balance_monitors>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api
          .ledger_account_balance_monitors(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiLedgerAccountBalanceMonitorsIdKey() {
  return ['api', '/api/ledger_account_balance_monitors/{id}', 'DELETE'] as const
}

export function useDeleteApiLedgerAccountBalanceMonitorsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.ledger_account_balance_monitors>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.ledger_account_balance_monitors>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.ledger_account_balance_monitors>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.ledger_account_balance_monitors>['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.ledger_account_balance_monitors>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiLedgerAccountBalanceMonitorsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.ledger_account_balance_monitors>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.ledger_account_balance_monitors>['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.ledger_account_balance_monitors>['delete']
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
              ReturnType<typeof client.api.ledger_account_balance_monitors>['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.ledger_account_balance_monitors>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api
          .ledger_account_balance_monitors(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiLedgerAccountBalanceMonitorsIdKey() {
  return ['api', '/api/ledger_account_balance_monitors/{id}', 'PATCH'] as const
}

export function usePatchApiLedgerAccountBalanceMonitorsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.ledger_account_balance_monitors>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.ledger_account_balance_monitors>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.ledger_account_balance_monitors>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.ledger_account_balance_monitors>['patch']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.ledger_account_balance_monitors>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiLedgerAccountBalanceMonitorsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.ledger_account_balance_monitors>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.ledger_account_balance_monitors>['patch']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.ledger_account_balance_monitors>['patch']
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
              ReturnType<typeof client.api.ledger_account_balance_monitors>['patch']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.ledger_account_balance_monitors>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api
          .ledger_account_balance_monitors(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiLedgerAccountCategoriesKey(
  options?: Parameters<typeof client.api.ledger_account_categories.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/ledger_account_categories', keyArgs] as const
}

export function useGetApiLedgerAccountCategories<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.ledger_account_categories.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.ledger_account_categories.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.ledger_account_categories.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiLedgerAccountCategoriesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.ledger_account_categories.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.ledger_account_categories.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiLedgerAccountCategories<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.ledger_account_categories.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.ledger_account_categories.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.ledger_account_categories.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiLedgerAccountCategoriesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.ledger_account_categories.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.ledger_account_categories.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiLedgerAccountCategoriesKey() {
  return ['api', '/api/ledger_account_categories', 'POST'] as const
}

export function usePostApiLedgerAccountCategories<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.ledger_account_categories.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.ledger_account_categories.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.ledger_account_categories.post>[0]
      options?: Parameters<typeof client.api.ledger_account_categories.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiLedgerAccountCategoriesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.ledger_account_categories.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.ledger_account_categories.post>[0]
        options?: Parameters<typeof client.api.ledger_account_categories.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.ledger_account_categories.post>[0]
            options?: Parameters<typeof client.api.ledger_account_categories.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.ledger_account_categories.post(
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

export function getGetApiLedgerAccountCategoriesIdKey(
  params: Parameters<typeof client.api.ledger_account_categories>[0],
  options?: Parameters<ReturnType<typeof client.api.ledger_account_categories>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/ledger_account_categories/{id}', params, keyArgs] as const
}

export function useGetApiLedgerAccountCategoriesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.ledger_account_categories>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.ledger_account_categories>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.ledger_account_categories>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.ledger_account_categories>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiLedgerAccountCategoriesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.ledger_account_categories>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api
          .ledger_account_categories(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiLedgerAccountCategoriesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.ledger_account_categories>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.ledger_account_categories>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.ledger_account_categories>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.ledger_account_categories>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiLedgerAccountCategoriesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.ledger_account_categories>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api
          .ledger_account_categories(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiLedgerAccountCategoriesIdKey() {
  return ['api', '/api/ledger_account_categories/{id}', 'DELETE'] as const
}

export function useDeleteApiLedgerAccountCategoriesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.ledger_account_categories>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.ledger_account_categories>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.ledger_account_categories>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.ledger_account_categories>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.ledger_account_categories>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiLedgerAccountCategoriesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.ledger_account_categories>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.ledger_account_categories>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.ledger_account_categories>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.ledger_account_categories>['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.ledger_account_categories>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api
          .ledger_account_categories(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiLedgerAccountCategoriesIdKey() {
  return ['api', '/api/ledger_account_categories/{id}', 'PATCH'] as const
}

export function usePatchApiLedgerAccountCategoriesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.ledger_account_categories>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.ledger_account_categories>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.ledger_account_categories>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.ledger_account_categories>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.ledger_account_categories>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiLedgerAccountCategoriesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.ledger_account_categories>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.ledger_account_categories>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.ledger_account_categories>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.ledger_account_categories>['patch']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.ledger_account_categories>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api
          .ledger_account_categories(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApiLedgerAccountCategoriesIdLedgerAccountCategoriesSubCategoryIdKey() {
  return [
    'api',
    '/api/ledger_account_categories/{id}/ledger_account_categories/{sub_category_id}',
    'PUT',
  ] as const
}

export function usePutApiLedgerAccountCategoriesIdLedgerAccountCategoriesSubCategoryId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.ledger_account_categories>['ledger_account_categories']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.ledger_account_categories>[0],
  params2: Parameters<
    ReturnType<typeof client.api.ledger_account_categories>['ledger_account_categories']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.ledger_account_categories>['ledger_account_categories']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.ledger_account_categories>['ledger_account_categories']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.ledger_account_categories>['ledger_account_categories']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPutApiLedgerAccountCategoriesIdLedgerAccountCategoriesSubCategoryIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.ledger_account_categories>['ledger_account_categories']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.ledger_account_categories>['ledger_account_categories']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.ledger_account_categories>['ledger_account_categories']
          >['put']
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
                ReturnType<typeof client.api.ledger_account_categories>['ledger_account_categories']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.ledger_account_categories>['ledger_account_categories']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api
          .ledger_account_categories(params)
          .ledger_account_categories(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiLedgerAccountCategoriesIdLedgerAccountCategoriesSubCategoryIdKey() {
  return [
    'api',
    '/api/ledger_account_categories/{id}/ledger_account_categories/{sub_category_id}',
    'DELETE',
  ] as const
}

export function useDeleteApiLedgerAccountCategoriesIdLedgerAccountCategoriesSubCategoryId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.ledger_account_categories>['ledger_account_categories']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.ledger_account_categories>[0],
  params2: Parameters<
    ReturnType<typeof client.api.ledger_account_categories>['ledger_account_categories']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.ledger_account_categories>['ledger_account_categories']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.ledger_account_categories>['ledger_account_categories']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.ledger_account_categories>['ledger_account_categories']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteApiLedgerAccountCategoriesIdLedgerAccountCategoriesSubCategoryIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.ledger_account_categories>['ledger_account_categories']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.ledger_account_categories>['ledger_account_categories']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.ledger_account_categories>['ledger_account_categories']
          >['delete']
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
                ReturnType<typeof client.api.ledger_account_categories>['ledger_account_categories']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.ledger_account_categories>['ledger_account_categories']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api
          .ledger_account_categories(params)
          .ledger_account_categories(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApiLedgerAccountCategoriesIdLedgerAccountsLedgerAccountIdKey() {
  return [
    'api',
    '/api/ledger_account_categories/{id}/ledger_accounts/{ledger_account_id}',
    'PUT',
  ] as const
}

export function usePutApiLedgerAccountCategoriesIdLedgerAccountsLedgerAccountId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.ledger_account_categories>['ledger_accounts']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.ledger_account_categories>[0],
  params2: Parameters<
    ReturnType<typeof client.api.ledger_account_categories>['ledger_accounts']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.ledger_account_categories>['ledger_accounts']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.ledger_account_categories>['ledger_accounts']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.ledger_account_categories>['ledger_accounts']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiLedgerAccountCategoriesIdLedgerAccountsLedgerAccountIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.ledger_account_categories>['ledger_accounts']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.ledger_account_categories>['ledger_accounts']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.ledger_account_categories>['ledger_accounts']
          >['put']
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
                ReturnType<typeof client.api.ledger_account_categories>['ledger_accounts']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.ledger_account_categories>['ledger_accounts']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api
          .ledger_account_categories(params)
          .ledger_accounts(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiLedgerAccountCategoriesIdLedgerAccountsLedgerAccountIdKey() {
  return [
    'api',
    '/api/ledger_account_categories/{id}/ledger_accounts/{ledger_account_id}',
    'DELETE',
  ] as const
}

export function useDeleteApiLedgerAccountCategoriesIdLedgerAccountsLedgerAccountId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.ledger_account_categories>['ledger_accounts']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.ledger_account_categories>[0],
  params2: Parameters<
    ReturnType<typeof client.api.ledger_account_categories>['ledger_accounts']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.ledger_account_categories>['ledger_accounts']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.ledger_account_categories>['ledger_accounts']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.ledger_account_categories>['ledger_accounts']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteApiLedgerAccountCategoriesIdLedgerAccountsLedgerAccountIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.ledger_account_categories>['ledger_accounts']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.ledger_account_categories>['ledger_accounts']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.ledger_account_categories>['ledger_accounts']
          >['delete']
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
                ReturnType<typeof client.api.ledger_account_categories>['ledger_accounts']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.ledger_account_categories>['ledger_accounts']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api
          .ledger_account_categories(params)
          .ledger_accounts(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiLedgerAccountSettlementsKey(
  options?: Parameters<typeof client.api.ledger_account_settlements.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/ledger_account_settlements', keyArgs] as const
}

export function useGetApiLedgerAccountSettlements<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.ledger_account_settlements.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.ledger_account_settlements.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.ledger_account_settlements.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiLedgerAccountSettlementsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.ledger_account_settlements.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.ledger_account_settlements.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiLedgerAccountSettlements<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.ledger_account_settlements.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.ledger_account_settlements.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.ledger_account_settlements.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiLedgerAccountSettlementsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.ledger_account_settlements.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.ledger_account_settlements.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiLedgerAccountSettlementsKey() {
  return ['api', '/api/ledger_account_settlements', 'POST'] as const
}

export function usePostApiLedgerAccountSettlements<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.ledger_account_settlements.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.ledger_account_settlements.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.ledger_account_settlements.post>[0]
      options?: Parameters<typeof client.api.ledger_account_settlements.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiLedgerAccountSettlementsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.ledger_account_settlements.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.ledger_account_settlements.post>[0]
        options?: Parameters<typeof client.api.ledger_account_settlements.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.ledger_account_settlements.post>[0]
            options?: Parameters<typeof client.api.ledger_account_settlements.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.ledger_account_settlements.post(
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

export function getGetApiLedgerAccountSettlementsIdKey(
  params: Parameters<typeof client.api.ledger_account_settlements>[0],
) {
  return ['api', '/api/ledger_account_settlements/{id}', params] as const
}

export function useGetApiLedgerAccountSettlementsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.ledger_account_settlements>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.ledger_account_settlements>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.ledger_account_settlements>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.ledger_account_settlements>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiLedgerAccountSettlementsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.ledger_account_settlements>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api
          .ledger_account_settlements(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiLedgerAccountSettlementsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.ledger_account_settlements>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.ledger_account_settlements>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.ledger_account_settlements>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.ledger_account_settlements>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiLedgerAccountSettlementsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.ledger_account_settlements>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api
          .ledger_account_settlements(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchApiLedgerAccountSettlementsIdKey() {
  return ['api', '/api/ledger_account_settlements/{id}', 'PATCH'] as const
}

export function usePatchApiLedgerAccountSettlementsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.ledger_account_settlements>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.ledger_account_settlements>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.ledger_account_settlements>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.ledger_account_settlements>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.ledger_account_settlements>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiLedgerAccountSettlementsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.ledger_account_settlements>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.ledger_account_settlements>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.ledger_account_settlements>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.ledger_account_settlements>['patch']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.ledger_account_settlements>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api
          .ledger_account_settlements(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiLedgerAccountSettlementsIdLedgerEntriesKey() {
  return ['api', '/api/ledger_account_settlements/{id}/ledger_entries', 'DELETE'] as const
}

export function useDeleteApiLedgerAccountSettlementsIdLedgerEntries<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.ledger_account_settlements>['ledger_entries']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.ledger_account_settlements>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.ledger_account_settlements>['ledger_entries']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.ledger_account_settlements>['ledger_entries']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.ledger_account_settlements>['ledger_entries']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiLedgerAccountSettlementsIdLedgerEntriesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.ledger_account_settlements>['ledger_entries']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.ledger_account_settlements>['ledger_entries']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.ledger_account_settlements>['ledger_entries']['delete']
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
              ReturnType<typeof client.api.ledger_account_settlements>['ledger_entries']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.ledger_account_settlements>['ledger_entries']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api
          .ledger_account_settlements(params)
          .ledger_entries.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiLedgerAccountSettlementsIdLedgerEntriesKey() {
  return ['api', '/api/ledger_account_settlements/{id}/ledger_entries', 'PATCH'] as const
}

export function usePatchApiLedgerAccountSettlementsIdLedgerEntries<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.ledger_account_settlements>['ledger_entries']['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.ledger_account_settlements>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.ledger_account_settlements>['ledger_entries']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.ledger_account_settlements>['ledger_entries']['patch']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.ledger_account_settlements>['ledger_entries']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiLedgerAccountSettlementsIdLedgerEntriesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.ledger_account_settlements>['ledger_entries']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.ledger_account_settlements>['ledger_entries']['patch']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.ledger_account_settlements>['ledger_entries']['patch']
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
              ReturnType<typeof client.api.ledger_account_settlements>['ledger_entries']['patch']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.ledger_account_settlements>['ledger_entries']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api
          .ledger_account_settlements(params)
          .ledger_entries.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiLedgerAccountStatementsKey() {
  return ['api', '/api/ledger_account_statements', 'POST'] as const
}

export function usePostApiLedgerAccountStatements<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.ledger_account_statements.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.ledger_account_statements.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.ledger_account_statements.post>[0]
      options?: Parameters<typeof client.api.ledger_account_statements.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiLedgerAccountStatementsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.ledger_account_statements.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.ledger_account_statements.post>[0]
        options?: Parameters<typeof client.api.ledger_account_statements.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.ledger_account_statements.post>[0]
            options?: Parameters<typeof client.api.ledger_account_statements.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.ledger_account_statements.post(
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

export function getGetApiLedgerAccountStatementsIdKey(
  params: Parameters<typeof client.api.ledger_account_statements>[0],
) {
  return ['api', '/api/ledger_account_statements/{id}', params] as const
}

export function useGetApiLedgerAccountStatementsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.ledger_account_statements>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.ledger_account_statements>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.ledger_account_statements>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.ledger_account_statements>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiLedgerAccountStatementsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.ledger_account_statements>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api
          .ledger_account_statements(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiLedgerAccountStatementsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.ledger_account_statements>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.ledger_account_statements>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.ledger_account_statements>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.ledger_account_statements>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiLedgerAccountStatementsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.ledger_account_statements>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api
          .ledger_account_statements(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiLedgerAccountsKey(
  options?: Parameters<typeof client.api.ledger_accounts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/ledger_accounts', keyArgs] as const
}

export function useGetApiLedgerAccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.api.ledger_accounts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.ledger_accounts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.ledger_accounts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiLedgerAccountsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.ledger_accounts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.ledger_accounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiLedgerAccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.api.ledger_accounts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.ledger_accounts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.ledger_accounts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiLedgerAccountsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.ledger_accounts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.ledger_accounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiLedgerAccountsKey() {
  return ['api', '/api/ledger_accounts', 'POST'] as const
}

export function usePostApiLedgerAccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.api.ledger_accounts.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.ledger_accounts.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.ledger_accounts.post>[0]
      options?: Parameters<typeof client.api.ledger_accounts.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiLedgerAccountsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.ledger_accounts.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.ledger_accounts.post>[0]
        options?: Parameters<typeof client.api.ledger_accounts.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.ledger_accounts.post>[0]
            options?: Parameters<typeof client.api.ledger_accounts.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.ledger_accounts.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiLedgerAccountsIdKey(
  params: Parameters<typeof client.api.ledger_accounts>[0],
  options?: Parameters<ReturnType<typeof client.api.ledger_accounts>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/ledger_accounts/{id}', params, keyArgs] as const
}

export function useGetApiLedgerAccountsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.ledger_accounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.ledger_accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.ledger_accounts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.ledger_accounts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiLedgerAccountsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.ledger_accounts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.ledger_accounts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiLedgerAccountsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.ledger_accounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.ledger_accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.ledger_accounts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.ledger_accounts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiLedgerAccountsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.ledger_accounts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.ledger_accounts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiLedgerAccountsIdKey() {
  return ['api', '/api/ledger_accounts/{id}', 'DELETE'] as const
}

export function useDeleteApiLedgerAccountsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.ledger_accounts>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.ledger_accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.ledger_accounts>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.ledger_accounts>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.ledger_accounts>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiLedgerAccountsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.ledger_accounts>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.ledger_accounts>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.ledger_accounts>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.ledger_accounts>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.ledger_accounts>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api
          .ledger_accounts(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiLedgerAccountsIdKey() {
  return ['api', '/api/ledger_accounts/{id}', 'PATCH'] as const
}

export function usePatchApiLedgerAccountsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.ledger_accounts>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.ledger_accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.ledger_accounts>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.ledger_accounts>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.ledger_accounts>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiLedgerAccountsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.ledger_accounts>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.ledger_accounts>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.ledger_accounts>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.ledger_accounts>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.ledger_accounts>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api
          .ledger_accounts(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiLedgerEntriesKey(
  options?: Parameters<typeof client.api.ledger_entries.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/ledger_entries', keyArgs] as const
}

export function useGetApiLedgerEntries<
  TError = Exclude<Awaited<ReturnType<typeof client.api.ledger_entries.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.ledger_entries.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.ledger_entries.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiLedgerEntriesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.ledger_entries.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.ledger_entries.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiLedgerEntries<
  TError = Exclude<Awaited<ReturnType<typeof client.api.ledger_entries.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.ledger_entries.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.ledger_entries.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiLedgerEntriesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.ledger_entries.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.ledger_entries.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiLedgerEntriesIdKey(
  params: Parameters<typeof client.api.ledger_entries>[0],
  options?: Parameters<ReturnType<typeof client.api.ledger_entries>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/ledger_entries/{id}', params, keyArgs] as const
}

export function useGetApiLedgerEntriesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.ledger_entries>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.ledger_entries>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.ledger_entries>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.ledger_entries>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiLedgerEntriesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.ledger_entries>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.ledger_entries(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiLedgerEntriesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.ledger_entries>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.ledger_entries>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.ledger_entries>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.ledger_entries>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiLedgerEntriesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.ledger_entries>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.ledger_entries(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchApiLedgerEntriesIdKey() {
  return ['api', '/api/ledger_entries/{id}', 'PATCH'] as const
}

export function usePatchApiLedgerEntriesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.ledger_entries>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.ledger_entries>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.ledger_entries>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.ledger_entries>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.ledger_entries>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiLedgerEntriesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.ledger_entries>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.ledger_entries>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.ledger_entries>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.ledger_entries>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.ledger_entries>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.ledger_entries(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiLedgerTransactionVersionsKey(
  options?: Parameters<typeof client.api.ledger_transaction_versions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/ledger_transaction_versions', keyArgs] as const
}

export function useGetApiLedgerTransactionVersions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.ledger_transaction_versions.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.ledger_transaction_versions.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.ledger_transaction_versions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiLedgerTransactionVersionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.ledger_transaction_versions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.ledger_transaction_versions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiLedgerTransactionVersions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.ledger_transaction_versions.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.ledger_transaction_versions.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.ledger_transaction_versions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiLedgerTransactionVersionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.ledger_transaction_versions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.ledger_transaction_versions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiLedgerTransactionsKey(
  options?: Parameters<typeof client.api.ledger_transactions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/ledger_transactions', keyArgs] as const
}

export function useGetApiLedgerTransactions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.ledger_transactions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.ledger_transactions.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.ledger_transactions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiLedgerTransactionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.ledger_transactions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.ledger_transactions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiLedgerTransactions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.ledger_transactions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.ledger_transactions.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.ledger_transactions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiLedgerTransactionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.ledger_transactions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.ledger_transactions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiLedgerTransactionsKey() {
  return ['api', '/api/ledger_transactions', 'POST'] as const
}

export function usePostApiLedgerTransactions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.ledger_transactions.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.ledger_transactions.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.ledger_transactions.post>[0]
      options?: Parameters<typeof client.api.ledger_transactions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiLedgerTransactionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.ledger_transactions.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.ledger_transactions.post>[0]
        options?: Parameters<typeof client.api.ledger_transactions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.ledger_transactions.post>[0]
            options?: Parameters<typeof client.api.ledger_transactions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.ledger_transactions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiLedgerTransactionsIdKey(
  params: Parameters<typeof client.api.ledger_transactions>[0],
) {
  return ['api', '/api/ledger_transactions/{id}', params] as const
}

export function useGetApiLedgerTransactionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.ledger_transactions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.ledger_transactions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.ledger_transactions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.ledger_transactions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiLedgerTransactionsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.ledger_transactions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.ledger_transactions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiLedgerTransactionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.ledger_transactions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.ledger_transactions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.ledger_transactions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.ledger_transactions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiLedgerTransactionsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.ledger_transactions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.ledger_transactions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchApiLedgerTransactionsIdKey() {
  return ['api', '/api/ledger_transactions/{id}', 'PATCH'] as const
}

export function usePatchApiLedgerTransactionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.ledger_transactions>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.ledger_transactions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.ledger_transactions>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.ledger_transactions>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.ledger_transactions>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiLedgerTransactionsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.ledger_transactions>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.ledger_transactions>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.ledger_transactions>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.ledger_transactions>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.ledger_transactions>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api
          .ledger_transactions(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiLedgerTransactionsIdPartialPostKey() {
  return ['api', '/api/ledger_transactions/{id}/partial_post', 'POST'] as const
}

export function usePostApiLedgerTransactionsIdPartialPost<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.ledger_transactions>['partial_post']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.ledger_transactions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.ledger_transactions>['partial_post']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.ledger_transactions>['partial_post']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.ledger_transactions>['partial_post']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiLedgerTransactionsIdPartialPostKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.ledger_transactions>['partial_post']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.ledger_transactions>['partial_post']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.ledger_transactions>['partial_post']['post']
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
              ReturnType<typeof client.api.ledger_transactions>['partial_post']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.ledger_transactions>['partial_post']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api
          .ledger_transactions(params)
          .partial_post.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiLedgerTransactionsIdReversalKey() {
  return ['api', '/api/ledger_transactions/{id}/reversal', 'POST'] as const
}

export function usePostApiLedgerTransactionsIdReversal<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.ledger_transactions>['reversal']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.ledger_transactions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.ledger_transactions>['reversal']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.ledger_transactions>['reversal']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.ledger_transactions>['reversal']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiLedgerTransactionsIdReversalKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.ledger_transactions>['reversal']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.ledger_transactions>['reversal']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.ledger_transactions>['reversal']['post']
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
              ReturnType<typeof client.api.ledger_transactions>['reversal']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.ledger_transactions>['reversal']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api
          .ledger_transactions(params)
          .reversal.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiLedgerTransactionsIdVersionsKey(
  params: Parameters<typeof client.api.ledger_transactions>[0],
  options?: Parameters<ReturnType<typeof client.api.ledger_transactions>['versions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/ledger_transactions/{id}/versions', params, keyArgs] as const
}

export function useGetApiLedgerTransactionsIdVersions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.ledger_transactions>['versions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.ledger_transactions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.ledger_transactions>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.ledger_transactions>['versions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiLedgerTransactionsIdVersionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.ledger_transactions>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api
          .ledger_transactions(params)
          .versions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiLedgerTransactionsIdVersions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.ledger_transactions>['versions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.ledger_transactions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.ledger_transactions>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.ledger_transactions>['versions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiLedgerTransactionsIdVersionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.ledger_transactions>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api
          .ledger_transactions(params)
          .versions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiLedgersKey(options?: Parameters<typeof client.api.ledgers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/ledgers', keyArgs] as const
}

export function useGetApiLedgers<
  TError = Exclude<Awaited<ReturnType<typeof client.api.ledgers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.ledgers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.ledgers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiLedgersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.ledgers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.ledgers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiLedgers<
  TError = Exclude<Awaited<ReturnType<typeof client.api.ledgers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.ledgers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.ledgers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiLedgersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.ledgers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.ledgers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiLedgersKey() {
  return ['api', '/api/ledgers', 'POST'] as const
}

export function usePostApiLedgers<
  TError = Exclude<Awaited<ReturnType<typeof client.api.ledgers.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.ledgers.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.ledgers.post>[0]
      options?: Parameters<typeof client.api.ledgers.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiLedgersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.ledgers.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.ledgers.post>[0]
        options?: Parameters<typeof client.api.ledgers.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.ledgers.post>[0]
            options?: Parameters<typeof client.api.ledgers.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.ledgers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiLedgersIdKey(params: Parameters<typeof client.api.ledgers>[0]) {
  return ['api', '/api/ledgers/{id}', params] as const
}

export function useGetApiLedgersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.ledgers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.ledgers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.ledgers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.ledgers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiLedgersIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.ledgers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.ledgers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiLedgersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.ledgers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.ledgers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.ledgers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.ledgers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiLedgersIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.ledgers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.ledgers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiLedgersIdKey() {
  return ['api', '/api/ledgers/{id}', 'DELETE'] as const
}

export function useDeleteApiLedgersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.ledgers>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.ledgers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.ledgers>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.ledgers>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.ledgers>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiLedgersIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.ledgers>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.ledgers>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.ledgers>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.ledgers>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.ledgers>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.ledgers(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiLedgersIdKey() {
  return ['api', '/api/ledgers/{id}', 'PATCH'] as const
}

export function usePatchApiLedgersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.ledgers>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.ledgers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.ledgers>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.ledgers>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.ledgers>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiLedgersIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.ledgers>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.ledgers>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.ledgers>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.ledgers>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.ledgers>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.ledgers(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiLegalEntitiesKey(
  options?: Parameters<typeof client.api.legal_entities.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/legal_entities', keyArgs] as const
}

export function useGetApiLegalEntities<
  TError = Exclude<Awaited<ReturnType<typeof client.api.legal_entities.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.legal_entities.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.legal_entities.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiLegalEntitiesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.legal_entities.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.legal_entities.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiLegalEntities<
  TError = Exclude<Awaited<ReturnType<typeof client.api.legal_entities.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.legal_entities.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.legal_entities.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiLegalEntitiesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.legal_entities.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.legal_entities.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiLegalEntitiesKey() {
  return ['api', '/api/legal_entities', 'POST'] as const
}

export function usePostApiLegalEntities<
  TError = Exclude<Awaited<ReturnType<typeof client.api.legal_entities.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.legal_entities.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.legal_entities.post>[0]
      options?: Parameters<typeof client.api.legal_entities.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiLegalEntitiesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.legal_entities.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.legal_entities.post>[0]
        options?: Parameters<typeof client.api.legal_entities.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.legal_entities.post>[0]
            options?: Parameters<typeof client.api.legal_entities.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.legal_entities.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiLegalEntitiesIdKey(
  params: Parameters<typeof client.api.legal_entities>[0],
) {
  return ['api', '/api/legal_entities/{id}', params] as const
}

export function useGetApiLegalEntitiesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.legal_entities>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.legal_entities>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.legal_entities>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.legal_entities>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiLegalEntitiesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.legal_entities>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.legal_entities(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiLegalEntitiesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.legal_entities>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.legal_entities>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.legal_entities>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.legal_entities>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiLegalEntitiesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.legal_entities>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.legal_entities(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchApiLegalEntitiesIdKey() {
  return ['api', '/api/legal_entities/{id}', 'PATCH'] as const
}

export function usePatchApiLegalEntitiesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.legal_entities>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.legal_entities>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.legal_entities>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.legal_entities>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.legal_entities>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiLegalEntitiesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.legal_entities>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.legal_entities>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.legal_entities>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.legal_entities>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.legal_entities>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.legal_entities(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiLegalEntityAssociationsKey() {
  return ['api', '/api/legal_entity_associations', 'POST'] as const
}

export function usePostApiLegalEntityAssociations<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.legal_entity_associations.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.legal_entity_associations.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.legal_entity_associations.post>[0]
      options?: Parameters<typeof client.api.legal_entity_associations.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiLegalEntityAssociationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.legal_entity_associations.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.legal_entity_associations.post>[0]
        options?: Parameters<typeof client.api.legal_entity_associations.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.legal_entity_associations.post>[0]
            options?: Parameters<typeof client.api.legal_entity_associations.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.legal_entity_associations.post(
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

export function getDeleteApiLegalEntityAssociationsIdKey() {
  return ['api', '/api/legal_entity_associations/{id}', 'DELETE'] as const
}

export function useDeleteApiLegalEntityAssociationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.legal_entity_associations>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.legal_entity_associations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.legal_entity_associations>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.legal_entity_associations>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.legal_entity_associations>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiLegalEntityAssociationsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.legal_entity_associations>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.legal_entity_associations>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.legal_entity_associations>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.legal_entity_associations>['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.legal_entity_associations>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api
          .legal_entity_associations(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiPaymentActionsKey(
  options?: Parameters<typeof client.api.payment_actions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/payment_actions', keyArgs] as const
}

export function useGetApiPaymentActions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.payment_actions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.payment_actions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.payment_actions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPaymentActionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.payment_actions.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.payment_actions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPaymentActions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.payment_actions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.payment_actions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.payment_actions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPaymentActionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.payment_actions.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.payment_actions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiPaymentActionsKey() {
  return ['api', '/api/payment_actions', 'POST'] as const
}

export function usePostApiPaymentActions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.payment_actions.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.payment_actions.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.payment_actions.post>[0]
      options?: Parameters<typeof client.api.payment_actions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiPaymentActionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.payment_actions.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.payment_actions.post>[0]
        options?: Parameters<typeof client.api.payment_actions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.payment_actions.post>[0]
            options?: Parameters<typeof client.api.payment_actions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.payment_actions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiPaymentActionsIdKey(
  params: Parameters<typeof client.api.payment_actions>[0],
) {
  return ['api', '/api/payment_actions/{id}', params] as const
}

export function useGetApiPaymentActionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.payment_actions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.payment_actions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.payment_actions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.payment_actions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPaymentActionsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.payment_actions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.payment_actions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPaymentActionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.payment_actions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.payment_actions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.payment_actions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.payment_actions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPaymentActionsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.payment_actions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.payment_actions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchApiPaymentActionsIdKey() {
  return ['api', '/api/payment_actions/{id}', 'PATCH'] as const
}

export function usePatchApiPaymentActionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.payment_actions>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.payment_actions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.payment_actions>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.payment_actions>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.payment_actions>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiPaymentActionsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.payment_actions>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.payment_actions>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.payment_actions>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.payment_actions>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.payment_actions>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api
          .payment_actions(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiPaymentFlowsKey(
  options?: Parameters<typeof client.api.payment_flows.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/payment_flows', keyArgs] as const
}

export function useGetApiPaymentFlows<
  TError = Exclude<Awaited<ReturnType<typeof client.api.payment_flows.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.payment_flows.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.payment_flows.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPaymentFlowsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.payment_flows.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.payment_flows.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPaymentFlows<
  TError = Exclude<Awaited<ReturnType<typeof client.api.payment_flows.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.payment_flows.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.payment_flows.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPaymentFlowsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.payment_flows.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.payment_flows.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiPaymentFlowsKey() {
  return ['api', '/api/payment_flows', 'POST'] as const
}

export function usePostApiPaymentFlows<
  TError = Exclude<Awaited<ReturnType<typeof client.api.payment_flows.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.payment_flows.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.payment_flows.post>[0]
      options?: Parameters<typeof client.api.payment_flows.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiPaymentFlowsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.payment_flows.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.payment_flows.post>[0]
        options?: Parameters<typeof client.api.payment_flows.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.payment_flows.post>[0]
            options?: Parameters<typeof client.api.payment_flows.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.payment_flows.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiPaymentFlowsIdKey(params: Parameters<typeof client.api.payment_flows>[0]) {
  return ['api', '/api/payment_flows/{id}', params] as const
}

export function useGetApiPaymentFlowsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.payment_flows>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.payment_flows>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.payment_flows>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.payment_flows>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPaymentFlowsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.payment_flows>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.payment_flows(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPaymentFlowsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.payment_flows>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.payment_flows>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.payment_flows>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.payment_flows>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPaymentFlowsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.payment_flows>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.payment_flows(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchApiPaymentFlowsIdKey() {
  return ['api', '/api/payment_flows/{id}', 'PATCH'] as const
}

export function usePatchApiPaymentFlowsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.payment_flows>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.payment_flows>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.payment_flows>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.payment_flows>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.payment_flows>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiPaymentFlowsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.payment_flows>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.payment_flows>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.payment_flows>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.payment_flows>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.payment_flows>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.payment_flows(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiPaymentOrdersKey(
  options?: Parameters<typeof client.api.payment_orders.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/payment_orders', keyArgs] as const
}

export function useGetApiPaymentOrders<
  TError = Exclude<Awaited<ReturnType<typeof client.api.payment_orders.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.payment_orders.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.payment_orders.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPaymentOrdersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.payment_orders.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.payment_orders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPaymentOrders<
  TError = Exclude<Awaited<ReturnType<typeof client.api.payment_orders.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.payment_orders.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.payment_orders.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPaymentOrdersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.payment_orders.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.payment_orders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiPaymentOrdersKey() {
  return ['api', '/api/payment_orders', 'POST'] as const
}

export function usePostApiPaymentOrders<
  TError = Exclude<Awaited<ReturnType<typeof client.api.payment_orders.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.payment_orders.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.payment_orders.post>[0]
      options?: Parameters<typeof client.api.payment_orders.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiPaymentOrdersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.payment_orders.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.payment_orders.post>[0]
        options?: Parameters<typeof client.api.payment_orders.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.payment_orders.post>[0]
            options?: Parameters<typeof client.api.payment_orders.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.payment_orders.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiPaymentOrdersCreateAsyncKey() {
  return ['api', '/api/payment_orders/create_async', 'POST'] as const
}

export function usePostApiPaymentOrdersCreateAsync<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.payment_orders.create_async.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.payment_orders.create_async.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.payment_orders.create_async.post>[0]
      options?: Parameters<typeof client.api.payment_orders.create_async.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiPaymentOrdersCreateAsyncKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.payment_orders.create_async.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.payment_orders.create_async.post>[0]
        options?: Parameters<typeof client.api.payment_orders.create_async.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.payment_orders.create_async.post>[0]
            options?: Parameters<typeof client.api.payment_orders.create_async.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.payment_orders.create_async.post(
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

export function getGetApiPaymentOrdersIdKey(
  params: Parameters<typeof client.api.payment_orders>[0],
) {
  return ['api', '/api/payment_orders/{id}', params] as const
}

export function useGetApiPaymentOrdersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.payment_orders>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.payment_orders>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.payment_orders>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.payment_orders>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPaymentOrdersIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.payment_orders>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.payment_orders(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPaymentOrdersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.payment_orders>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.payment_orders>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.payment_orders>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.payment_orders>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPaymentOrdersIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.payment_orders>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.payment_orders(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchApiPaymentOrdersIdKey() {
  return ['api', '/api/payment_orders/{id}', 'PATCH'] as const
}

export function usePatchApiPaymentOrdersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.payment_orders>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.payment_orders>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.payment_orders>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.payment_orders>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.payment_orders>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiPaymentOrdersIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.payment_orders>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.payment_orders>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.payment_orders>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.payment_orders>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.payment_orders>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.payment_orders(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiPaymentOrdersPaymentOrderIdReversalsKey(
  params: Parameters<typeof client.api.payment_orders>[0],
  options?: Parameters<ReturnType<typeof client.api.payment_orders>['reversals']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/payment_orders/{payment_order_id}/reversals', params, keyArgs] as const
}

export function useGetApiPaymentOrdersPaymentOrderIdReversals<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.payment_orders>['reversals']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.payment_orders>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.payment_orders>['reversals']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.payment_orders>['reversals']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPaymentOrdersPaymentOrderIdReversalsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.payment_orders>['reversals']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.payment_orders(params).reversals.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPaymentOrdersPaymentOrderIdReversals<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.payment_orders>['reversals']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.payment_orders>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.payment_orders>['reversals']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.payment_orders>['reversals']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPaymentOrdersPaymentOrderIdReversalsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.payment_orders>['reversals']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.payment_orders(params).reversals.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiPaymentOrdersPaymentOrderIdReversalsKey() {
  return ['api', '/api/payment_orders/{payment_order_id}/reversals', 'POST'] as const
}

export function usePostApiPaymentOrdersPaymentOrderIdReversals<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.payment_orders>['reversals']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.payment_orders>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.payment_orders>['reversals']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.payment_orders>['reversals']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.payment_orders>['reversals']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiPaymentOrdersPaymentOrderIdReversalsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.payment_orders>['reversals']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.payment_orders>['reversals']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.payment_orders>['reversals']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.payment_orders>['reversals']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.payment_orders>['reversals']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api
          .payment_orders(params)
          .reversals.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiPaymentOrdersPaymentOrderIdReversalsReversalIdKey(
  params: Parameters<typeof client.api.payment_orders>[0],
  params2: Parameters<ReturnType<typeof client.api.payment_orders>['reversals']>[0],
) {
  return [
    'api',
    '/api/payment_orders/{payment_order_id}/reversals/{reversal_id}',
    params,
    params2,
  ] as const
}

export function useGetApiPaymentOrdersPaymentOrderIdReversalsReversalId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.payment_orders>['reversals']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.payment_orders>[0],
  params2: Parameters<ReturnType<typeof client.api.payment_orders>['reversals']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.payment_orders>['reversals']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.payment_orders>['reversals']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPaymentOrdersPaymentOrderIdReversalsReversalIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.payment_orders>['reversals']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api
          .payment_orders(params)
          .reversals(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPaymentOrdersPaymentOrderIdReversalsReversalId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.payment_orders>['reversals']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.payment_orders>[0],
  params2: Parameters<ReturnType<typeof client.api.payment_orders>['reversals']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.payment_orders>['reversals']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.payment_orders>['reversals']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPaymentOrdersPaymentOrderIdReversalsReversalIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.payment_orders>['reversals']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api
          .payment_orders(params)
          .reversals(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiPaymentReferencesKey(
  options?: Parameters<typeof client.api.payment_references.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/payment_references', keyArgs] as const
}

export function useGetApiPaymentReferences<
  TError = Exclude<Awaited<ReturnType<typeof client.api.payment_references.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.payment_references.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.payment_references.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPaymentReferencesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.payment_references.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.payment_references.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPaymentReferences<
  TError = Exclude<Awaited<ReturnType<typeof client.api.payment_references.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.payment_references.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.payment_references.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPaymentReferencesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.payment_references.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.payment_references.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiPaymentReferencesIdKey(
  params: Parameters<typeof client.api.payment_references>[0],
) {
  return ['api', '/api/payment_references/{id}', params] as const
}

export function useGetApiPaymentReferencesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.payment_references>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.payment_references>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.payment_references>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.payment_references>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPaymentReferencesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.payment_references>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.payment_references(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPaymentReferencesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.payment_references>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.payment_references>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.payment_references>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.payment_references>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPaymentReferencesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.payment_references>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.payment_references(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiPingKey() {
  return ['api', '/api/ping'] as const
}

export function useGetApiPing<
  TError = Exclude<Awaited<ReturnType<typeof client.api.ping.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.ping.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.ping.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiPingKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.ping.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.ping.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPing<
  TError = Exclude<Awaited<ReturnType<typeof client.api.ping.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.ping.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.ping.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiPingKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.ping.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.ping.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiReturnsKey(options?: Parameters<typeof client.api.returns.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/returns', keyArgs] as const
}

export function useGetApiReturns<
  TError = Exclude<Awaited<ReturnType<typeof client.api.returns.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.returns.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.returns.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiReturnsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.returns.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.returns.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiReturns<
  TError = Exclude<Awaited<ReturnType<typeof client.api.returns.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.returns.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.returns.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiReturnsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.returns.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.returns.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiReturnsKey() {
  return ['api', '/api/returns', 'POST'] as const
}

export function usePostApiReturns<
  TError = Exclude<Awaited<ReturnType<typeof client.api.returns.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.returns.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.returns.post>[0]
      options?: Parameters<typeof client.api.returns.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiReturnsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.returns.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.returns.post>[0]
        options?: Parameters<typeof client.api.returns.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.returns.post>[0]
            options?: Parameters<typeof client.api.returns.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.returns.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiReturnsIdKey(params: Parameters<typeof client.api.returns>[0]) {
  return ['api', '/api/returns/{id}', params] as const
}

export function useGetApiReturnsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.returns>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.returns>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.returns>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.returns>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiReturnsIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.returns>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.returns(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiReturnsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.returns>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.returns>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.returns>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.returns>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiReturnsIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.returns>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.returns(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchApiSimulationsCasesIdResolveKey() {
  return ['api', '/api/simulations/cases/{id}/resolve', 'PATCH'] as const
}

export function usePatchApiSimulationsCasesIdResolve<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.simulations.cases>['resolve']['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.simulations.cases>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.simulations.cases>['resolve']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.simulations.cases>['resolve']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.simulations.cases>['resolve']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiSimulationsCasesIdResolveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.simulations.cases>['resolve']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.simulations.cases>['resolve']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.simulations.cases>['resolve']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.simulations.cases>['resolve']['patch']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.simulations.cases>['resolve']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.simulations
          .cases(params)
          .resolve.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiSimulationsIncomingPaymentDetailsCreateAsyncKey() {
  return ['api', '/api/simulations/incoming_payment_details/create_async', 'POST'] as const
}

export function usePostApiSimulationsIncomingPaymentDetailsCreateAsync<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.api.simulations.incoming_payment_details.create_async.post>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.simulations.incoming_payment_details.create_async.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.simulations.incoming_payment_details.create_async.post>[0]
      options?: Parameters<
        typeof client.api.simulations.incoming_payment_details.create_async.post
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiSimulationsIncomingPaymentDetailsCreateAsyncKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<typeof client.api.simulations.incoming_payment_details.create_async.post>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          typeof client.api.simulations.incoming_payment_details.create_async.post
        >[0]
        options?: Parameters<
          typeof client.api.simulations.incoming_payment_details.create_async.post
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
              typeof client.api.simulations.incoming_payment_details.create_async.post
            >[0]
            options?: Parameters<
              typeof client.api.simulations.incoming_payment_details.create_async.post
            >[1]
          }
        },
      ) => {
        const { data, error } =
          await client.api.simulations.incoming_payment_details.create_async.post(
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

export function getPatchApiSimulationsLegalEntitiesIdUpdateStatusKey() {
  return ['api', '/api/simulations/legal_entities/{id}/update_status', 'PATCH'] as const
}

export function usePatchApiSimulationsLegalEntitiesIdUpdateStatus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.simulations.legal_entities>['update_status']['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.simulations.legal_entities>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.simulations.legal_entities>['update_status']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.simulations.legal_entities>['update_status']['patch']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.simulations.legal_entities>['update_status']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiSimulationsLegalEntitiesIdUpdateStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.simulations.legal_entities>['update_status']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.simulations.legal_entities>['update_status']['patch']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.simulations.legal_entities>['update_status']['patch']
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
              ReturnType<typeof client.api.simulations.legal_entities>['update_status']['patch']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.simulations.legal_entities>['update_status']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.simulations
          .legal_entities(params)
          .update_status.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransactionLineItemsKey(
  options?: Parameters<typeof client.api.transaction_line_items.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transaction_line_items', keyArgs] as const
}

export function useGetApiTransactionLineItems<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.transaction_line_items.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.transaction_line_items.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.transaction_line_items.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransactionLineItemsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.transaction_line_items.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.transaction_line_items.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransactionLineItems<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.transaction_line_items.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.transaction_line_items.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.transaction_line_items.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransactionLineItemsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.transaction_line_items.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.transaction_line_items.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiTransactionLineItemsKey() {
  return ['api', '/api/transaction_line_items', 'POST'] as const
}

export function usePostApiTransactionLineItems<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.transaction_line_items.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.transaction_line_items.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.transaction_line_items.post>[0]
      options?: Parameters<typeof client.api.transaction_line_items.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiTransactionLineItemsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.transaction_line_items.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.transaction_line_items.post>[0]
        options?: Parameters<typeof client.api.transaction_line_items.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.transaction_line_items.post>[0]
            options?: Parameters<typeof client.api.transaction_line_items.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.transaction_line_items.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransactionLineItemsIdKey(
  params: Parameters<typeof client.api.transaction_line_items>[0],
) {
  return ['api', '/api/transaction_line_items/{id}', params] as const
}

export function useGetApiTransactionLineItemsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.transaction_line_items>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.transaction_line_items>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.transaction_line_items>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.transaction_line_items>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransactionLineItemsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.transaction_line_items>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.transaction_line_items(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransactionLineItemsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.transaction_line_items>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.transaction_line_items>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.transaction_line_items>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.transaction_line_items>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransactionLineItemsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.transaction_line_items>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.transaction_line_items(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiTransactionLineItemsIdKey() {
  return ['api', '/api/transaction_line_items/{id}', 'DELETE'] as const
}

export function useDeleteApiTransactionLineItemsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.transaction_line_items>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.transaction_line_items>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.transaction_line_items>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.transaction_line_items>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.transaction_line_items>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiTransactionLineItemsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.transaction_line_items>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.transaction_line_items>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.transaction_line_items>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.transaction_line_items>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.transaction_line_items>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api
          .transaction_line_items(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransactionsKey(
  options?: Parameters<typeof client.api.transactions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/transactions', keyArgs] as const
}

export function useGetApiTransactions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.transactions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.transactions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.transactions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransactionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.transactions.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.transactions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransactions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.transactions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.transactions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.transactions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransactionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.transactions.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.transactions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiTransactionsKey() {
  return ['api', '/api/transactions', 'POST'] as const
}

export function usePostApiTransactions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.transactions.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.transactions.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.transactions.post>[0]
      options?: Parameters<typeof client.api.transactions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiTransactionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.transactions.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.transactions.post>[0]
        options?: Parameters<typeof client.api.transactions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.transactions.post>[0]
            options?: Parameters<typeof client.api.transactions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.transactions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransactionsIdKey(params: Parameters<typeof client.api.transactions>[0]) {
  return ['api', '/api/transactions/{id}', params] as const
}

export function useGetApiTransactionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.transactions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.transactions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.transactions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.transactions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransactionsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.transactions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.transactions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransactionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.transactions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.transactions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.transactions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.transactions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransactionsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.transactions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.transactions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiTransactionsIdKey() {
  return ['api', '/api/transactions/{id}', 'DELETE'] as const
}

export function useDeleteApiTransactionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.transactions>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.transactions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.transactions>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.transactions>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.transactions>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiTransactionsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.transactions>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.transactions>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.transactions>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.transactions>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.transactions>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.transactions(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiTransactionsIdKey() {
  return ['api', '/api/transactions/{id}', 'PATCH'] as const
}

export function usePatchApiTransactionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.transactions>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.transactions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.transactions>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.transactions>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.transactions>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiTransactionsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.transactions>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.transactions>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.transactions>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.transactions>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.transactions>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.transactions(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiTransactionsTransactionIdLineItemsKey(
  params: Parameters<typeof client.api.transactions>[0],
) {
  return ['api', '/api/transactions/{transaction_id}/line_items', params] as const
}

export function useGetApiTransactionsTransactionIdLineItems<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.transactions>['line_items']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.transactions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.transactions>['line_items']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.transactions>['line_items']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransactionsTransactionIdLineItemsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.transactions>['line_items']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.transactions(params).line_items.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiTransactionsTransactionIdLineItems<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.transactions>['line_items']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.transactions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.transactions>['line_items']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.transactions>['line_items']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiTransactionsTransactionIdLineItemsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.transactions>['line_items']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.transactions(params).line_items.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiValidationsRoutingNumbersKey(
  options: Parameters<typeof client.api.validations.routing_numbers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/validations/routing_numbers', keyArgs] as const
}

export function useGetApiValidationsRoutingNumbers<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.validations.routing_numbers.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.validations.routing_numbers.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.validations.routing_numbers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiValidationsRoutingNumbersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.validations.routing_numbers.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.validations.routing_numbers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiValidationsRoutingNumbers<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.validations.routing_numbers.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.validations.routing_numbers.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.validations.routing_numbers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiValidationsRoutingNumbersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.validations.routing_numbers.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.validations.routing_numbers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiVirtualAccountSettingsKey(
  options?: Parameters<typeof client.api.virtual_account_settings.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/virtual_account_settings', keyArgs] as const
}

export function useGetApiVirtualAccountSettings<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.virtual_account_settings.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.virtual_account_settings.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.virtual_account_settings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiVirtualAccountSettingsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.virtual_account_settings.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.virtual_account_settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiVirtualAccountSettings<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.virtual_account_settings.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.virtual_account_settings.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.virtual_account_settings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiVirtualAccountSettingsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.virtual_account_settings.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.virtual_account_settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiVirtualAccountSettingsKey() {
  return ['api', '/api/virtual_account_settings', 'POST'] as const
}

export function usePostApiVirtualAccountSettings<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.virtual_account_settings.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.virtual_account_settings.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.virtual_account_settings.post>[0]
      options?: Parameters<typeof client.api.virtual_account_settings.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiVirtualAccountSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.virtual_account_settings.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.virtual_account_settings.post>[0]
        options?: Parameters<typeof client.api.virtual_account_settings.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.virtual_account_settings.post>[0]
            options?: Parameters<typeof client.api.virtual_account_settings.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.virtual_account_settings.post(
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

export function getGetApiVirtualAccountsKey(
  options?: Parameters<typeof client.api.virtual_accounts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/virtual_accounts', keyArgs] as const
}

export function useGetApiVirtualAccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.api.virtual_accounts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.virtual_accounts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.virtual_accounts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiVirtualAccountsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.virtual_accounts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.virtual_accounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiVirtualAccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.api.virtual_accounts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.virtual_accounts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.virtual_accounts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiVirtualAccountsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.virtual_accounts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.virtual_accounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiVirtualAccountsKey() {
  return ['api', '/api/virtual_accounts', 'POST'] as const
}

export function usePostApiVirtualAccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.api.virtual_accounts.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.virtual_accounts.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.virtual_accounts.post>[0]
      options?: Parameters<typeof client.api.virtual_accounts.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiVirtualAccountsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.virtual_accounts.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.virtual_accounts.post>[0]
        options?: Parameters<typeof client.api.virtual_accounts.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.virtual_accounts.post>[0]
            options?: Parameters<typeof client.api.virtual_accounts.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.virtual_accounts.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiVirtualAccountsIdKey(
  params: Parameters<typeof client.api.virtual_accounts>[0],
) {
  return ['api', '/api/virtual_accounts/{id}', params] as const
}

export function useGetApiVirtualAccountsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.virtual_accounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.virtual_accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.virtual_accounts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.virtual_accounts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiVirtualAccountsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.virtual_accounts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.virtual_accounts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiVirtualAccountsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.virtual_accounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.virtual_accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.virtual_accounts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.virtual_accounts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiVirtualAccountsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.virtual_accounts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.virtual_accounts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiVirtualAccountsIdKey() {
  return ['api', '/api/virtual_accounts/{id}', 'DELETE'] as const
}

export function useDeleteApiVirtualAccountsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.virtual_accounts>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.virtual_accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.virtual_accounts>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.virtual_accounts>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.virtual_accounts>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiVirtualAccountsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.virtual_accounts>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.virtual_accounts>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.virtual_accounts>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.virtual_accounts>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.virtual_accounts>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api
          .virtual_accounts(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiVirtualAccountsIdKey() {
  return ['api', '/api/virtual_accounts/{id}', 'PATCH'] as const
}

export function usePatchApiVirtualAccountsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.virtual_accounts>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.virtual_accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.virtual_accounts>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.virtual_accounts>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.virtual_accounts>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiVirtualAccountsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.virtual_accounts>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.virtual_accounts>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.virtual_accounts>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.virtual_accounts>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.virtual_accounts>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api
          .virtual_accounts(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiAccountsTypeAccountIdAccountDetailsKey(
  params: Parameters<typeof client.api>[0],
  params2: Parameters<ReturnType<typeof client.api>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.api>>['account_details']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/{accounts_type}/{account_id}/account_details',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetApiAccountsTypeAccountIdAccountDetails<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api>>['account_details']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api>[0],
  params2: Parameters<ReturnType<typeof client.api>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api>>['account_details']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.api>>['account_details']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAccountsTypeAccountIdAccountDetailsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api>>['account_details']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api(params)(params2).account_details.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAccountsTypeAccountIdAccountDetails<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api>>['account_details']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api>[0],
  params2: Parameters<ReturnType<typeof client.api>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api>>['account_details']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.api>>['account_details']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAccountsTypeAccountIdAccountDetailsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api>>['account_details']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api(params)(params2).account_details.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiAccountsTypeAccountIdAccountDetailsKey() {
  return ['api', '/api/{accounts_type}/{account_id}/account_details', 'POST'] as const
}

export function usePostApiAccountsTypeAccountIdAccountDetails<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api>>['account_details']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api>[0],
  params2: Parameters<ReturnType<typeof client.api>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api>>['account_details']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.api>>['account_details']['post']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api>>['account_details']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiAccountsTypeAccountIdAccountDetailsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api>>['account_details']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.api>>['account_details']['post']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api>>['account_details']['post']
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
              ReturnType<ReturnType<typeof client.api>>['account_details']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api>>['account_details']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .api(params)(params2)
          .account_details.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiAccountsTypeAccountIdAccountDetailsIdKey(
  params: Parameters<typeof client.api>[0],
  params2: Parameters<ReturnType<typeof client.api>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api>>['account_details']>[0],
) {
  return [
    'api',
    '/api/{accounts_type}/{account_id}/account_details/{id}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetApiAccountsTypeAccountIdAccountDetailsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api>>['account_details']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api>[0],
  params2: Parameters<ReturnType<typeof client.api>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api>>['account_details']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.api>>['account_details']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api>>['account_details']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAccountsTypeAccountIdAccountDetailsIdKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.api>>['account_details']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .api(params)(params2)
          .account_details(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAccountsTypeAccountIdAccountDetailsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api>>['account_details']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api>[0],
  params2: Parameters<ReturnType<typeof client.api>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api>>['account_details']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.api>>['account_details']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api>>['account_details']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAccountsTypeAccountIdAccountDetailsIdKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.api>>['account_details']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .api(params)(params2)
          .account_details(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiAccountsTypeAccountIdAccountDetailsIdKey() {
  return ['api', '/api/{accounts_type}/{account_id}/account_details/{id}', 'DELETE'] as const
}

export function useDeleteApiAccountsTypeAccountIdAccountDetailsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api>>['account_details']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api>[0],
  params2: Parameters<ReturnType<typeof client.api>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api>>['account_details']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.api>>['account_details']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.api>>['account_details']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.api>>['account_details']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiAccountsTypeAccountIdAccountDetailsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.api>>['account_details']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.api>>['account_details']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.api>>['account_details']>['delete']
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
              ReturnType<ReturnType<ReturnType<typeof client.api>>['account_details']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.api>>['account_details']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .api(params)(params2)
          .account_details(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiAccountsTypeAccountIdRoutingDetailsKey(
  params: Parameters<typeof client.api>[0],
  params2: Parameters<ReturnType<typeof client.api>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.api>>['routing_details']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/{accounts_type}/{account_id}/routing_details',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetApiAccountsTypeAccountIdRoutingDetails<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api>>['routing_details']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api>[0],
  params2: Parameters<ReturnType<typeof client.api>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api>>['routing_details']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.api>>['routing_details']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAccountsTypeAccountIdRoutingDetailsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api>>['routing_details']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api(params)(params2).routing_details.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAccountsTypeAccountIdRoutingDetails<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api>>['routing_details']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api>[0],
  params2: Parameters<ReturnType<typeof client.api>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api>>['routing_details']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.api>>['routing_details']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAccountsTypeAccountIdRoutingDetailsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api>>['routing_details']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api(params)(params2).routing_details.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiAccountsTypeAccountIdRoutingDetailsKey() {
  return ['api', '/api/{accounts_type}/{account_id}/routing_details', 'POST'] as const
}

export function usePostApiAccountsTypeAccountIdRoutingDetails<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api>>['routing_details']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api>[0],
  params2: Parameters<ReturnType<typeof client.api>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api>>['routing_details']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.api>>['routing_details']['post']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api>>['routing_details']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiAccountsTypeAccountIdRoutingDetailsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api>>['routing_details']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.api>>['routing_details']['post']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api>>['routing_details']['post']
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
              ReturnType<ReturnType<typeof client.api>>['routing_details']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api>>['routing_details']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .api(params)(params2)
          .routing_details.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiAccountsTypeAccountIdRoutingDetailsIdKey(
  params: Parameters<typeof client.api>[0],
  params2: Parameters<ReturnType<typeof client.api>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api>>['routing_details']>[0],
) {
  return [
    'api',
    '/api/{accounts_type}/{account_id}/routing_details/{id}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetApiAccountsTypeAccountIdRoutingDetailsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api>>['routing_details']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api>[0],
  params2: Parameters<ReturnType<typeof client.api>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api>>['routing_details']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.api>>['routing_details']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api>>['routing_details']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAccountsTypeAccountIdRoutingDetailsIdKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.api>>['routing_details']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .api(params)(params2)
          .routing_details(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAccountsTypeAccountIdRoutingDetailsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api>>['routing_details']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api>[0],
  params2: Parameters<ReturnType<typeof client.api>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api>>['routing_details']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.api>>['routing_details']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api>>['routing_details']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAccountsTypeAccountIdRoutingDetailsIdKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.api>>['routing_details']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .api(params)(params2)
          .routing_details(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiAccountsTypeAccountIdRoutingDetailsIdKey() {
  return ['api', '/api/{accounts_type}/{account_id}/routing_details/{id}', 'DELETE'] as const
}

export function useDeleteApiAccountsTypeAccountIdRoutingDetailsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api>>['routing_details']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api>[0],
  params2: Parameters<ReturnType<typeof client.api>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api>>['routing_details']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.api>>['routing_details']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.api>>['routing_details']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.api>>['routing_details']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiAccountsTypeAccountIdRoutingDetailsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.api>>['routing_details']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.api>>['routing_details']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.api>>['routing_details']>['delete']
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
              ReturnType<ReturnType<ReturnType<typeof client.api>>['routing_details']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.api>>['routing_details']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .api(params)(params2)
          .routing_details(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiDocumentableTypeDocumentableIdDocumentsKey(
  params: Parameters<typeof client.api>[0],
  params2: Parameters<ReturnType<typeof client.api>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.api>>['documents']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/{documentable_type}/{documentable_id}/documents',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetApiDocumentableTypeDocumentableIdDocuments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api>>['documents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api>[0],
  params2: Parameters<ReturnType<typeof client.api>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api>>['documents']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.api>>['documents']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiDocumentableTypeDocumentableIdDocumentsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api>>['documents']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api(params)(params2).documents.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiDocumentableTypeDocumentableIdDocuments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api>>['documents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api>[0],
  params2: Parameters<ReturnType<typeof client.api>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api>>['documents']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.api>>['documents']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiDocumentableTypeDocumentableIdDocumentsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api>>['documents']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api(params)(params2).documents.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiDocumentableTypeDocumentableIdDocumentsKey() {
  return ['api', '/api/{documentable_type}/{documentable_id}/documents', 'POST'] as const
}

export function usePostApiDocumentableTypeDocumentableIdDocuments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api>>['documents']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api>[0],
  params2: Parameters<ReturnType<typeof client.api>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api>>['documents']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.api>>['documents']['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.api>>['documents']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiDocumentableTypeDocumentableIdDocumentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api>>['documents']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.api>>['documents']['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.api>>['documents']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.api>>['documents']['post']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.api>>['documents']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .api(params)(params2)
          .documents.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiDocumentableTypeDocumentableIdDocumentsIdKey(
  params: Parameters<typeof client.api>[0],
  params2: Parameters<ReturnType<typeof client.api>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api>>['documents']>[0],
) {
  return [
    'api',
    '/api/{documentable_type}/{documentable_id}/documents/{id}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetApiDocumentableTypeDocumentableIdDocumentsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api>>['documents']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api>[0],
  params2: Parameters<ReturnType<typeof client.api>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api>>['documents']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api>>['documents']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api>>['documents']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiDocumentableTypeDocumentableIdDocumentsIdKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api>>['documents']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .api(params)(params2)
          .documents(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiDocumentableTypeDocumentableIdDocumentsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api>>['documents']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api>[0],
  params2: Parameters<ReturnType<typeof client.api>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api>>['documents']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api>>['documents']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api>>['documents']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiDocumentableTypeDocumentableIdDocumentsIdKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api>>['documents']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .api(params)(params2)
          .documents(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiDocumentableTypeDocumentableIdDocumentsIdDownloadKey(
  params: Parameters<typeof client.api>[0],
  params2: Parameters<ReturnType<typeof client.api>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api>>['documents']>[0],
) {
  return [
    'api',
    '/api/{documentable_type}/{documentable_id}/documents/{id}/download',
    params,
    params2,
    params3,
  ] as const
}

export function useGetApiDocumentableTypeDocumentableIdDocumentsIdDownload<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api>>['documents']>['download']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api>[0],
  params2: Parameters<ReturnType<typeof client.api>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api>>['documents']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.api>>['documents']>['download']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api>>['documents']>['download']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiDocumentableTypeDocumentableIdDocumentsIdDownloadKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.api>>['documents']>['download']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .api(params)(params2)
          .documents(params3)
          .download.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiDocumentableTypeDocumentableIdDocumentsIdDownload<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api>>['documents']>['download']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api>[0],
  params2: Parameters<ReturnType<typeof client.api>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api>>['documents']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.api>>['documents']>['download']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api>>['documents']>['download']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiDocumentableTypeDocumentableIdDocumentsIdDownloadKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.api>>['documents']>['download']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .api(params)(params2)
          .documents(params3)
          .download.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiItemizableTypeItemizableIdLineItemsKey(
  params: Parameters<typeof client.api>[0],
  params2: Parameters<ReturnType<typeof client.api>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.api>>['line_items']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/{itemizable_type}/{itemizable_id}/line_items',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetApiItemizableTypeItemizableIdLineItems<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api>>['line_items']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api>[0],
  params2: Parameters<ReturnType<typeof client.api>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api>>['line_items']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.api>>['line_items']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiItemizableTypeItemizableIdLineItemsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api>>['line_items']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api(params)(params2).line_items.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiItemizableTypeItemizableIdLineItems<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api>>['line_items']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api>[0],
  params2: Parameters<ReturnType<typeof client.api>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api>>['line_items']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.api>>['line_items']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiItemizableTypeItemizableIdLineItemsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api>>['line_items']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api(params)(params2).line_items.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiItemizableTypeItemizableIdLineItemsIdKey(
  params: Parameters<typeof client.api>[0],
  params2: Parameters<ReturnType<typeof client.api>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api>>['line_items']>[0],
) {
  return [
    'api',
    '/api/{itemizable_type}/{itemizable_id}/line_items/{id}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetApiItemizableTypeItemizableIdLineItemsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api>>['line_items']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api>[0],
  params2: Parameters<ReturnType<typeof client.api>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api>>['line_items']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api>>['line_items']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api>>['line_items']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiItemizableTypeItemizableIdLineItemsIdKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api>>['line_items']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .api(params)(params2)
          .line_items(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiItemizableTypeItemizableIdLineItemsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api>>['line_items']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api>[0],
  params2: Parameters<ReturnType<typeof client.api>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api>>['line_items']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api>>['line_items']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api>>['line_items']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiItemizableTypeItemizableIdLineItemsIdKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api>>['line_items']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .api(params)(params2)
          .line_items(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchApiItemizableTypeItemizableIdLineItemsIdKey() {
  return ['api', '/api/{itemizable_type}/{itemizable_id}/line_items/{id}', 'PATCH'] as const
}

export function usePatchApiItemizableTypeItemizableIdLineItemsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api>>['line_items']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api>[0],
  params2: Parameters<ReturnType<typeof client.api>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api>>['line_items']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api>>['line_items']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.api>>['line_items']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.api>>['line_items']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiItemizableTypeItemizableIdLineItemsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api>>['line_items']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.api>>['line_items']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.api>>['line_items']>['patch']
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
              ReturnType<ReturnType<ReturnType<typeof client.api>>['line_items']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.api>>['line_items']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .api(params)(params2)
          .line_items(params3)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
