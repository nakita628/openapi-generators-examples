import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getGetApiV3AccountsIndexKey(
  options?: Parameters<typeof client.api.v3.accounts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/accounts/', keyArgs] as const
}

export function useGetApiV3AccountsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.accounts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.accounts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.accounts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v3.accounts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.accounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3AccountsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.accounts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v3.accounts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v3.accounts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v3.accounts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.accounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV3AccountsAccountIdAnalyticsCredentialsIndexKey(
  params: Parameters<typeof client.api.v3.accounts>[0],
  options?: Parameters<
    ReturnType<typeof client.api.v3.accounts>['analytics-credentials']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/accounts/{account_id}/analytics-credentials/', params, keyArgs] as const
}

export function useGetApiV3AccountsAccountIdAnalyticsCredentialsIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['analytics-credentials']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['analytics-credentials']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.api.v3.accounts>['analytics-credentials']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdAnalyticsCredentialsIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['analytics-credentials']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          ['analytics-credentials'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3AccountsAccountIdAnalyticsCredentialsIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['analytics-credentials']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['analytics-credentials']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.api.v3.accounts>['analytics-credentials']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdAnalyticsCredentialsIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['analytics-credentials']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          ['analytics-credentials'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV3AccountsAccountIdAnalyticsCredentialsIndexKey() {
  return ['api', '/api/v3/accounts/{account_id}/analytics-credentials/', 'POST'] as const
}

export function usePostApiV3AccountsAccountIdAnalyticsCredentialsIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['analytics-credentials']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['analytics-credentials']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v3.accounts>['analytics-credentials']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v3.accounts>['analytics-credentials']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV3AccountsAccountIdAnalyticsCredentialsIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['analytics-credentials']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v3.accounts>['analytics-credentials']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v3.accounts>['analytics-credentials']['post']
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
              ReturnType<typeof client.api.v3.accounts>['analytics-credentials']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v3.accounts>['analytics-credentials']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3
          .accounts(params)
          ['analytics-credentials'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV3AccountsAccountIdAnalyticsCredentialsIdIndexKey(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['analytics-credentials']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['analytics-credentials']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v3/accounts/{account_id}/analytics-credentials/{id}/',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetApiV3AccountsAccountIdAnalyticsCredentialsIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['analytics-credentials']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['analytics-credentials']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['analytics-credentials']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['analytics-credentials']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdAnalyticsCredentialsIdIndexKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['analytics-credentials']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          ['analytics-credentials'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3AccountsAccountIdAnalyticsCredentialsIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['analytics-credentials']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['analytics-credentials']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['analytics-credentials']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['analytics-credentials']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdAnalyticsCredentialsIdIndexKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['analytics-credentials']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          ['analytics-credentials'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiV3AccountsAccountIdAnalyticsCredentialsIdIndexKey() {
  return ['api', '/api/v3/accounts/{account_id}/analytics-credentials/{id}/', 'DELETE'] as const
}

export function useDeleteApiV3AccountsAccountIdAnalyticsCredentialsIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['analytics-credentials']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['analytics-credentials']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['analytics-credentials']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['analytics-credentials']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['analytics-credentials']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV3AccountsAccountIdAnalyticsCredentialsIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['analytics-credentials']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['analytics-credentials']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['analytics-credentials']>['delete']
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
                ReturnType<typeof client.api.v3.accounts>['analytics-credentials']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v3.accounts>['analytics-credentials']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3
          .accounts(params)
          ['analytics-credentials'](params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiV3AccountsAccountIdAnalyticsCredentialsIdIndexKey() {
  return ['api', '/api/v3/accounts/{account_id}/analytics-credentials/{id}/', 'PATCH'] as const
}

export function usePatchApiV3AccountsAccountIdAnalyticsCredentialsIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['analytics-credentials']>['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['analytics-credentials']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['analytics-credentials']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['analytics-credentials']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['analytics-credentials']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiV3AccountsAccountIdAnalyticsCredentialsIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['analytics-credentials']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['analytics-credentials']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['analytics-credentials']>['patch']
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
                ReturnType<typeof client.api.v3.accounts>['analytics-credentials']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v3.accounts>['analytics-credentials']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3
          .accounts(params)
          ['analytics-credentials'](params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV3AccountsAccountIdAssignGroupsIndexKey() {
  return ['api', '/api/v3/accounts/{account_id}/assign-groups/', 'POST'] as const
}

export function usePostApiV3AccountsAccountIdAssignGroupsIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['assign-groups']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['assign-groups']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v3.accounts>['assign-groups']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.accounts>['assign-groups']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV3AccountsAccountIdAssignGroupsIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['assign-groups']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v3.accounts>['assign-groups']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.accounts>['assign-groups']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v3.accounts>['assign-groups']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v3.accounts>['assign-groups']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3
          .accounts(params)
          ['assign-groups'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV3AccountsAccountIdAuditLogsIndexKey(
  params: Parameters<typeof client.api.v3.accounts>[0],
  options?: Parameters<ReturnType<typeof client.api.v3.accounts>['audit-logs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/accounts/{account_id}/audit-logs/', params, keyArgs] as const
}

export function useGetApiV3AccountsAccountIdAuditLogsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['audit-logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['audit-logs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v3.accounts>['audit-logs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdAuditLogsIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['audit-logs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          ['audit-logs'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3AccountsAccountIdAuditLogsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['audit-logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['audit-logs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v3.accounts>['audit-logs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdAuditLogsIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['audit-logs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          ['audit-logs'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV3AccountsAccountIdAuditLogsDownloadIndexKey(
  params: Parameters<typeof client.api.v3.accounts>[0],
  options?: Parameters<
    ReturnType<typeof client.api.v3.accounts>['audit-logs']['download']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/accounts/{account_id}/audit-logs/download/', params, keyArgs] as const
}

export function useGetApiV3AccountsAccountIdAuditLogsDownloadIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['audit-logs']['download']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['audit-logs']['download']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.api.v3.accounts>['audit-logs']['download']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdAuditLogsDownloadIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['audit-logs']['download']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          ['audit-logs'].download.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3AccountsAccountIdAuditLogsDownloadIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['audit-logs']['download']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['audit-logs']['download']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.api.v3.accounts>['audit-logs']['download']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdAuditLogsDownloadIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['audit-logs']['download']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          ['audit-logs'].download.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV3AccountsAccountIdAuditLogsExportIndexKey(
  params: Parameters<typeof client.api.v3.accounts>[0],
  options?: Parameters<ReturnType<typeof client.api.v3.accounts>['audit-logs']['export']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/accounts/{account_id}/audit-logs/export/', params, keyArgs] as const
}

export function useGetApiV3AccountsAccountIdAuditLogsExportIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['audit-logs']['export']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['audit-logs']['export']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.api.v3.accounts>['audit-logs']['export']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdAuditLogsExportIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['audit-logs']['export']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          ['audit-logs'].export.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3AccountsAccountIdAuditLogsExportIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['audit-logs']['export']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['audit-logs']['export']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.api.v3.accounts>['audit-logs']['export']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdAuditLogsExportIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['audit-logs']['export']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          ['audit-logs'].export.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV3AccountsAccountIdAuditLogsExportIndexKey() {
  return ['api', '/api/v3/accounts/{account_id}/audit-logs/export/', 'POST'] as const
}

export function usePostApiV3AccountsAccountIdAuditLogsExportIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['audit-logs']['export']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['audit-logs']['export']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.v3.accounts>['audit-logs']['export']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v3.accounts>['audit-logs']['export']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV3AccountsAccountIdAuditLogsExportIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['audit-logs']['export']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.v3.accounts>['audit-logs']['export']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v3.accounts>['audit-logs']['export']['post']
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
              ReturnType<typeof client.api.v3.accounts>['audit-logs']['export']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v3.accounts>['audit-logs']['export']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3
          .accounts(params)
          ['audit-logs'].export.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV3AccountsAccountIdAuditLogsExportJobIdentifierDownloadIndexKey(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['audit-logs']['export']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['audit-logs']['export']>['download']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v3/accounts/{account_id}/audit-logs/export/{job_identifier}/download/',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetApiV3AccountsAccountIdAuditLogsExportJobIdentifierDownloadIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v3.accounts>['audit-logs']['export']
        >['download']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['audit-logs']['export']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v3.accounts>['audit-logs']['export']
            >['download']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.api.v3.accounts>['audit-logs']['export']
      >['download']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdAuditLogsExportJobIdentifierDownloadIndexKey(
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
              ReturnType<typeof client.api.v3.accounts>['audit-logs']['export']
            >['download']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          ['audit-logs'].export(params2)
          .download.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3AccountsAccountIdAuditLogsExportJobIdentifierDownloadIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v3.accounts>['audit-logs']['export']
        >['download']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['audit-logs']['export']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v3.accounts>['audit-logs']['export']
            >['download']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.api.v3.accounts>['audit-logs']['export']
      >['download']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdAuditLogsExportJobIdentifierDownloadIndexKey(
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
              ReturnType<typeof client.api.v3.accounts>['audit-logs']['export']
            >['download']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          ['audit-logs'].export(params2)
          .download.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV3AccountsAccountIdConnectionsIndexKey(
  params: Parameters<typeof client.api.v3.accounts>[0],
  options?: Parameters<ReturnType<typeof client.api.v3.accounts>['connections']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/accounts/{account_id}/connections/', params, keyArgs] as const
}

export function useGetApiV3AccountsAccountIdConnectionsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['connections']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['connections']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v3.accounts>['connections']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdConnectionsIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['connections']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.accounts(params).connections.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3AccountsAccountIdConnectionsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['connections']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['connections']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v3.accounts>['connections']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdConnectionsIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['connections']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.accounts(params).connections.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV3AccountsAccountIdConnectionsIndexKey() {
  return ['api', '/api/v3/accounts/{account_id}/connections/', 'POST'] as const
}

export function usePostApiV3AccountsAccountIdConnectionsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['connections']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['connections']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v3.accounts>['connections']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.accounts>['connections']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV3AccountsAccountIdConnectionsIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['connections']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v3.accounts>['connections']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.accounts>['connections']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v3.accounts>['connections']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v3.accounts>['connections']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .connections.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV3AccountsAccountIdConnectionsIdIndexKey(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['connections']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['connections']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v3/accounts/{account_id}/connections/{id}/',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetApiV3AccountsAccountIdConnectionsIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['connections']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['connections']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['connections']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['connections']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdConnectionsIdIndexKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['connections']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .connections(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3AccountsAccountIdConnectionsIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['connections']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['connections']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['connections']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['connections']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdConnectionsIdIndexKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['connections']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .connections(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiV3AccountsAccountIdConnectionsIdIndexKey() {
  return ['api', '/api/v3/accounts/{account_id}/connections/{id}/', 'DELETE'] as const
}

export function useDeleteApiV3AccountsAccountIdConnectionsIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['connections']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['connections']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['connections']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['connections']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['connections']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV3AccountsAccountIdConnectionsIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['connections']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['connections']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['connections']>['delete']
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
              ReturnType<ReturnType<typeof client.api.v3.accounts>['connections']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['connections']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .connections(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiV3AccountsAccountIdConnectionsIdIndexKey() {
  return ['api', '/api/v3/accounts/{account_id}/connections/{id}/', 'PATCH'] as const
}

export function usePatchApiV3AccountsAccountIdConnectionsIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['connections']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['connections']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['connections']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['connections']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['connections']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiV3AccountsAccountIdConnectionsIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['connections']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['connections']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['connections']>['patch']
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
              ReturnType<ReturnType<typeof client.api.v3.accounts>['connections']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['connections']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .connections(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV3AccountsAccountIdEnvironmentsEnvironmentIdSaoCacheIndexKey() {
  return [
    'api',
    '/api/v3/accounts/{account_id}/environments/{environment_id}/sao-cache/',
    'DELETE',
  ] as const
}

export function useDeleteApiV3AccountsAccountIdEnvironmentsEnvironmentIdSaoCacheIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['environments']>['sao-cache']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['environments']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v3.accounts>['environments']
            >['sao-cache']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v3.accounts>['environments']
          >['sao-cache']['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v3.accounts>['environments']
          >['sao-cache']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteApiV3AccountsAccountIdEnvironmentsEnvironmentIdSaoCacheIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v3.accounts>['environments']
            >['sao-cache']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v3.accounts>['environments']
          >['sao-cache']['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v3.accounts>['environments']
          >['sao-cache']['delete']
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
                ReturnType<typeof client.api.v3.accounts>['environments']
              >['sao-cache']['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v3.accounts>['environments']
              >['sao-cache']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .environments(params2)
          ['sao-cache'].delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV3AccountsAccountIdFavoriteAssetsIndexKey(
  params: Parameters<typeof client.api.v3.accounts>[0],
  options?: Parameters<ReturnType<typeof client.api.v3.accounts>['favorite-assets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/accounts/{account_id}/favorite-assets/', params, keyArgs] as const
}

export function useGetApiV3AccountsAccountIdFavoriteAssetsIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['favorite-assets']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['favorite-assets']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v3.accounts>['favorite-assets']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdFavoriteAssetsIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['favorite-assets']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          ['favorite-assets'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3AccountsAccountIdFavoriteAssetsIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['favorite-assets']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['favorite-assets']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v3.accounts>['favorite-assets']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdFavoriteAssetsIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['favorite-assets']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          ['favorite-assets'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV3AccountsAccountIdGithubApplicationsIndexKey(
  params: Parameters<typeof client.api.v3.accounts>[0],
  options?: Parameters<ReturnType<typeof client.api.v3.accounts>['github-applications']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/accounts/{account_id}/github-applications/', params, keyArgs] as const
}

export function useGetApiV3AccountsAccountIdGithubApplicationsIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['github-applications']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['github-applications']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v3.accounts>['github-applications']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdGithubApplicationsIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['github-applications']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          ['github-applications'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3AccountsAccountIdGithubApplicationsIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['github-applications']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['github-applications']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v3.accounts>['github-applications']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdGithubApplicationsIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['github-applications']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          ['github-applications'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV3AccountsAccountIdGithubApplicationsIndexKey() {
  return ['api', '/api/v3/accounts/{account_id}/github-applications/', 'POST'] as const
}

export function usePostApiV3AccountsAccountIdGithubApplicationsIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['github-applications']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['github-applications']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v3.accounts>['github-applications']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v3.accounts>['github-applications']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV3AccountsAccountIdGithubApplicationsIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['github-applications']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v3.accounts>['github-applications']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v3.accounts>['github-applications']['post']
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
              ReturnType<typeof client.api.v3.accounts>['github-applications']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v3.accounts>['github-applications']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3
          .accounts(params)
          ['github-applications'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV3AccountsAccountIdGithubApplicationsIdIndexKey(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['github-applications']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['github-applications']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v3/accounts/{account_id}/github-applications/{id}/',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetApiV3AccountsAccountIdGithubApplicationsIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['github-applications']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['github-applications']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['github-applications']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['github-applications']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdGithubApplicationsIdIndexKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['github-applications']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          ['github-applications'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3AccountsAccountIdGithubApplicationsIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['github-applications']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['github-applications']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['github-applications']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['github-applications']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdGithubApplicationsIdIndexKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['github-applications']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          ['github-applications'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiV3AccountsAccountIdGithubApplicationsIdIndexKey() {
  return ['api', '/api/v3/accounts/{account_id}/github-applications/{id}/', 'DELETE'] as const
}

export function useDeleteApiV3AccountsAccountIdGithubApplicationsIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['github-applications']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['github-applications']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['github-applications']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['github-applications']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['github-applications']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV3AccountsAccountIdGithubApplicationsIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['github-applications']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['github-applications']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['github-applications']>['delete']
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
              ReturnType<ReturnType<typeof client.api.v3.accounts>['github-applications']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['github-applications']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3
          .accounts(params)
          ['github-applications'](params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiV3AccountsAccountIdGithubApplicationsIdIndexKey() {
  return ['api', '/api/v3/accounts/{account_id}/github-applications/{id}/', 'PATCH'] as const
}

export function usePatchApiV3AccountsAccountIdGithubApplicationsIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['github-applications']>['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['github-applications']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['github-applications']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['github-applications']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['github-applications']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiV3AccountsAccountIdGithubApplicationsIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['github-applications']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['github-applications']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['github-applications']>['patch']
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
              ReturnType<ReturnType<typeof client.api.v3.accounts>['github-applications']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['github-applications']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3
          .accounts(params)
          ['github-applications'](params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV3AccountsAccountIdGroupPermissionsGroupIdIndexKey() {
  return ['api', '/api/v3/accounts/{account_id}/group-permissions/{group_id}/', 'POST'] as const
}

export function usePostApiV3AccountsAccountIdGroupPermissionsGroupIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['group-permissions']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['group-permissions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['group-permissions']>['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['group-permissions']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['group-permissions']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV3AccountsAccountIdGroupPermissionsGroupIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['group-permissions']>['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['group-permissions']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['group-permissions']>['post']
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
              ReturnType<ReturnType<typeof client.api.v3.accounts>['group-permissions']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['group-permissions']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3
          .accounts(params)
          ['group-permissions'](params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV3AccountsAccountIdGroupsIndexKey(
  params: Parameters<typeof client.api.v3.accounts>[0],
  options?: Parameters<ReturnType<typeof client.api.v3.accounts>['groups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/accounts/{account_id}/groups/', params, keyArgs] as const
}

export function useGetApiV3AccountsAccountIdGroupsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['groups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['groups']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v3.accounts>['groups']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdGroupsIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['groups']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.accounts(params).groups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3AccountsAccountIdGroupsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['groups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['groups']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v3.accounts>['groups']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdGroupsIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['groups']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.accounts(params).groups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV3AccountsAccountIdGroupsIndexKey() {
  return ['api', '/api/v3/accounts/{account_id}/groups/', 'POST'] as const
}

export function usePostApiV3AccountsAccountIdGroupsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['groups']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['groups']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v3.accounts>['groups']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.accounts>['groups']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV3AccountsAccountIdGroupsIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['groups']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v3.accounts>['groups']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.accounts>['groups']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v3.accounts>['groups']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.accounts>['groups']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .groups.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV3AccountsAccountIdGroupsIdIndexKey(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['groups']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.api.v3.accounts>['groups']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/accounts/{account_id}/groups/{id}/', params, params2, keyArgs] as const
}

export function useGetApiV3AccountsAccountIdGroupsIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['groups']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['groups']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['groups']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v3.accounts>['groups']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdGroupsIdIndexKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['groups']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .groups(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3AccountsAccountIdGroupsIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['groups']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['groups']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['groups']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v3.accounts>['groups']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdGroupsIdIndexKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['groups']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .groups(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV3AccountsAccountIdGroupsIdIndexKey() {
  return ['api', '/api/v3/accounts/{account_id}/groups/{id}/', 'POST'] as const
}

export function usePostApiV3AccountsAccountIdGroupsIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['groups']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['groups']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['groups']>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.api.v3.accounts>['groups']>['post']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['groups']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV3AccountsAccountIdGroupsIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['groups']>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.api.v3.accounts>['groups']>['post']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['groups']>['post']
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
              ReturnType<ReturnType<typeof client.api.v3.accounts>['groups']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['groups']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .groups(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV3AccountsAccountIdInvitesIndexKey() {
  return ['api', '/api/v3/accounts/{account_id}/invites/', 'POST'] as const
}

export function usePostApiV3AccountsAccountIdInvitesIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['invites']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['invites']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v3.accounts>['invites']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.accounts>['invites']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV3AccountsAccountIdInvitesIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['invites']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v3.accounts>['invites']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.accounts>['invites']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v3.accounts>['invites']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.accounts>['invites']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .invites.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV3AccountsAccountIdIpRestrictionsIndexKey(
  params: Parameters<typeof client.api.v3.accounts>[0],
  options?: Parameters<ReturnType<typeof client.api.v3.accounts>['ip-restrictions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/accounts/{account_id}/ip-restrictions/', params, keyArgs] as const
}

export function useGetApiV3AccountsAccountIdIpRestrictionsIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['ip-restrictions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['ip-restrictions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v3.accounts>['ip-restrictions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdIpRestrictionsIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['ip-restrictions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          ['ip-restrictions'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3AccountsAccountIdIpRestrictionsIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['ip-restrictions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['ip-restrictions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v3.accounts>['ip-restrictions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdIpRestrictionsIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['ip-restrictions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          ['ip-restrictions'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV3AccountsAccountIdIpRestrictionsIndexKey() {
  return ['api', '/api/v3/accounts/{account_id}/ip-restrictions/', 'POST'] as const
}

export function usePostApiV3AccountsAccountIdIpRestrictionsIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['ip-restrictions']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['ip-restrictions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v3.accounts>['ip-restrictions']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v3.accounts>['ip-restrictions']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV3AccountsAccountIdIpRestrictionsIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['ip-restrictions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v3.accounts>['ip-restrictions']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v3.accounts>['ip-restrictions']['post']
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
              ReturnType<typeof client.api.v3.accounts>['ip-restrictions']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v3.accounts>['ip-restrictions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3
          .accounts(params)
          ['ip-restrictions'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV3AccountsAccountIdIpRestrictionsSetIndexKey() {
  return ['api', '/api/v3/accounts/{account_id}/ip-restrictions-set/', 'POST'] as const
}

export function usePostApiV3AccountsAccountIdIpRestrictionsSetIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['ip-restrictions-set']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['ip-restrictions-set']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v3.accounts>['ip-restrictions-set']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v3.accounts>['ip-restrictions-set']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV3AccountsAccountIdIpRestrictionsSetIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['ip-restrictions-set']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v3.accounts>['ip-restrictions-set']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v3.accounts>['ip-restrictions-set']['post']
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
              ReturnType<typeof client.api.v3.accounts>['ip-restrictions-set']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v3.accounts>['ip-restrictions-set']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3
          .accounts(params)
          ['ip-restrictions-set'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV3AccountsAccountIdIpRestrictionsSetIdValidateIndexKey(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['ip-restrictions-set']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['ip-restrictions-set']>['validate']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v3/accounts/{account_id}/ip-restrictions-set/{id}/validate/',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetApiV3AccountsAccountIdIpRestrictionsSetIdValidateIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v3.accounts>['ip-restrictions-set']
        >['validate']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['ip-restrictions-set']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v3.accounts>['ip-restrictions-set']
            >['validate']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.api.v3.accounts>['ip-restrictions-set']
      >['validate']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdIpRestrictionsSetIdValidateIndexKey(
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
              ReturnType<typeof client.api.v3.accounts>['ip-restrictions-set']
            >['validate']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          ['ip-restrictions-set'](params2)
          .validate.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3AccountsAccountIdIpRestrictionsSetIdValidateIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v3.accounts>['ip-restrictions-set']
        >['validate']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['ip-restrictions-set']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v3.accounts>['ip-restrictions-set']
            >['validate']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.api.v3.accounts>['ip-restrictions-set']
      >['validate']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdIpRestrictionsSetIdValidateIndexKey(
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
              ReturnType<typeof client.api.v3.accounts>['ip-restrictions-set']
            >['validate']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          ['ip-restrictions-set'](params2)
          .validate.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV3AccountsAccountIdIpRestrictionsSetIdValidateRuleIdKey(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['ip-restrictions-set']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['ip-restrictions-set']>['validate']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['ip-restrictions-set']>['validate']
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v3/accounts/{account_id}/ip-restrictions-set/{id}/validate/{rule_id}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function useGetApiV3AccountsAccountIdIpRestrictionsSetIdValidateRuleId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['ip-restrictions-set']>['validate']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['ip-restrictions-set']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['ip-restrictions-set']>['validate']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v3.accounts>['ip-restrictions-set']
              >['validate']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['ip-restrictions-set']>['validate']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdIpRestrictionsSetIdValidateRuleIdKey(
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
                ReturnType<typeof client.api.v3.accounts>['ip-restrictions-set']
              >['validate']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          ['ip-restrictions-set'](params2)
          .validate(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3AccountsAccountIdIpRestrictionsSetIdValidateRuleId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['ip-restrictions-set']>['validate']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['ip-restrictions-set']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['ip-restrictions-set']>['validate']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v3.accounts>['ip-restrictions-set']
              >['validate']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['ip-restrictions-set']>['validate']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdIpRestrictionsSetIdValidateRuleIdKey(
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
                ReturnType<typeof client.api.v3.accounts>['ip-restrictions-set']
              >['validate']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          ['ip-restrictions-set'](params2)
          .validate(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV3AccountsAccountIdIpRestrictionsIdKey(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['ip-restrictions']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['ip-restrictions']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v3/accounts/{account_id}/ip-restrictions/{id}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetApiV3AccountsAccountIdIpRestrictionsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['ip-restrictions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['ip-restrictions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['ip-restrictions']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['ip-restrictions']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdIpRestrictionsIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['ip-restrictions']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          ['ip-restrictions'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3AccountsAccountIdIpRestrictionsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['ip-restrictions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['ip-restrictions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['ip-restrictions']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['ip-restrictions']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdIpRestrictionsIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['ip-restrictions']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          ['ip-restrictions'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV3AccountsAccountIdIpRestrictionsIdKey() {
  return ['api', '/api/v3/accounts/{account_id}/ip-restrictions/{id}', 'PUT'] as const
}

export function usePutApiV3AccountsAccountIdIpRestrictionsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['ip-restrictions']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['ip-restrictions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['ip-restrictions']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['ip-restrictions']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['ip-restrictions']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV3AccountsAccountIdIpRestrictionsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['ip-restrictions']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['ip-restrictions']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['ip-restrictions']>['put']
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
              ReturnType<ReturnType<typeof client.api.v3.accounts>['ip-restrictions']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['ip-restrictions']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3
          .accounts(params)
          ['ip-restrictions'](params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV3AccountsAccountIdIpRestrictionsIdKey() {
  return ['api', '/api/v3/accounts/{account_id}/ip-restrictions/{id}', 'DELETE'] as const
}

export function useDeleteApiV3AccountsAccountIdIpRestrictionsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['ip-restrictions']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['ip-restrictions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['ip-restrictions']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['ip-restrictions']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['ip-restrictions']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV3AccountsAccountIdIpRestrictionsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['ip-restrictions']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['ip-restrictions']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['ip-restrictions']>['delete']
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
              ReturnType<ReturnType<typeof client.api.v3.accounts>['ip-restrictions']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['ip-restrictions']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3
          .accounts(params)
          ['ip-restrictions'](params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV3AccountsAccountIdJobsTimezonesIndexKey(
  params: Parameters<typeof client.api.v3.accounts>[0],
  options?: Parameters<ReturnType<typeof client.api.v3.accounts>['jobs']['timezones']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/accounts/{account_id}/jobs/timezones/', params, keyArgs] as const
}

export function useGetApiV3AccountsAccountIdJobsTimezonesIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['jobs']['timezones']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['jobs']['timezones']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v3.accounts>['jobs']['timezones']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdJobsTimezonesIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['jobs']['timezones']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .jobs.timezones.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3AccountsAccountIdJobsTimezonesIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['jobs']['timezones']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['jobs']['timezones']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v3.accounts>['jobs']['timezones']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdJobsTimezonesIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['jobs']['timezones']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .jobs.timezones.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV3AccountsAccountIdLicenseMapsIndexKey(
  params: Parameters<typeof client.api.v3.accounts>[0],
  options?: Parameters<ReturnType<typeof client.api.v3.accounts>['license-maps']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/accounts/{account_id}/license-maps/', params, keyArgs] as const
}

export function useGetApiV3AccountsAccountIdLicenseMapsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['license-maps']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['license-maps']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v3.accounts>['license-maps']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdLicenseMapsIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['license-maps']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          ['license-maps'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3AccountsAccountIdLicenseMapsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['license-maps']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['license-maps']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v3.accounts>['license-maps']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdLicenseMapsIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['license-maps']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          ['license-maps'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV3AccountsAccountIdLicenseMapsIndexKey() {
  return ['api', '/api/v3/accounts/{account_id}/license-maps/', 'POST'] as const
}

export function usePostApiV3AccountsAccountIdLicenseMapsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['license-maps']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['license-maps']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v3.accounts>['license-maps']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.accounts>['license-maps']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV3AccountsAccountIdLicenseMapsIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['license-maps']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v3.accounts>['license-maps']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.accounts>['license-maps']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v3.accounts>['license-maps']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v3.accounts>['license-maps']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3
          .accounts(params)
          ['license-maps'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV3AccountsAccountIdLicenseMapsIdIndexKey(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['license-maps']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['license-maps']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v3/accounts/{account_id}/license-maps/{id}/',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetApiV3AccountsAccountIdLicenseMapsIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['license-maps']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['license-maps']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['license-maps']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['license-maps']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdLicenseMapsIdIndexKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['license-maps']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          ['license-maps'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3AccountsAccountIdLicenseMapsIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['license-maps']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['license-maps']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['license-maps']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['license-maps']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdLicenseMapsIdIndexKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['license-maps']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          ['license-maps'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV3AccountsAccountIdLicenseMapsIdIndexKey() {
  return ['api', '/api/v3/accounts/{account_id}/license-maps/{id}/', 'POST'] as const
}

export function usePostApiV3AccountsAccountIdLicenseMapsIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['license-maps']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['license-maps']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['license-maps']>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['license-maps']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['license-maps']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV3AccountsAccountIdLicenseMapsIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['license-maps']>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['license-maps']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['license-maps']>['post']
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
              ReturnType<ReturnType<typeof client.api.v3.accounts>['license-maps']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['license-maps']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3
          .accounts(params)
          ['license-maps'](params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV3AccountsAccountIdLicenseMapsIdIndexKey() {
  return ['api', '/api/v3/accounts/{account_id}/license-maps/{id}/', 'DELETE'] as const
}

export function useDeleteApiV3AccountsAccountIdLicenseMapsIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['license-maps']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['license-maps']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['license-maps']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['license-maps']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['license-maps']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV3AccountsAccountIdLicenseMapsIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['license-maps']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['license-maps']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['license-maps']>['delete']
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
              ReturnType<ReturnType<typeof client.api.v3.accounts>['license-maps']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['license-maps']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3
          .accounts(params)
          ['license-maps'](params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV3AccountsAccountIdMantleMigrationStatusIndexKey(
  params: Parameters<typeof client.api.v3.accounts>[0],
  options: Parameters<
    ReturnType<typeof client.api.v3.accounts>['mantle-migration']['status']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/accounts/{account_id}/mantle-migration/status/', params, keyArgs] as const
}

export function useGetApiV3AccountsAccountIdMantleMigrationStatusIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['mantle-migration']['status']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['mantle-migration']['status']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.v3.accounts>['mantle-migration']['status']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdMantleMigrationStatusIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['mantle-migration']['status']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          ['mantle-migration'].status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3AccountsAccountIdMantleMigrationStatusIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['mantle-migration']['status']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['mantle-migration']['status']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.v3.accounts>['mantle-migration']['status']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdMantleMigrationStatusIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['mantle-migration']['status']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          ['mantle-migration'].status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV3AccountsAccountIdMigrationInventoryEnvironmentOverridesDisableIndexKey() {
  return [
    'api',
    '/api/v3/accounts/{account_id}/migration-inventory/environment-overrides/disable/',
    'POST',
  ] as const
}

export function usePostApiV3AccountsAccountIdMigrationInventoryEnvironmentOverridesDisableIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.api.v3.accounts
        >['migration-inventory']['environment-overrides']['disable']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.api.v3.accounts
            >['migration-inventory']['environment-overrides']['disable']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            typeof client.api.v3.accounts
          >['migration-inventory']['environment-overrides']['disable']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            typeof client.api.v3.accounts
          >['migration-inventory']['environment-overrides']['disable']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostApiV3AccountsAccountIdMigrationInventoryEnvironmentOverridesDisableIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.api.v3.accounts
            >['migration-inventory']['environment-overrides']['disable']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            typeof client.api.v3.accounts
          >['migration-inventory']['environment-overrides']['disable']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            typeof client.api.v3.accounts
          >['migration-inventory']['environment-overrides']['disable']['post']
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
                typeof client.api.v3.accounts
              >['migration-inventory']['environment-overrides']['disable']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.api.v3.accounts
              >['migration-inventory']['environment-overrides']['disable']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3
          .accounts(params)
          ['migration-inventory']['environment-overrides'].disable.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV3AccountsAccountIdMigrationInventoryEnvironmentOverridesEnableIndexKey() {
  return [
    'api',
    '/api/v3/accounts/{account_id}/migration-inventory/environment-overrides/enable/',
    'POST',
  ] as const
}

export function usePostApiV3AccountsAccountIdMigrationInventoryEnvironmentOverridesEnableIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.api.v3.accounts
        >['migration-inventory']['environment-overrides']['enable']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.api.v3.accounts
            >['migration-inventory']['environment-overrides']['enable']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            typeof client.api.v3.accounts
          >['migration-inventory']['environment-overrides']['enable']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            typeof client.api.v3.accounts
          >['migration-inventory']['environment-overrides']['enable']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostApiV3AccountsAccountIdMigrationInventoryEnvironmentOverridesEnableIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.api.v3.accounts
            >['migration-inventory']['environment-overrides']['enable']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            typeof client.api.v3.accounts
          >['migration-inventory']['environment-overrides']['enable']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            typeof client.api.v3.accounts
          >['migration-inventory']['environment-overrides']['enable']['post']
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
                typeof client.api.v3.accounts
              >['migration-inventory']['environment-overrides']['enable']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.api.v3.accounts
              >['migration-inventory']['environment-overrides']['enable']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3
          .accounts(params)
          ['migration-inventory']['environment-overrides'].enable.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV3AccountsAccountIdMigrationInventoryEnvironmentsIndexKey(
  params: Parameters<typeof client.api.v3.accounts>[0],
  options?: Parameters<
    ReturnType<typeof client.api.v3.accounts>['migration-inventory']['environments']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v3/accounts/{account_id}/migration-inventory/environments/',
    params,
    keyArgs,
  ] as const
}

export function useGetApiV3AccountsAccountIdMigrationInventoryEnvironmentsIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.v3.accounts>['migration-inventory']['environments']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v3.accounts>['migration-inventory']['environments']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.api.v3.accounts>['migration-inventory']['environments']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdMigrationInventoryEnvironmentsIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v3.accounts>['migration-inventory']['environments']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          ['migration-inventory'].environments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3AccountsAccountIdMigrationInventoryEnvironmentsIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.v3.accounts>['migration-inventory']['environments']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v3.accounts>['migration-inventory']['environments']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.api.v3.accounts>['migration-inventory']['environments']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdMigrationInventoryEnvironmentsIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v3.accounts>['migration-inventory']['environments']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          ['migration-inventory'].environments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV3AccountsAccountIdMigrationInventoryEnvironmentsEnvironmentIdJobGroupsIndexKey(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<
    ReturnType<typeof client.api.v3.accounts>['migration-inventory']['environments']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.api.v3.accounts>['migration-inventory']['environments']
    >['job-groups']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v3/accounts/{account_id}/migration-inventory/environments/{environment_id}/job-groups/',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetApiV3AccountsAccountIdMigrationInventoryEnvironmentsEnvironmentIdJobGroupsIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v3.accounts>['migration-inventory']['environments']
        >['job-groups']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<
    ReturnType<typeof client.api.v3.accounts>['migration-inventory']['environments']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v3.accounts>['migration-inventory']['environments']
            >['job-groups']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.api.v3.accounts>['migration-inventory']['environments']
      >['job-groups']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdMigrationInventoryEnvironmentsEnvironmentIdJobGroupsIndexKey(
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
              ReturnType<typeof client.api.v3.accounts>['migration-inventory']['environments']
            >['job-groups']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          ['migration-inventory'].environments(params2)
          ['job-groups'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3AccountsAccountIdMigrationInventoryEnvironmentsEnvironmentIdJobGroupsIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v3.accounts>['migration-inventory']['environments']
        >['job-groups']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<
    ReturnType<typeof client.api.v3.accounts>['migration-inventory']['environments']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v3.accounts>['migration-inventory']['environments']
            >['job-groups']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.api.v3.accounts>['migration-inventory']['environments']
      >['job-groups']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdMigrationInventoryEnvironmentsEnvironmentIdJobGroupsIndexKey(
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
              ReturnType<typeof client.api.v3.accounts>['migration-inventory']['environments']
            >['job-groups']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          ['migration-inventory'].environments(params2)
          ['job-groups'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV3AccountsAccountIdMigrationInventorySummaryIndexKey(
  params: Parameters<typeof client.api.v3.accounts>[0],
  options?: Parameters<
    ReturnType<typeof client.api.v3.accounts>['migration-inventory']['summary']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v3/accounts/{account_id}/migration-inventory/summary/',
    params,
    keyArgs,
  ] as const
}

export function useGetApiV3AccountsAccountIdMigrationInventorySummaryIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['migration-inventory']['summary']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v3.accounts>['migration-inventory']['summary']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.api.v3.accounts>['migration-inventory']['summary']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdMigrationInventorySummaryIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v3.accounts>['migration-inventory']['summary']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          ['migration-inventory'].summary.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3AccountsAccountIdMigrationInventorySummaryIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['migration-inventory']['summary']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v3.accounts>['migration-inventory']['summary']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.api.v3.accounts>['migration-inventory']['summary']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdMigrationInventorySummaryIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v3.accounts>['migration-inventory']['summary']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          ['migration-inventory'].summary.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV3AccountsAccountIdOauthConfigurationsIndexKey(
  params: Parameters<typeof client.api.v3.accounts>[0],
  options?: Parameters<ReturnType<typeof client.api.v3.accounts>['oauth-configurations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/accounts/{account_id}/oauth-configurations/', params, keyArgs] as const
}

export function useGetApiV3AccountsAccountIdOauthConfigurationsIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['oauth-configurations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['oauth-configurations']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.api.v3.accounts>['oauth-configurations']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdOauthConfigurationsIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['oauth-configurations']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          ['oauth-configurations'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3AccountsAccountIdOauthConfigurationsIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['oauth-configurations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['oauth-configurations']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.api.v3.accounts>['oauth-configurations']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdOauthConfigurationsIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['oauth-configurations']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          ['oauth-configurations'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV3AccountsAccountIdOauthConfigurationsIndexKey() {
  return ['api', '/api/v3/accounts/{account_id}/oauth-configurations/', 'POST'] as const
}

export function usePostApiV3AccountsAccountIdOauthConfigurationsIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['oauth-configurations']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['oauth-configurations']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v3.accounts>['oauth-configurations']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v3.accounts>['oauth-configurations']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV3AccountsAccountIdOauthConfigurationsIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['oauth-configurations']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v3.accounts>['oauth-configurations']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v3.accounts>['oauth-configurations']['post']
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
              ReturnType<typeof client.api.v3.accounts>['oauth-configurations']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v3.accounts>['oauth-configurations']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3
          .accounts(params)
          ['oauth-configurations'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV3AccountsAccountIdOauthConfigurationsIdIndexKey(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['oauth-configurations']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['oauth-configurations']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v3/accounts/{account_id}/oauth-configurations/{id}/',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetApiV3AccountsAccountIdOauthConfigurationsIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['oauth-configurations']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['oauth-configurations']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['oauth-configurations']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['oauth-configurations']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdOauthConfigurationsIdIndexKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['oauth-configurations']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          ['oauth-configurations'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3AccountsAccountIdOauthConfigurationsIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['oauth-configurations']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['oauth-configurations']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['oauth-configurations']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['oauth-configurations']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdOauthConfigurationsIdIndexKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['oauth-configurations']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          ['oauth-configurations'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV3AccountsAccountIdOauthConfigurationsIdIndexKey() {
  return ['api', '/api/v3/accounts/{account_id}/oauth-configurations/{id}/', 'POST'] as const
}

export function usePostApiV3AccountsAccountIdOauthConfigurationsIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['oauth-configurations']>['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['oauth-configurations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['oauth-configurations']>['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['oauth-configurations']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['oauth-configurations']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV3AccountsAccountIdOauthConfigurationsIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['oauth-configurations']>['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['oauth-configurations']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['oauth-configurations']>['post']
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
              ReturnType<ReturnType<typeof client.api.v3.accounts>['oauth-configurations']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['oauth-configurations']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3
          .accounts(params)
          ['oauth-configurations'](params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV3AccountsAccountIdOauthConfigurationsIdIndexKey() {
  return ['api', '/api/v3/accounts/{account_id}/oauth-configurations/{id}/', 'DELETE'] as const
}

export function useDeleteApiV3AccountsAccountIdOauthConfigurationsIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['oauth-configurations']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['oauth-configurations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['oauth-configurations']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['oauth-configurations']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['oauth-configurations']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV3AccountsAccountIdOauthConfigurationsIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['oauth-configurations']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['oauth-configurations']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['oauth-configurations']>['delete']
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
                ReturnType<typeof client.api.v3.accounts>['oauth-configurations']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v3.accounts>['oauth-configurations']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3
          .accounts(params)
          ['oauth-configurations'](params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV3AccountsAccountIdPrivateEndpointsIndexKey(
  params: Parameters<typeof client.api.v3.accounts>[0],
  options?: Parameters<ReturnType<typeof client.api.v3.accounts>['private-endpoints']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/accounts/{account_id}/private-endpoints/', params, keyArgs] as const
}

export function useGetApiV3AccountsAccountIdPrivateEndpointsIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['private-endpoints']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['private-endpoints']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v3.accounts>['private-endpoints']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdPrivateEndpointsIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['private-endpoints']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          ['private-endpoints'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3AccountsAccountIdPrivateEndpointsIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['private-endpoints']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['private-endpoints']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v3.accounts>['private-endpoints']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdPrivateEndpointsIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['private-endpoints']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          ['private-endpoints'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV3AccountsAccountIdPrivateEndpointsIndexKey() {
  return ['api', '/api/v3/accounts/{account_id}/private-endpoints/', 'POST'] as const
}

export function usePostApiV3AccountsAccountIdPrivateEndpointsIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['private-endpoints']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['private-endpoints']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v3.accounts>['private-endpoints']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v3.accounts>['private-endpoints']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV3AccountsAccountIdPrivateEndpointsIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['private-endpoints']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v3.accounts>['private-endpoints']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v3.accounts>['private-endpoints']['post']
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
              ReturnType<typeof client.api.v3.accounts>['private-endpoints']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v3.accounts>['private-endpoints']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3
          .accounts(params)
          ['private-endpoints'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV3AccountsAccountIdPrivateEndpointsPlEndpointKsuidIndexKey(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['private-endpoints']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['private-endpoints']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v3/accounts/{account_id}/private-endpoints/{pl_endpoint_ksuid}/',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetApiV3AccountsAccountIdPrivateEndpointsPlEndpointKsuidIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['private-endpoints']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['private-endpoints']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['private-endpoints']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['private-endpoints']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdPrivateEndpointsPlEndpointKsuidIndexKey(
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
            ReturnType<ReturnType<typeof client.api.v3.accounts>['private-endpoints']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          ['private-endpoints'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3AccountsAccountIdPrivateEndpointsPlEndpointKsuidIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['private-endpoints']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['private-endpoints']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['private-endpoints']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['private-endpoints']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdPrivateEndpointsPlEndpointKsuidIndexKey(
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
            ReturnType<ReturnType<typeof client.api.v3.accounts>['private-endpoints']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          ['private-endpoints'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiV3AccountsAccountIdPrivateEndpointsPlEndpointKsuidIndexKey() {
  return [
    'api',
    '/api/v3/accounts/{account_id}/private-endpoints/{pl_endpoint_ksuid}/',
    'DELETE',
  ] as const
}

export function useDeleteApiV3AccountsAccountIdPrivateEndpointsPlEndpointKsuidIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['private-endpoints']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['private-endpoints']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['private-endpoints']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['private-endpoints']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['private-endpoints']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteApiV3AccountsAccountIdPrivateEndpointsPlEndpointKsuidIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['private-endpoints']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['private-endpoints']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['private-endpoints']>['delete']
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
              ReturnType<ReturnType<typeof client.api.v3.accounts>['private-endpoints']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['private-endpoints']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3
          .accounts(params)
          ['private-endpoints'](params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiV3AccountsAccountIdPrivateEndpointsPlEndpointKsuidIndexKey() {
  return [
    'api',
    '/api/v3/accounts/{account_id}/private-endpoints/{pl_endpoint_ksuid}/',
    'PATCH',
  ] as const
}

export function usePatchApiV3AccountsAccountIdPrivateEndpointsPlEndpointKsuidIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['private-endpoints']>['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['private-endpoints']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['private-endpoints']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['private-endpoints']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['private-endpoints']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPatchApiV3AccountsAccountIdPrivateEndpointsPlEndpointKsuidIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['private-endpoints']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['private-endpoints']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['private-endpoints']>['patch']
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
              ReturnType<ReturnType<typeof client.api.v3.accounts>['private-endpoints']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['private-endpoints']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3
          .accounts(params)
          ['private-endpoints'](params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV3AccountsAccountIdProjectsIndexKey(
  params: Parameters<typeof client.api.v3.accounts>[0],
  options?: Parameters<ReturnType<typeof client.api.v3.accounts>['projects']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/accounts/{account_id}/projects/', params, keyArgs] as const
}

export function useGetApiV3AccountsAccountIdProjectsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v3.accounts>['projects']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdProjectsIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.accounts(params).projects.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3AccountsAccountIdProjectsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v3.accounts>['projects']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdProjectsIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.accounts(params).projects.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV3AccountsAccountIdProjectsIndexKey() {
  return ['api', '/api/v3/accounts/{account_id}/projects/', 'POST'] as const
}

export function usePostApiV3AccountsAccountIdProjectsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v3.accounts>['projects']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.accounts>['projects']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV3AccountsAccountIdProjectsIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v3.accounts>['projects']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.accounts>['projects']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v3.accounts>['projects']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.accounts>['projects']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .projects.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV3AccountsAccountIdProjectsIdIndexKey(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/accounts/{account_id}/projects/{id}/', params, params2, keyArgs] as const
}

export function useGetApiV3AccountsAccountIdProjectsIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdProjectsIdIndexKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .projects(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3AccountsAccountIdProjectsIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdProjectsIdIndexKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .projects(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV3AccountsAccountIdProjectsIdIndexKey() {
  return ['api', '/api/v3/accounts/{account_id}/projects/{id}/', 'POST'] as const
}

export function usePostApiV3AccountsAccountIdProjectsIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV3AccountsAccountIdProjectsIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['post']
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
              ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .projects(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV3AccountsAccountIdProjectsIdIndexKey() {
  return ['api', '/api/v3/accounts/{account_id}/projects/{id}/', 'DELETE'] as const
}

export function useDeleteApiV3AccountsAccountIdProjectsIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV3AccountsAccountIdProjectsIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['delete']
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
              ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .projects(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV3AccountsAccountIdProjectsProjectIdAdaptersIndexKey() {
  return ['api', '/api/v3/accounts/{account_id}/projects/{project_id}/adapters/', 'POST'] as const
}

export function usePostApiV3AccountsAccountIdProjectsProjectIdAdaptersIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['adapters']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['adapters']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['adapters']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['adapters']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV3AccountsAccountIdProjectsProjectIdAdaptersIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['adapters']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['adapters']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['adapters']['post']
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
              ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['adapters']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['adapters']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .projects(params2)
          .adapters.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV3AccountsAccountIdProjectsProjectIdAdaptersIdIndexKey(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['adapters']
  >[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['adapters']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v3/accounts/{account_id}/projects/{project_id}/adapters/{id}/',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function useGetApiV3AccountsAccountIdProjectsProjectIdAdaptersIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['adapters']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['adapters']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['adapters']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['adapters']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdProjectsProjectIdAdaptersIdIndexKey(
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
              ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['adapters']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .projects(params2)
          .adapters(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3AccountsAccountIdProjectsProjectIdAdaptersIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['adapters']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['adapters']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['adapters']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['adapters']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdProjectsProjectIdAdaptersIdIndexKey(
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
              ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['adapters']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .projects(params2)
          .adapters(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV3AccountsAccountIdProjectsProjectIdAdaptersIdIndexKey() {
  return [
    'api',
    '/api/v3/accounts/{account_id}/projects/{project_id}/adapters/{id}/',
    'POST',
  ] as const
}

export function usePostApiV3AccountsAccountIdProjectsProjectIdAdaptersIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['adapters']
        >['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['adapters']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['adapters']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['adapters']
          >['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['adapters']
          >['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV3AccountsAccountIdProjectsProjectIdAdaptersIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['adapters']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['adapters']
          >['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['adapters']
          >['post']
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
                ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['adapters']
              >['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['adapters']
              >['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .projects(params2)
          .adapters(params3)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV3AccountsAccountIdProjectsProjectIdAdaptersIdIndexKey() {
  return [
    'api',
    '/api/v3/accounts/{account_id}/projects/{project_id}/adapters/{id}/',
    'DELETE',
  ] as const
}

export function useDeleteApiV3AccountsAccountIdProjectsProjectIdAdaptersIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['adapters']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['adapters']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['adapters']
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
            ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['adapters']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['adapters']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV3AccountsAccountIdProjectsProjectIdAdaptersIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['adapters']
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
            ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['adapters']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['adapters']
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
                ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['adapters']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['adapters']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .projects(params2)
          .adapters(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV3AccountsAccountIdProjectsProjectIdConnectionsIndexKey(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['connections']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v3/accounts/{account_id}/projects/{project_id}/connections/',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetApiV3AccountsAccountIdProjectsProjectIdConnectionsIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['connections']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['connections']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['connections']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdProjectsProjectIdConnectionsIndexKey(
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
            ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['connections']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .projects(params2)
          .connections.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3AccountsAccountIdProjectsProjectIdConnectionsIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['connections']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['connections']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['connections']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdProjectsProjectIdConnectionsIndexKey(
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
            ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['connections']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .projects(params2)
          .connections.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV3AccountsAccountIdProjectsProjectIdConnectionsIndexKey() {
  return [
    'api',
    '/api/v3/accounts/{account_id}/projects/{project_id}/connections/',
    'POST',
  ] as const
}

export function usePostApiV3AccountsAccountIdProjectsProjectIdConnectionsIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['connections']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['connections']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['connections']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['connections']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV3AccountsAccountIdProjectsProjectIdConnectionsIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['connections']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['connections']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['connections']['post']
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
                ReturnType<typeof client.api.v3.accounts>['projects']
              >['connections']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v3.accounts>['projects']
              >['connections']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .projects(params2)
          .connections.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV3AccountsAccountIdProjectsProjectIdConnectionsIdIndexKey(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['connections']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['connections']
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v3/accounts/{account_id}/projects/{project_id}/connections/{id}/',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function useGetApiV3AccountsAccountIdProjectsProjectIdConnectionsIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['connections']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['connections']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['connections']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['connections']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdProjectsProjectIdConnectionsIdIndexKey(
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
              ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['connections']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .projects(params2)
          .connections(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3AccountsAccountIdProjectsProjectIdConnectionsIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['connections']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['connections']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['connections']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['connections']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdProjectsProjectIdConnectionsIdIndexKey(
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
              ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['connections']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .projects(params2)
          .connections(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV3AccountsAccountIdProjectsProjectIdConnectionsIdIndexKey() {
  return [
    'api',
    '/api/v3/accounts/{account_id}/projects/{project_id}/connections/{id}/',
    'POST',
  ] as const
}

export function usePostApiV3AccountsAccountIdProjectsProjectIdConnectionsIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['connections']
        >['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['connections']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['connections']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['connections']
          >['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['connections']
          >['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV3AccountsAccountIdProjectsProjectIdConnectionsIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['connections']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['connections']
          >['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['connections']
          >['post']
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
                ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['connections']
              >['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['connections']
              >['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .projects(params2)
          .connections(params3)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV3AccountsAccountIdProjectsProjectIdConnectionsIdIndexKey() {
  return [
    'api',
    '/api/v3/accounts/{account_id}/projects/{project_id}/connections/{id}/',
    'DELETE',
  ] as const
}

export function useDeleteApiV3AccountsAccountIdProjectsProjectIdConnectionsIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['connections']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['connections']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['connections']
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
            ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['connections']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['connections']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteApiV3AccountsAccountIdProjectsProjectIdConnectionsIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['connections']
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
            ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['connections']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['connections']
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
                ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['connections']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['connections']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .projects(params2)
          .connections(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV3AccountsAccountIdProjectsProjectIdCredentialsIndexKey(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['credentials']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v3/accounts/{account_id}/projects/{project_id}/credentials/',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetApiV3AccountsAccountIdProjectsProjectIdCredentialsIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['credentials']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['credentials']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['credentials']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdProjectsProjectIdCredentialsIndexKey(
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
            ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['credentials']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .projects(params2)
          .credentials.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3AccountsAccountIdProjectsProjectIdCredentialsIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['credentials']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['credentials']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['credentials']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdProjectsProjectIdCredentialsIndexKey(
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
            ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['credentials']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .projects(params2)
          .credentials.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV3AccountsAccountIdProjectsProjectIdCredentialsIndexKey() {
  return [
    'api',
    '/api/v3/accounts/{account_id}/projects/{project_id}/credentials/',
    'POST',
  ] as const
}

export function usePostApiV3AccountsAccountIdProjectsProjectIdCredentialsIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['credentials']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['credentials']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['credentials']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['credentials']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV3AccountsAccountIdProjectsProjectIdCredentialsIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['credentials']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['credentials']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['credentials']['post']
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
                ReturnType<typeof client.api.v3.accounts>['projects']
              >['credentials']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v3.accounts>['projects']
              >['credentials']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .projects(params2)
          .credentials.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV3AccountsAccountIdProjectsProjectIdCredentialsIdIndexKey(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['credentials']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['credentials']
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v3/accounts/{account_id}/projects/{project_id}/credentials/{id}/',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function useGetApiV3AccountsAccountIdProjectsProjectIdCredentialsIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['credentials']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['credentials']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['credentials']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['credentials']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdProjectsProjectIdCredentialsIdIndexKey(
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
              ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['credentials']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .projects(params2)
          .credentials(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3AccountsAccountIdProjectsProjectIdCredentialsIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['credentials']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['credentials']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['credentials']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['credentials']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdProjectsProjectIdCredentialsIdIndexKey(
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
              ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['credentials']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .projects(params2)
          .credentials(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV3AccountsAccountIdProjectsProjectIdCredentialsIdIndexKey() {
  return [
    'api',
    '/api/v3/accounts/{account_id}/projects/{project_id}/credentials/{id}/',
    'POST',
  ] as const
}

export function usePostApiV3AccountsAccountIdProjectsProjectIdCredentialsIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['credentials']
        >['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['credentials']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['credentials']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['credentials']
          >['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['credentials']
          >['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV3AccountsAccountIdProjectsProjectIdCredentialsIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['credentials']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['credentials']
          >['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['credentials']
          >['post']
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
                ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['credentials']
              >['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['credentials']
              >['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .projects(params2)
          .credentials(params3)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV3AccountsAccountIdProjectsProjectIdCredentialsIdIndexKey() {
  return [
    'api',
    '/api/v3/accounts/{account_id}/projects/{project_id}/credentials/{id}/',
    'DELETE',
  ] as const
}

export function useDeleteApiV3AccountsAccountIdProjectsProjectIdCredentialsIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['credentials']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['credentials']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['credentials']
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
            ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['credentials']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['credentials']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteApiV3AccountsAccountIdProjectsProjectIdCredentialsIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['credentials']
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
            ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['credentials']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['credentials']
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
                ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['credentials']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['credentials']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .projects(params2)
          .credentials(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiV3AccountsAccountIdProjectsProjectIdCredentialsIdIndexKey() {
  return [
    'api',
    '/api/v3/accounts/{account_id}/projects/{project_id}/credentials/{id}/',
    'PATCH',
  ] as const
}

export function usePatchApiV3AccountsAccountIdProjectsProjectIdCredentialsIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['credentials']
        >['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['credentials']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['credentials']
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
            ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['credentials']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['credentials']
          >['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiV3AccountsAccountIdProjectsProjectIdCredentialsIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['credentials']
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
            ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['credentials']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['credentials']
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
                ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['credentials']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['credentials']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .projects(params2)
          .credentials(params3)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesIndexKey() {
  return [
    'api',
    '/api/v3/accounts/{account_id}/projects/{project_id}/environment-variables/',
    'POST',
  ] as const
}

export function usePostApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v3.accounts>['projects']
        >['environment-variables']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v3.accounts>['projects']
            >['environment-variables']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v3.accounts>['projects']
          >['environment-variables']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v3.accounts>['projects']
          >['environment-variables']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v3.accounts>['projects']
            >['environment-variables']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v3.accounts>['projects']
          >['environment-variables']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v3.accounts>['projects']
          >['environment-variables']['post']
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
                ReturnType<typeof client.api.v3.accounts>['projects']
              >['environment-variables']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v3.accounts>['projects']
              >['environment-variables']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .projects(params2)
          ['environment-variables'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesIdIndexKey() {
  return [
    'api',
    '/api/v3/accounts/{account_id}/projects/{project_id}/environment-variables/{id}/',
    'POST',
  ] as const
}

export function usePostApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['environment-variables']
        >['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['environment-variables']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v3.accounts>['projects']
              >['environment-variables']
            >['post']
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
              ReturnType<typeof client.api.v3.accounts>['projects']
            >['environment-variables']
          >['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v3.accounts>['projects']
            >['environment-variables']
          >['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v3.accounts>['projects']
              >['environment-variables']
            >['post']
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
              ReturnType<typeof client.api.v3.accounts>['projects']
            >['environment-variables']
          >['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v3.accounts>['projects']
            >['environment-variables']
          >['post']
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
                  ReturnType<typeof client.api.v3.accounts>['projects']
                >['environment-variables']
              >['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v3.accounts>['projects']
                >['environment-variables']
              >['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .projects(params2)
          ['environment-variables'](params3)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesIdIndexKey() {
  return [
    'api',
    '/api/v3/accounts/{account_id}/projects/{project_id}/environment-variables/{id}/',
    'DELETE',
  ] as const
}

export function useDeleteApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['environment-variables']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['environment-variables']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v3.accounts>['projects']
              >['environment-variables']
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
            ReturnType<
              ReturnType<typeof client.api.v3.accounts>['projects']
            >['environment-variables']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v3.accounts>['projects']
            >['environment-variables']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v3.accounts>['projects']
              >['environment-variables']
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
            ReturnType<
              ReturnType<typeof client.api.v3.accounts>['projects']
            >['environment-variables']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v3.accounts>['projects']
            >['environment-variables']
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
                ReturnType<
                  ReturnType<typeof client.api.v3.accounts>['projects']
                >['environment-variables']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v3.accounts>['projects']
                >['environment-variables']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .projects(params2)
          ['environment-variables'](params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesBulkIndexKey() {
  return [
    'api',
    '/api/v3/accounts/{account_id}/projects/{project_id}/environment-variables/bulk/',
    'PUT',
  ] as const
}

export function usePutApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesBulkIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v3.accounts>['projects']
        >['environment-variables']['bulk']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v3.accounts>['projects']
            >['environment-variables']['bulk']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v3.accounts>['projects']
          >['environment-variables']['bulk']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v3.accounts>['projects']
          >['environment-variables']['bulk']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPutApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesBulkIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v3.accounts>['projects']
            >['environment-variables']['bulk']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v3.accounts>['projects']
          >['environment-variables']['bulk']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v3.accounts>['projects']
          >['environment-variables']['bulk']['put']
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
                ReturnType<typeof client.api.v3.accounts>['projects']
              >['environment-variables']['bulk']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v3.accounts>['projects']
              >['environment-variables']['bulk']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .projects(params2)
          ['environment-variables'].bulk.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesBulkIndexKey() {
  return [
    'api',
    '/api/v3/accounts/{account_id}/projects/{project_id}/environment-variables/bulk/',
    'POST',
  ] as const
}

export function usePostApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesBulkIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v3.accounts>['projects']
        >['environment-variables']['bulk']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v3.accounts>['projects']
            >['environment-variables']['bulk']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v3.accounts>['projects']
          >['environment-variables']['bulk']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v3.accounts>['projects']
          >['environment-variables']['bulk']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesBulkIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v3.accounts>['projects']
            >['environment-variables']['bulk']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v3.accounts>['projects']
          >['environment-variables']['bulk']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v3.accounts>['projects']
          >['environment-variables']['bulk']['post']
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
                ReturnType<typeof client.api.v3.accounts>['projects']
              >['environment-variables']['bulk']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v3.accounts>['projects']
              >['environment-variables']['bulk']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .projects(params2)
          ['environment-variables'].bulk.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesBulkIndexKey() {
  return [
    'api',
    '/api/v3/accounts/{account_id}/projects/{project_id}/environment-variables/bulk/',
    'DELETE',
  ] as const
}

export function useDeleteApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesBulkIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v3.accounts>['projects']
        >['environment-variables']['bulk']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v3.accounts>['projects']
            >['environment-variables']['bulk']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v3.accounts>['projects']
          >['environment-variables']['bulk']['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v3.accounts>['projects']
          >['environment-variables']['bulk']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesBulkIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v3.accounts>['projects']
            >['environment-variables']['bulk']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v3.accounts>['projects']
          >['environment-variables']['bulk']['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v3.accounts>['projects']
          >['environment-variables']['bulk']['delete']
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
                ReturnType<typeof client.api.v3.accounts>['projects']
              >['environment-variables']['bulk']['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v3.accounts>['projects']
              >['environment-variables']['bulk']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .projects(params2)
          ['environment-variables'].bulk.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesEnvironmentIndexKey(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.api.v3.accounts>['projects']
    >['environment-variables']['environment']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v3/accounts/{account_id}/projects/{project_id}/environment-variables/environment/',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesEnvironmentIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v3.accounts>['projects']
        >['environment-variables']['environment']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v3.accounts>['projects']
            >['environment-variables']['environment']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.api.v3.accounts>['projects']
      >['environment-variables']['environment']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesEnvironmentIndexKey(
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
              ReturnType<typeof client.api.v3.accounts>['projects']
            >['environment-variables']['environment']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .projects(params2)
          ['environment-variables'].environment.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesEnvironmentIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v3.accounts>['projects']
        >['environment-variables']['environment']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v3.accounts>['projects']
            >['environment-variables']['environment']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.api.v3.accounts>['projects']
      >['environment-variables']['environment']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesEnvironmentIndexKey(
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
              ReturnType<typeof client.api.v3.accounts>['projects']
            >['environment-variables']['environment']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .projects(params2)
          ['environment-variables'].environment.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesJobIndexKey(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0],
  options: Parameters<
    ReturnType<
      ReturnType<typeof client.api.v3.accounts>['projects']
    >['environment-variables']['job']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v3/accounts/{account_id}/projects/{project_id}/environment-variables/job/',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesJobIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v3.accounts>['projects']
        >['environment-variables']['job']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v3.accounts>['projects']
            >['environment-variables']['job']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<typeof client.api.v3.accounts>['projects']
      >['environment-variables']['job']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesJobIndexKey(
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
              ReturnType<typeof client.api.v3.accounts>['projects']
            >['environment-variables']['job']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .projects(params2)
          ['environment-variables'].job.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesJobIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v3.accounts>['projects']
        >['environment-variables']['job']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v3.accounts>['projects']
            >['environment-variables']['job']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<typeof client.api.v3.accounts>['projects']
      >['environment-variables']['job']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesJobIndexKey(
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
              ReturnType<typeof client.api.v3.accounts>['projects']
            >['environment-variables']['job']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .projects(params2)
          ['environment-variables'].job.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesUserIndexKey(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0],
  options: Parameters<
    ReturnType<
      ReturnType<typeof client.api.v3.accounts>['projects']
    >['environment-variables']['user']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v3/accounts/{account_id}/projects/{project_id}/environment-variables/user/',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesUserIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v3.accounts>['projects']
        >['environment-variables']['user']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v3.accounts>['projects']
            >['environment-variables']['user']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<typeof client.api.v3.accounts>['projects']
      >['environment-variables']['user']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesUserIndexKey(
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
              ReturnType<typeof client.api.v3.accounts>['projects']
            >['environment-variables']['user']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .projects(params2)
          ['environment-variables'].user.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesUserIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v3.accounts>['projects']
        >['environment-variables']['user']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v3.accounts>['projects']
            >['environment-variables']['user']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<typeof client.api.v3.accounts>['projects']
      >['environment-variables']['user']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesUserIndexKey(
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
              ReturnType<typeof client.api.v3.accounts>['projects']
            >['environment-variables']['user']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .projects(params2)
          ['environment-variables'].user.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV3AccountsAccountIdProjectsProjectIdEnvironmentsIndexKey(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['environments']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v3/accounts/{account_id}/projects/{project_id}/environments/',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetApiV3AccountsAccountIdProjectsProjectIdEnvironmentsIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['environments']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['environments']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['environments']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdProjectsProjectIdEnvironmentsIndexKey(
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
            ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['environments']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .projects(params2)
          .environments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3AccountsAccountIdProjectsProjectIdEnvironmentsIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['environments']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['environments']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['environments']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdProjectsProjectIdEnvironmentsIndexKey(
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
            ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['environments']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .projects(params2)
          .environments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV3AccountsAccountIdProjectsProjectIdEnvironmentsIndexKey() {
  return [
    'api',
    '/api/v3/accounts/{account_id}/projects/{project_id}/environments/',
    'POST',
  ] as const
}

export function usePostApiV3AccountsAccountIdProjectsProjectIdEnvironmentsIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['environments']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v3.accounts>['projects']
            >['environments']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['environments']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['environments']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV3AccountsAccountIdProjectsProjectIdEnvironmentsIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v3.accounts>['projects']
            >['environments']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['environments']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['environments']['post']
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
                ReturnType<typeof client.api.v3.accounts>['projects']
              >['environments']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v3.accounts>['projects']
              >['environments']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .projects(params2)
          .environments.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV3AccountsAccountIdProjectsProjectIdEnvironmentsIdIndexKey(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['environments']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['environments']
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v3/accounts/{account_id}/projects/{project_id}/environments/{id}/',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function useGetApiV3AccountsAccountIdProjectsProjectIdEnvironmentsIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['environments']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['environments']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['environments']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['environments']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdProjectsProjectIdEnvironmentsIdIndexKey(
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
              ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['environments']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .projects(params2)
          .environments(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3AccountsAccountIdProjectsProjectIdEnvironmentsIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['environments']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['environments']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['environments']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['environments']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdProjectsProjectIdEnvironmentsIdIndexKey(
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
              ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['environments']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .projects(params2)
          .environments(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV3AccountsAccountIdProjectsProjectIdEnvironmentsIdIndexKey() {
  return [
    'api',
    '/api/v3/accounts/{account_id}/projects/{project_id}/environments/{id}/',
    'POST',
  ] as const
}

export function usePostApiV3AccountsAccountIdProjectsProjectIdEnvironmentsIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['environments']
        >['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['environments']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['environments']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['environments']
          >['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['environments']
          >['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV3AccountsAccountIdProjectsProjectIdEnvironmentsIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['environments']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['environments']
          >['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['environments']
          >['post']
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
                ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['environments']
              >['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['environments']
              >['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .projects(params2)
          .environments(params3)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV3AccountsAccountIdProjectsProjectIdEnvironmentsIdIndexKey() {
  return [
    'api',
    '/api/v3/accounts/{account_id}/projects/{project_id}/environments/{id}/',
    'DELETE',
  ] as const
}

export function useDeleteApiV3AccountsAccountIdProjectsProjectIdEnvironmentsIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['environments']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['environments']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['environments']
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
            ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['environments']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['environments']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteApiV3AccountsAccountIdProjectsProjectIdEnvironmentsIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['environments']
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
            ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['environments']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['environments']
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
                ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['environments']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['environments']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .projects(params2)
          .environments(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV3AccountsAccountIdProjectsProjectIdExtendedAttributesIndexKey() {
  return [
    'api',
    '/api/v3/accounts/{account_id}/projects/{project_id}/extended-attributes/',
    'POST',
  ] as const
}

export function usePostApiV3AccountsAccountIdProjectsProjectIdExtendedAttributesIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v3.accounts>['projects']
        >['extended-attributes']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v3.accounts>['projects']
            >['extended-attributes']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v3.accounts>['projects']
          >['extended-attributes']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v3.accounts>['projects']
          >['extended-attributes']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostApiV3AccountsAccountIdProjectsProjectIdExtendedAttributesIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v3.accounts>['projects']
            >['extended-attributes']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v3.accounts>['projects']
          >['extended-attributes']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v3.accounts>['projects']
          >['extended-attributes']['post']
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
                ReturnType<typeof client.api.v3.accounts>['projects']
              >['extended-attributes']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v3.accounts>['projects']
              >['extended-attributes']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .projects(params2)
          ['extended-attributes'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV3AccountsAccountIdProjectsProjectIdExtendedAttributesIdIndexKey(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['extended-attributes']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['extended-attributes']
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v3/accounts/{account_id}/projects/{project_id}/extended-attributes/{id}/',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function useGetApiV3AccountsAccountIdProjectsProjectIdExtendedAttributesIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['extended-attributes']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['extended-attributes']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v3.accounts>['projects']
              >['extended-attributes']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['extended-attributes']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdProjectsProjectIdExtendedAttributesIdIndexKey(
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
                ReturnType<typeof client.api.v3.accounts>['projects']
              >['extended-attributes']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .projects(params2)
          ['extended-attributes'](params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3AccountsAccountIdProjectsProjectIdExtendedAttributesIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['extended-attributes']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['extended-attributes']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v3.accounts>['projects']
              >['extended-attributes']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['extended-attributes']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdProjectsProjectIdExtendedAttributesIdIndexKey(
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
                ReturnType<typeof client.api.v3.accounts>['projects']
              >['extended-attributes']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .projects(params2)
          ['extended-attributes'](params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiV3AccountsAccountIdProjectsProjectIdExtendedAttributesIdIndexKey() {
  return [
    'api',
    '/api/v3/accounts/{account_id}/projects/{project_id}/extended-attributes/{id}/',
    'DELETE',
  ] as const
}

export function useDeleteApiV3AccountsAccountIdProjectsProjectIdExtendedAttributesIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['extended-attributes']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['extended-attributes']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v3.accounts>['projects']
              >['extended-attributes']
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
            ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['extended-attributes']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['extended-attributes']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteApiV3AccountsAccountIdProjectsProjectIdExtendedAttributesIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v3.accounts>['projects']
              >['extended-attributes']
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
            ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['extended-attributes']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['extended-attributes']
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
                ReturnType<
                  ReturnType<typeof client.api.v3.accounts>['projects']
                >['extended-attributes']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v3.accounts>['projects']
                >['extended-attributes']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .projects(params2)
          ['extended-attributes'](params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiV3AccountsAccountIdProjectsProjectIdExtendedAttributesIdIndexKey() {
  return [
    'api',
    '/api/v3/accounts/{account_id}/projects/{project_id}/extended-attributes/{id}/',
    'PATCH',
  ] as const
}

export function usePatchApiV3AccountsAccountIdProjectsProjectIdExtendedAttributesIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['extended-attributes']
        >['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['extended-attributes']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v3.accounts>['projects']
              >['extended-attributes']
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
            ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['extended-attributes']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['extended-attributes']
          >['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPatchApiV3AccountsAccountIdProjectsProjectIdExtendedAttributesIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v3.accounts>['projects']
              >['extended-attributes']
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
            ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['extended-attributes']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['extended-attributes']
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
                  ReturnType<typeof client.api.v3.accounts>['projects']
                >['extended-attributes']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v3.accounts>['projects']
                >['extended-attributes']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .projects(params2)
          ['extended-attributes'](params3)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIndexKey(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.api.v3.accounts>['projects']
    >['integrations']['lineage']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v3/accounts/{account_id}/projects/{project_id}/integrations/lineage/',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v3.accounts>['projects']
        >['integrations']['lineage']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v3.accounts>['projects']
            >['integrations']['lineage']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.api.v3.accounts>['projects']
      >['integrations']['lineage']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIndexKey(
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
              ReturnType<typeof client.api.v3.accounts>['projects']
            >['integrations']['lineage']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .projects(params2)
          .integrations.lineage.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v3.accounts>['projects']
        >['integrations']['lineage']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v3.accounts>['projects']
            >['integrations']['lineage']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.api.v3.accounts>['projects']
      >['integrations']['lineage']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIndexKey(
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
              ReturnType<typeof client.api.v3.accounts>['projects']
            >['integrations']['lineage']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .projects(params2)
          .integrations.lineage.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIndexKey() {
  return [
    'api',
    '/api/v3/accounts/{account_id}/projects/{project_id}/integrations/lineage/',
    'POST',
  ] as const
}

export function usePostApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v3.accounts>['projects']
        >['integrations']['lineage']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v3.accounts>['projects']
            >['integrations']['lineage']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v3.accounts>['projects']
          >['integrations']['lineage']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v3.accounts>['projects']
          >['integrations']['lineage']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v3.accounts>['projects']
            >['integrations']['lineage']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v3.accounts>['projects']
          >['integrations']['lineage']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v3.accounts>['projects']
          >['integrations']['lineage']['post']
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
                ReturnType<typeof client.api.v3.accounts>['projects']
              >['integrations']['lineage']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v3.accounts>['projects']
              >['integrations']['lineage']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .projects(params2)
          .integrations.lineage.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIdIndexKey(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['integrations']['lineage']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['integrations']['lineage']
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v3/accounts/{account_id}/projects/{project_id}/integrations/lineage/{id}/',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function useGetApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v3.accounts>['projects']
          >['integrations']['lineage']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['integrations']['lineage']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v3.accounts>['projects']
              >['integrations']['lineage']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['integrations']['lineage']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIdIndexKey(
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
                ReturnType<typeof client.api.v3.accounts>['projects']
              >['integrations']['lineage']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .projects(params2)
          .integrations.lineage(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v3.accounts>['projects']
          >['integrations']['lineage']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['integrations']['lineage']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v3.accounts>['projects']
              >['integrations']['lineage']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['integrations']['lineage']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIdIndexKey(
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
                ReturnType<typeof client.api.v3.accounts>['projects']
              >['integrations']['lineage']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .projects(params2)
          .integrations.lineage(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIdIndexKey() {
  return [
    'api',
    '/api/v3/accounts/{account_id}/projects/{project_id}/integrations/lineage/{id}/',
    'DELETE',
  ] as const
}

export function useDeleteApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v3.accounts>['projects']
          >['integrations']['lineage']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['integrations']['lineage']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v3.accounts>['projects']
              >['integrations']['lineage']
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
            ReturnType<
              ReturnType<typeof client.api.v3.accounts>['projects']
            >['integrations']['lineage']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v3.accounts>['projects']
            >['integrations']['lineage']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v3.accounts>['projects']
              >['integrations']['lineage']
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
            ReturnType<
              ReturnType<typeof client.api.v3.accounts>['projects']
            >['integrations']['lineage']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v3.accounts>['projects']
            >['integrations']['lineage']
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
                ReturnType<
                  ReturnType<typeof client.api.v3.accounts>['projects']
                >['integrations']['lineage']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v3.accounts>['projects']
                >['integrations']['lineage']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .projects(params2)
          .integrations.lineage(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIdIndexKey() {
  return [
    'api',
    '/api/v3/accounts/{account_id}/projects/{project_id}/integrations/lineage/{id}/',
    'PATCH',
  ] as const
}

export function usePatchApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v3.accounts>['projects']
          >['integrations']['lineage']
        >['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['integrations']['lineage']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v3.accounts>['projects']
              >['integrations']['lineage']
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
              ReturnType<typeof client.api.v3.accounts>['projects']
            >['integrations']['lineage']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v3.accounts>['projects']
            >['integrations']['lineage']
          >['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPatchApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v3.accounts>['projects']
              >['integrations']['lineage']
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
              ReturnType<typeof client.api.v3.accounts>['projects']
            >['integrations']['lineage']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v3.accounts>['projects']
            >['integrations']['lineage']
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
                  ReturnType<typeof client.api.v3.accounts>['projects']
                >['integrations']['lineage']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v3.accounts>['projects']
                >['integrations']['lineage']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .projects(params2)
          .integrations.lineage(params3)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIdCollectionsIndexKey(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['integrations']['lineage']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['integrations']['lineage']
    >['collections']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v3/accounts/{account_id}/projects/{project_id}/integrations/lineage/{id}/collections/',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function useGetApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIdCollectionsIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v3.accounts>['projects']
          >['integrations']['lineage']
        >['collections']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['integrations']['lineage']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v3.accounts>['projects']
              >['integrations']['lineage']
            >['collections']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['integrations']['lineage']
      >['collections']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIdCollectionsIndexKey(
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
                ReturnType<typeof client.api.v3.accounts>['projects']
              >['integrations']['lineage']
            >['collections']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .projects(params2)
          .integrations.lineage(params3)
          .collections.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIdCollectionsIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v3.accounts>['projects']
          >['integrations']['lineage']
        >['collections']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['integrations']['lineage']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v3.accounts>['projects']
              >['integrations']['lineage']
            >['collections']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['integrations']['lineage']
      >['collections']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIdCollectionsIndexKey(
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
                ReturnType<typeof client.api.v3.accounts>['projects']
              >['integrations']['lineage']
            >['collections']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .projects(params2)
          .integrations.lineage(params3)
          .collections.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIdCollectionsCollectionIdIndexKey(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['integrations']['lineage']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['integrations']['lineage']
    >['collections']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['integrations']['lineage']
      >['collections']
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v3/accounts/{account_id}/projects/{project_id}/integrations/lineage/{id}/collections/{collection_id}/',
    params,
    params2,
    params3,
    params4,
    keyArgs,
  ] as const
}

export function useGetApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIdCollectionsCollectionIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v3.accounts>['projects']
            >['integrations']['lineage']
          >['collections']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['integrations']['lineage']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['integrations']['lineage']
    >['collections']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v3.accounts>['projects']
                >['integrations']['lineage']
              >['collections']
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
            ReturnType<typeof client.api.v3.accounts>['projects']
          >['integrations']['lineage']
        >['collections']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIdCollectionsCollectionIdIndexKey(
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
                  ReturnType<typeof client.api.v3.accounts>['projects']
                >['integrations']['lineage']
              >['collections']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .projects(params2)
          .integrations.lineage(params3)
          .collections(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIdCollectionsCollectionIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v3.accounts>['projects']
            >['integrations']['lineage']
          >['collections']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['integrations']['lineage']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['integrations']['lineage']
    >['collections']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v3.accounts>['projects']
                >['integrations']['lineage']
              >['collections']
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
            ReturnType<typeof client.api.v3.accounts>['projects']
          >['integrations']['lineage']
        >['collections']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIdCollectionsCollectionIdIndexKey(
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
                  ReturnType<typeof client.api.v3.accounts>['projects']
                >['integrations']['lineage']
              >['collections']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .projects(params2)
          .integrations.lineage(params3)
          .collections(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIdSelectionsKey() {
  return [
    'api',
    '/api/v3/accounts/{account_id}/projects/{project_id}/integrations/lineage/{id}/selections',
    'POST',
  ] as const
}

export function usePostApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIdSelections<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v3.accounts>['projects']
          >['integrations']['lineage']
        >['selections']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['integrations']['lineage']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v3.accounts>['projects']
              >['integrations']['lineage']
            >['selections']['post']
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
              ReturnType<typeof client.api.v3.accounts>['projects']
            >['integrations']['lineage']
          >['selections']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v3.accounts>['projects']
            >['integrations']['lineage']
          >['selections']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIdSelectionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v3.accounts>['projects']
              >['integrations']['lineage']
            >['selections']['post']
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
              ReturnType<typeof client.api.v3.accounts>['projects']
            >['integrations']['lineage']
          >['selections']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v3.accounts>['projects']
            >['integrations']['lineage']
          >['selections']['post']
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
                  ReturnType<typeof client.api.v3.accounts>['projects']
                >['integrations']['lineage']
              >['selections']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v3.accounts>['projects']
                >['integrations']['lineage']
              >['selections']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .projects(params2)
          .integrations.lineage(params3)
          .selections.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV3AccountsAccountIdProjectsProjectIdManagedRepositoriesIndexKey() {
  return [
    'api',
    '/api/v3/accounts/{account_id}/projects/{project_id}/managed-repositories/',
    'POST',
  ] as const
}

export function usePostApiV3AccountsAccountIdProjectsProjectIdManagedRepositoriesIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v3.accounts>['projects']
        >['managed-repositories']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v3.accounts>['projects']
            >['managed-repositories']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v3.accounts>['projects']
          >['managed-repositories']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v3.accounts>['projects']
          >['managed-repositories']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostApiV3AccountsAccountIdProjectsProjectIdManagedRepositoriesIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v3.accounts>['projects']
            >['managed-repositories']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v3.accounts>['projects']
          >['managed-repositories']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v3.accounts>['projects']
          >['managed-repositories']['post']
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
                ReturnType<typeof client.api.v3.accounts>['projects']
              >['managed-repositories']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v3.accounts>['projects']
              >['managed-repositories']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .projects(params2)
          ['managed-repositories'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV3AccountsAccountIdProjectsProjectIdManagedRepositoriesRepositoryIdDownloadIndexKey(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['managed-repositories']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['managed-repositories']
    >['download']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v3/accounts/{account_id}/projects/{project_id}/managed-repositories/{repository_id}/download/',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function useGetApiV3AccountsAccountIdProjectsProjectIdManagedRepositoriesRepositoryIdDownloadIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['managed-repositories']
        >['download']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['managed-repositories']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v3.accounts>['projects']
              >['managed-repositories']
            >['download']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['managed-repositories']
      >['download']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdProjectsProjectIdManagedRepositoriesRepositoryIdDownloadIndexKey(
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
                ReturnType<typeof client.api.v3.accounts>['projects']
              >['managed-repositories']
            >['download']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .projects(params2)
          ['managed-repositories'](params3)
          .download.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3AccountsAccountIdProjectsProjectIdManagedRepositoriesRepositoryIdDownloadIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['managed-repositories']
        >['download']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['managed-repositories']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v3.accounts>['projects']
              >['managed-repositories']
            >['download']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['managed-repositories']
      >['download']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdProjectsProjectIdManagedRepositoriesRepositoryIdDownloadIndexKey(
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
                ReturnType<typeof client.api.v3.accounts>['projects']
              >['managed-repositories']
            >['download']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .projects(params2)
          ['managed-repositories'](params3)
          .download.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV3AccountsAccountIdProjectsProjectIdProfilesIndexKey(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['profiles']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v3/accounts/{account_id}/projects/{project_id}/profiles/',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetApiV3AccountsAccountIdProjectsProjectIdProfilesIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['profiles']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['profiles']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['profiles']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdProjectsProjectIdProfilesIndexKey(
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
            ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['profiles']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .projects(params2)
          .profiles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3AccountsAccountIdProjectsProjectIdProfilesIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['profiles']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['profiles']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['profiles']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdProjectsProjectIdProfilesIndexKey(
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
            ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['profiles']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .projects(params2)
          .profiles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV3AccountsAccountIdProjectsProjectIdProfilesIndexKey() {
  return ['api', '/api/v3/accounts/{account_id}/projects/{project_id}/profiles/', 'POST'] as const
}

export function usePostApiV3AccountsAccountIdProjectsProjectIdProfilesIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['profiles']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['profiles']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['profiles']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['profiles']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV3AccountsAccountIdProjectsProjectIdProfilesIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['profiles']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['profiles']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['profiles']['post']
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
              ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['profiles']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['profiles']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .projects(params2)
          .profiles.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV3AccountsAccountIdProjectsProjectIdProfilesIdIndexKey(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['profiles']
  >[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['profiles']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v3/accounts/{account_id}/projects/{project_id}/profiles/{id}/',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function useGetApiV3AccountsAccountIdProjectsProjectIdProfilesIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['profiles']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['profiles']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['profiles']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['profiles']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdProjectsProjectIdProfilesIdIndexKey(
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
              ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['profiles']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .projects(params2)
          .profiles(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3AccountsAccountIdProjectsProjectIdProfilesIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['profiles']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['profiles']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['profiles']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['profiles']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdProjectsProjectIdProfilesIdIndexKey(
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
              ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['profiles']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .projects(params2)
          .profiles(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiV3AccountsAccountIdProjectsProjectIdProfilesIdIndexKey() {
  return [
    'api',
    '/api/v3/accounts/{account_id}/projects/{project_id}/profiles/{id}/',
    'DELETE',
  ] as const
}

export function useDeleteApiV3AccountsAccountIdProjectsProjectIdProfilesIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['profiles']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['profiles']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['profiles']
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
            ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['profiles']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['profiles']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV3AccountsAccountIdProjectsProjectIdProfilesIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['profiles']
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
            ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['profiles']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['profiles']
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
                ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['profiles']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['profiles']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .projects(params2)
          .profiles(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiV3AccountsAccountIdProjectsProjectIdProfilesIdIndexKey() {
  return [
    'api',
    '/api/v3/accounts/{account_id}/projects/{project_id}/profiles/{id}/',
    'PATCH',
  ] as const
}

export function usePatchApiV3AccountsAccountIdProjectsProjectIdProfilesIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['profiles']
        >['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['profiles']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['profiles']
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
            ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['profiles']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['profiles']
          >['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiV3AccountsAccountIdProjectsProjectIdProfilesIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['profiles']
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
            ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['profiles']
          >['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['profiles']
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
                ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['profiles']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['profiles']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .projects(params2)
          .profiles(params3)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV3AccountsAccountIdProjectsProjectIdRepositoriesIndexKey(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['repositories']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v3/accounts/{account_id}/projects/{project_id}/repositories/',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetApiV3AccountsAccountIdProjectsProjectIdRepositoriesIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['repositories']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['repositories']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['repositories']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdProjectsProjectIdRepositoriesIndexKey(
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
            ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['repositories']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .projects(params2)
          .repositories.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3AccountsAccountIdProjectsProjectIdRepositoriesIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['repositories']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['repositories']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['repositories']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdProjectsProjectIdRepositoriesIndexKey(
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
            ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['repositories']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .projects(params2)
          .repositories.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV3AccountsAccountIdProjectsProjectIdRepositoriesIndexKey() {
  return [
    'api',
    '/api/v3/accounts/{account_id}/projects/{project_id}/repositories/',
    'POST',
  ] as const
}

export function usePostApiV3AccountsAccountIdProjectsProjectIdRepositoriesIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['repositories']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v3.accounts>['projects']
            >['repositories']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['repositories']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['repositories']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV3AccountsAccountIdProjectsProjectIdRepositoriesIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v3.accounts>['projects']
            >['repositories']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['repositories']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['repositories']['post']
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
                ReturnType<typeof client.api.v3.accounts>['projects']
              >['repositories']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v3.accounts>['projects']
              >['repositories']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .projects(params2)
          .repositories.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV3AccountsAccountIdProjectsProjectIdRepositoriesIdIndexKey(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['repositories']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['repositories']
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v3/accounts/{account_id}/projects/{project_id}/repositories/{id}/',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function useGetApiV3AccountsAccountIdProjectsProjectIdRepositoriesIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['repositories']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['repositories']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['repositories']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['repositories']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdProjectsProjectIdRepositoriesIdIndexKey(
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
              ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['repositories']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .projects(params2)
          .repositories(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3AccountsAccountIdProjectsProjectIdRepositoriesIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['repositories']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['repositories']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['repositories']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['repositories']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdProjectsProjectIdRepositoriesIdIndexKey(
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
              ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['repositories']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .projects(params2)
          .repositories(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV3AccountsAccountIdProjectsProjectIdRepositoriesIdIndexKey() {
  return [
    'api',
    '/api/v3/accounts/{account_id}/projects/{project_id}/repositories/{id}/',
    'POST',
  ] as const
}

export function usePostApiV3AccountsAccountIdProjectsProjectIdRepositoriesIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['repositories']
        >['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['repositories']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['repositories']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['repositories']
          >['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['repositories']
          >['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV3AccountsAccountIdProjectsProjectIdRepositoriesIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['repositories']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['repositories']
          >['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['repositories']
          >['post']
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
                ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['repositories']
              >['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['repositories']
              >['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .projects(params2)
          .repositories(params3)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV3AccountsAccountIdProjectsProjectIdRepositoriesIdIndexKey() {
  return [
    'api',
    '/api/v3/accounts/{account_id}/projects/{project_id}/repositories/{id}/',
    'DELETE',
  ] as const
}

export function useDeleteApiV3AccountsAccountIdProjectsProjectIdRepositoriesIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['repositories']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['repositories']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['repositories']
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
            ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['repositories']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['repositories']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteApiV3AccountsAccountIdProjectsProjectIdRepositoriesIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['repositories']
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
            ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['repositories']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['repositories']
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
                ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['repositories']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['repositories']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .projects(params2)
          .repositories(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV3AccountsAccountIdScimConfigIndexKey(
  params: Parameters<typeof client.api.v3.accounts>[0],
  options?: Parameters<ReturnType<typeof client.api.v3.accounts>['scim-config']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/accounts/{account_id}/scim-config/', params, keyArgs] as const
}

export function useGetApiV3AccountsAccountIdScimConfigIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['scim-config']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['scim-config']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v3.accounts>['scim-config']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdScimConfigIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['scim-config']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          ['scim-config'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3AccountsAccountIdScimConfigIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['scim-config']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['scim-config']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v3.accounts>['scim-config']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdScimConfigIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['scim-config']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          ['scim-config'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV3AccountsAccountIdScimConfigIndexKey() {
  return ['api', '/api/v3/accounts/{account_id}/scim-config/', 'POST'] as const
}

export function usePostApiV3AccountsAccountIdScimConfigIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['scim-config']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['scim-config']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v3.accounts>['scim-config']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.accounts>['scim-config']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV3AccountsAccountIdScimConfigIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['scim-config']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v3.accounts>['scim-config']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.accounts>['scim-config']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v3.accounts>['scim-config']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v3.accounts>['scim-config']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3
          .accounts(params)
          ['scim-config'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV3AccountsAccountIdScimConfigTokensIndexKey(
  params: Parameters<typeof client.api.v3.accounts>[0],
  options?: Parameters<
    ReturnType<typeof client.api.v3.accounts>['scim-config']['tokens']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/accounts/{account_id}/scim-config/tokens/', params, keyArgs] as const
}

export function useGetApiV3AccountsAccountIdScimConfigTokensIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['scim-config']['tokens']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['scim-config']['tokens']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.api.v3.accounts>['scim-config']['tokens']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdScimConfigTokensIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['scim-config']['tokens']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          ['scim-config'].tokens.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3AccountsAccountIdScimConfigTokensIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['scim-config']['tokens']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['scim-config']['tokens']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.api.v3.accounts>['scim-config']['tokens']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdScimConfigTokensIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['scim-config']['tokens']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          ['scim-config'].tokens.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV3AccountsAccountIdScimConfigTokensIndexKey() {
  return ['api', '/api/v3/accounts/{account_id}/scim-config/tokens/', 'POST'] as const
}

export function usePostApiV3AccountsAccountIdScimConfigTokensIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['scim-config']['tokens']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['scim-config']['tokens']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v3.accounts>['scim-config']['tokens']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v3.accounts>['scim-config']['tokens']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV3AccountsAccountIdScimConfigTokensIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['scim-config']['tokens']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v3.accounts>['scim-config']['tokens']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v3.accounts>['scim-config']['tokens']['post']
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
              ReturnType<typeof client.api.v3.accounts>['scim-config']['tokens']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v3.accounts>['scim-config']['tokens']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3
          .accounts(params)
          ['scim-config'].tokens.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV3AccountsAccountIdScimConfigTokensIdIndexKey(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['scim-config']['tokens']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['scim-config']['tokens']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v3/accounts/{account_id}/scim-config/tokens/{id}/',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetApiV3AccountsAccountIdScimConfigTokensIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['scim-config']['tokens']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['scim-config']['tokens']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['scim-config']['tokens']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['scim-config']['tokens']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdScimConfigTokensIdIndexKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['scim-config']['tokens']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          ['scim-config'].tokens(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3AccountsAccountIdScimConfigTokensIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['scim-config']['tokens']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['scim-config']['tokens']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['scim-config']['tokens']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['scim-config']['tokens']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdScimConfigTokensIdIndexKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['scim-config']['tokens']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          ['scim-config'].tokens(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiV3AccountsAccountIdScimConfigTokensIdIndexKey() {
  return ['api', '/api/v3/accounts/{account_id}/scim-config/tokens/{id}/', 'DELETE'] as const
}

export function useDeleteApiV3AccountsAccountIdScimConfigTokensIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['scim-config']['tokens']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['scim-config']['tokens']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['scim-config']['tokens']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['scim-config']['tokens']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['scim-config']['tokens']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV3AccountsAccountIdScimConfigTokensIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['scim-config']['tokens']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['scim-config']['tokens']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['scim-config']['tokens']>['delete']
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
                ReturnType<typeof client.api.v3.accounts>['scim-config']['tokens']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v3.accounts>['scim-config']['tokens']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3
          .accounts(params)
          ['scim-config'].tokens(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV3AccountsAccountIdScimV2GroupsKey(
  params: Parameters<typeof client.api.v3.accounts>[0],
  options?: Parameters<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Groups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/accounts/{account_id}/scim/v2/Groups', params, keyArgs] as const
}

export function useGetApiV3AccountsAccountIdScimV2Groups<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Groups']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Groups']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Groups']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdScimV2GroupsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Groups']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .scim.v2.Groups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3AccountsAccountIdScimV2Groups<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Groups']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Groups']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Groups']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdScimV2GroupsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Groups']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .scim.v2.Groups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV3AccountsAccountIdScimV2GroupsKey() {
  return ['api', '/api/v3/accounts/{account_id}/scim/v2/Groups', 'POST'] as const
}

export function usePostApiV3AccountsAccountIdScimV2Groups<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Groups']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Groups']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Groups']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Groups']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV3AccountsAccountIdScimV2GroupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Groups']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Groups']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Groups']['post']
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
              ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Groups']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Groups']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .scim.v2.Groups.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV3AccountsAccountIdScimV2GroupsGroupIdKey(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Groups']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Groups']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v3/accounts/{account_id}/scim/v2/Groups/{group_id}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetApiV3AccountsAccountIdScimV2GroupsGroupId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Groups']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Groups']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Groups']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Groups']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdScimV2GroupsGroupIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Groups']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .scim.v2.Groups(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3AccountsAccountIdScimV2GroupsGroupId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Groups']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Groups']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Groups']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Groups']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdScimV2GroupsGroupIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Groups']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .scim.v2.Groups(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV3AccountsAccountIdScimV2GroupsGroupIdKey() {
  return ['api', '/api/v3/accounts/{account_id}/scim/v2/Groups/{group_id}', 'PUT'] as const
}

export function usePutApiV3AccountsAccountIdScimV2GroupsGroupId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Groups']>['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Groups']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Groups']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Groups']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Groups']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV3AccountsAccountIdScimV2GroupsGroupIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Groups']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Groups']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Groups']>['put']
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
              ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Groups']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Groups']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .scim.v2.Groups(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV3AccountsAccountIdScimV2GroupsGroupIdKey() {
  return ['api', '/api/v3/accounts/{account_id}/scim/v2/Groups/{group_id}', 'DELETE'] as const
}

export function useDeleteApiV3AccountsAccountIdScimV2GroupsGroupId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Groups']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Groups']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Groups']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Groups']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Groups']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV3AccountsAccountIdScimV2GroupsGroupIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Groups']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Groups']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Groups']>['delete']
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
                ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Groups']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Groups']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .scim.v2.Groups(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiV3AccountsAccountIdScimV2GroupsGroupIdKey() {
  return ['api', '/api/v3/accounts/{account_id}/scim/v2/Groups/{group_id}', 'PATCH'] as const
}

export function usePatchApiV3AccountsAccountIdScimV2GroupsGroupId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Groups']>['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Groups']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Groups']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Groups']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Groups']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiV3AccountsAccountIdScimV2GroupsGroupIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Groups']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Groups']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Groups']>['patch']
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
              ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Groups']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Groups']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .scim.v2.Groups(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV3AccountsAccountIdScimV2ResourceTypesKey(
  params: Parameters<typeof client.api.v3.accounts>[0],
  options?: Parameters<
    ReturnType<typeof client.api.v3.accounts>['scim']['v2']['ResourceTypes']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/accounts/{account_id}/scim/v2/ResourceTypes', params, keyArgs] as const
}

export function useGetApiV3AccountsAccountIdScimV2ResourceTypes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['ResourceTypes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v3.accounts>['scim']['v2']['ResourceTypes']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.api.v3.accounts>['scim']['v2']['ResourceTypes']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdScimV2ResourceTypesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v3.accounts>['scim']['v2']['ResourceTypes']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .scim.v2.ResourceTypes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3AccountsAccountIdScimV2ResourceTypes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['ResourceTypes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v3.accounts>['scim']['v2']['ResourceTypes']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.api.v3.accounts>['scim']['v2']['ResourceTypes']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdScimV2ResourceTypesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v3.accounts>['scim']['v2']['ResourceTypes']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .scim.v2.ResourceTypes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV3AccountsAccountIdScimV2ResourceTypesResourceTypeKey(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['ResourceTypes']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['ResourceTypes']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v3/accounts/{account_id}/scim/v2/ResourceTypes/{resource_type}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetApiV3AccountsAccountIdScimV2ResourceTypesResourceType<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['ResourceTypes']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['ResourceTypes']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v3.accounts>['scim']['v2']['ResourceTypes']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['ResourceTypes']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdScimV2ResourceTypesResourceTypeKey(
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
              ReturnType<typeof client.api.v3.accounts>['scim']['v2']['ResourceTypes']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .scim.v2.ResourceTypes(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3AccountsAccountIdScimV2ResourceTypesResourceType<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['ResourceTypes']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['ResourceTypes']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v3.accounts>['scim']['v2']['ResourceTypes']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['ResourceTypes']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdScimV2ResourceTypesResourceTypeKey(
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
              ReturnType<typeof client.api.v3.accounts>['scim']['v2']['ResourceTypes']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .scim.v2.ResourceTypes(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV3AccountsAccountIdScimV2SchemasKey(
  params: Parameters<typeof client.api.v3.accounts>[0],
  options?: Parameters<
    ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Schemas']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/accounts/{account_id}/scim/v2/Schemas', params, keyArgs] as const
}

export function useGetApiV3AccountsAccountIdScimV2Schemas<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Schemas']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Schemas']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Schemas']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdScimV2SchemasKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Schemas']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .scim.v2.Schemas.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3AccountsAccountIdScimV2Schemas<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Schemas']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Schemas']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Schemas']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdScimV2SchemasKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Schemas']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .scim.v2.Schemas.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV3AccountsAccountIdScimV2SchemasSchemaUriKey(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Schemas']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Schemas']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v3/accounts/{account_id}/scim/v2/Schemas/{schema_uri}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetApiV3AccountsAccountIdScimV2SchemasSchemaUri<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Schemas']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Schemas']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Schemas']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Schemas']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdScimV2SchemasSchemaUriKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Schemas']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .scim.v2.Schemas(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3AccountsAccountIdScimV2SchemasSchemaUri<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Schemas']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Schemas']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Schemas']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Schemas']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdScimV2SchemasSchemaUriKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Schemas']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .scim.v2.Schemas(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV3AccountsAccountIdScimV2ServiceProviderConfigKey(
  params: Parameters<typeof client.api.v3.accounts>[0],
  options?: Parameters<
    ReturnType<typeof client.api.v3.accounts>['scim']['v2']['ServiceProviderConfig']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v3/accounts/{account_id}/scim/v2/ServiceProviderConfig',
    params,
    keyArgs,
  ] as const
}

export function useGetApiV3AccountsAccountIdScimV2ServiceProviderConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.v3.accounts>['scim']['v2']['ServiceProviderConfig']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v3.accounts>['scim']['v2']['ServiceProviderConfig']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.api.v3.accounts>['scim']['v2']['ServiceProviderConfig']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdScimV2ServiceProviderConfigKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v3.accounts>['scim']['v2']['ServiceProviderConfig']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .scim.v2.ServiceProviderConfig.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3AccountsAccountIdScimV2ServiceProviderConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.v3.accounts>['scim']['v2']['ServiceProviderConfig']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v3.accounts>['scim']['v2']['ServiceProviderConfig']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.api.v3.accounts>['scim']['v2']['ServiceProviderConfig']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdScimV2ServiceProviderConfigKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v3.accounts>['scim']['v2']['ServiceProviderConfig']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .scim.v2.ServiceProviderConfig.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV3AccountsAccountIdScimV2UsersKey(
  params: Parameters<typeof client.api.v3.accounts>[0],
  options?: Parameters<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Users']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/accounts/{account_id}/scim/v2/Users', params, keyArgs] as const
}

export function useGetApiV3AccountsAccountIdScimV2Users<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Users']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Users']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Users']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdScimV2UsersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Users']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .scim.v2.Users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3AccountsAccountIdScimV2Users<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Users']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Users']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Users']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdScimV2UsersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Users']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .scim.v2.Users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV3AccountsAccountIdScimV2UsersKey() {
  return ['api', '/api/v3/accounts/{account_id}/scim/v2/Users', 'POST'] as const
}

export function usePostApiV3AccountsAccountIdScimV2Users<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Users']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Users']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Users']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Users']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV3AccountsAccountIdScimV2UsersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Users']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Users']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Users']['post']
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
              ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Users']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Users']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .scim.v2.Users.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV3AccountsAccountIdScimV2UsersUserIdKey(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Users']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Users']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v3/accounts/{account_id}/scim/v2/Users/{user_id}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetApiV3AccountsAccountIdScimV2UsersUserId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Users']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Users']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Users']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Users']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdScimV2UsersUserIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Users']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .scim.v2.Users(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3AccountsAccountIdScimV2UsersUserId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Users']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Users']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Users']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Users']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdScimV2UsersUserIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Users']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .scim.v2.Users(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV3AccountsAccountIdScimV2UsersUserIdKey() {
  return ['api', '/api/v3/accounts/{account_id}/scim/v2/Users/{user_id}', 'PUT'] as const
}

export function usePutApiV3AccountsAccountIdScimV2UsersUserId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Users']>['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Users']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Users']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Users']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Users']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV3AccountsAccountIdScimV2UsersUserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Users']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Users']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Users']>['put']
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
              ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Users']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Users']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .scim.v2.Users(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV3AccountsAccountIdScimV2UsersUserIdKey() {
  return ['api', '/api/v3/accounts/{account_id}/scim/v2/Users/{user_id}', 'DELETE'] as const
}

export function useDeleteApiV3AccountsAccountIdScimV2UsersUserId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Users']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Users']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Users']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Users']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Users']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV3AccountsAccountIdScimV2UsersUserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Users']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Users']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Users']>['delete']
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
              ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Users']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Users']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .scim.v2.Users(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiV3AccountsAccountIdScimV2UsersUserIdKey() {
  return ['api', '/api/v3/accounts/{account_id}/scim/v2/Users/{user_id}', 'PATCH'] as const
}

export function usePatchApiV3AccountsAccountIdScimV2UsersUserId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Users']>['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Users']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Users']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Users']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Users']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiV3AccountsAccountIdScimV2UsersUserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Users']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Users']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Users']>['patch']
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
              ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Users']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Users']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .scim.v2.Users(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV3AccountsAccountIdSemanticLayerCredentialsIndexKey(
  params: Parameters<typeof client.api.v3.accounts>[0],
  options?: Parameters<
    ReturnType<typeof client.api.v3.accounts>['semantic-layer-credentials']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v3/accounts/{account_id}/semantic-layer-credentials/',
    params,
    keyArgs,
  ] as const
}

export function useGetApiV3AccountsAccountIdSemanticLayerCredentialsIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['semantic-layer-credentials']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['semantic-layer-credentials']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.api.v3.accounts>['semantic-layer-credentials']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdSemanticLayerCredentialsIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['semantic-layer-credentials']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          ['semantic-layer-credentials'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3AccountsAccountIdSemanticLayerCredentialsIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['semantic-layer-credentials']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['semantic-layer-credentials']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.api.v3.accounts>['semantic-layer-credentials']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdSemanticLayerCredentialsIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['semantic-layer-credentials']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          ['semantic-layer-credentials'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV3AccountsAccountIdServiceTokensIndexKey(
  params: Parameters<typeof client.api.v3.accounts>[0],
  options?: Parameters<ReturnType<typeof client.api.v3.accounts>['service-tokens']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/accounts/{account_id}/service-tokens/', params, keyArgs] as const
}

export function useGetApiV3AccountsAccountIdServiceTokensIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['service-tokens']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['service-tokens']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v3.accounts>['service-tokens']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdServiceTokensIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['service-tokens']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          ['service-tokens'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3AccountsAccountIdServiceTokensIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['service-tokens']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['service-tokens']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v3.accounts>['service-tokens']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdServiceTokensIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['service-tokens']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          ['service-tokens'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV3AccountsAccountIdServiceTokensIndexKey() {
  return ['api', '/api/v3/accounts/{account_id}/service-tokens/', 'POST'] as const
}

export function usePostApiV3AccountsAccountIdServiceTokensIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['service-tokens']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['service-tokens']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v3.accounts>['service-tokens']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.accounts>['service-tokens']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV3AccountsAccountIdServiceTokensIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['service-tokens']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v3.accounts>['service-tokens']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.accounts>['service-tokens']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v3.accounts>['service-tokens']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v3.accounts>['service-tokens']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3
          .accounts(params)
          ['service-tokens'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV3AccountsAccountIdServiceTokensIdIndexKey(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['service-tokens']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['service-tokens']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v3/accounts/{account_id}/service-tokens/{id}/',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetApiV3AccountsAccountIdServiceTokensIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['service-tokens']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['service-tokens']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['service-tokens']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['service-tokens']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdServiceTokensIdIndexKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['service-tokens']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          ['service-tokens'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3AccountsAccountIdServiceTokensIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['service-tokens']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['service-tokens']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['service-tokens']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['service-tokens']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdServiceTokensIdIndexKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['service-tokens']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          ['service-tokens'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV3AccountsAccountIdServiceTokensIdIndexKey() {
  return ['api', '/api/v3/accounts/{account_id}/service-tokens/{id}/', 'PUT'] as const
}

export function usePutApiV3AccountsAccountIdServiceTokensIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['service-tokens']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['service-tokens']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['service-tokens']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['service-tokens']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['service-tokens']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV3AccountsAccountIdServiceTokensIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['service-tokens']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['service-tokens']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['service-tokens']>['put']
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
              ReturnType<ReturnType<typeof client.api.v3.accounts>['service-tokens']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['service-tokens']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3
          .accounts(params)
          ['service-tokens'](params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV3AccountsAccountIdServiceTokensIdIndexKey() {
  return ['api', '/api/v3/accounts/{account_id}/service-tokens/{id}/', 'DELETE'] as const
}

export function useDeleteApiV3AccountsAccountIdServiceTokensIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['service-tokens']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['service-tokens']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['service-tokens']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['service-tokens']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['service-tokens']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV3AccountsAccountIdServiceTokensIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['service-tokens']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['service-tokens']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['service-tokens']>['delete']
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
              ReturnType<ReturnType<typeof client.api.v3.accounts>['service-tokens']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['service-tokens']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3
          .accounts(params)
          ['service-tokens'](params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV3AccountsAccountIdServiceTokensServiceTokenIdPermissionsIndexKey(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['service-tokens']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['service-tokens']>['permissions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v3/accounts/{account_id}/service-tokens/{service_token_id}/permissions/',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetApiV3AccountsAccountIdServiceTokensServiceTokenIdPermissionsIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v3.accounts>['service-tokens']
        >['permissions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['service-tokens']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v3.accounts>['service-tokens']
            >['permissions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['service-tokens']>['permissions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdServiceTokensServiceTokenIdPermissionsIndexKey(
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
              ReturnType<typeof client.api.v3.accounts>['service-tokens']
            >['permissions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          ['service-tokens'](params2)
          .permissions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3AccountsAccountIdServiceTokensServiceTokenIdPermissionsIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v3.accounts>['service-tokens']
        >['permissions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['service-tokens']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v3.accounts>['service-tokens']
            >['permissions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['service-tokens']>['permissions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdServiceTokensServiceTokenIdPermissionsIndexKey(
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
              ReturnType<typeof client.api.v3.accounts>['service-tokens']
            >['permissions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          ['service-tokens'](params2)
          .permissions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV3AccountsAccountIdUsersIndexKey(
  params: Parameters<typeof client.api.v3.accounts>[0],
  options?: Parameters<ReturnType<typeof client.api.v3.accounts>['users']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/accounts/{account_id}/users/', params, keyArgs] as const
}

export function useGetApiV3AccountsAccountIdUsersIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['users']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v3.accounts>['users']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdUsersIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['users']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.accounts(params).users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3AccountsAccountIdUsersIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['users']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v3.accounts>['users']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdUsersIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['users']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.accounts(params).users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV3AccountsAccountIdUsersIdIndexKey(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['users']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.api.v3.accounts>['users']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/accounts/{account_id}/users/{id}/', params, params2, keyArgs] as const
}

export function useGetApiV3AccountsAccountIdUsersIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['users']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['users']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['users']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v3.accounts>['users']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdUsersIdIndexKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['users']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .users(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3AccountsAccountIdUsersIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['users']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['users']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['users']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v3.accounts>['users']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdUsersIdIndexKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['users']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .users(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV3AccountsAccountIdUsersUserIdAccountApikeysIndexKey(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['users']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['users']>['account-apikeys']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v3/accounts/{account_id}/users/{user_id}/account-apikeys/',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetApiV3AccountsAccountIdUsersUserIdAccountApikeysIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['users']>['account-apikeys']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['users']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['users']>['account-apikeys']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['users']>['account-apikeys']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdUsersUserIdAccountApikeysIndexKey(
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
            ReturnType<ReturnType<typeof client.api.v3.accounts>['users']>['account-apikeys']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .users(params2)
          ['account-apikeys'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3AccountsAccountIdUsersUserIdAccountApikeysIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['users']>['account-apikeys']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['users']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['users']>['account-apikeys']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['users']>['account-apikeys']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdUsersUserIdAccountApikeysIndexKey(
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
            ReturnType<ReturnType<typeof client.api.v3.accounts>['users']>['account-apikeys']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .users(params2)
          ['account-apikeys'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV3AccountsAccountIdUsersUserIdAccountApikeysIndexKey() {
  return ['api', '/api/v3/accounts/{account_id}/users/{user_id}/account-apikeys/', 'POST'] as const
}

export function usePostApiV3AccountsAccountIdUsersUserIdAccountApikeysIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['users']>['account-apikeys']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['users']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v3.accounts>['users']
            >['account-apikeys']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['users']>['account-apikeys']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['users']>['account-apikeys']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV3AccountsAccountIdUsersUserIdAccountApikeysIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v3.accounts>['users']
            >['account-apikeys']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['users']>['account-apikeys']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['users']>['account-apikeys']['post']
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
                ReturnType<typeof client.api.v3.accounts>['users']
              >['account-apikeys']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v3.accounts>['users']
              >['account-apikeys']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .users(params2)
          ['account-apikeys'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV3AccountsAccountIdUsersUserIdAccountApikeysIdIndexKey(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['users']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['users']>['account-apikeys']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['users']>['account-apikeys']
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v3/accounts/{account_id}/users/{user_id}/account-apikeys/{id}/',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function useGetApiV3AccountsAccountIdUsersUserIdAccountApikeysIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['users']>['account-apikeys']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['users']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['users']>['account-apikeys']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['users']>['account-apikeys']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['users']>['account-apikeys']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdUsersUserIdAccountApikeysIdIndexKey(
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
              ReturnType<ReturnType<typeof client.api.v3.accounts>['users']>['account-apikeys']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .users(params2)
          ['account-apikeys'](params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3AccountsAccountIdUsersUserIdAccountApikeysIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['users']>['account-apikeys']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['users']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['users']>['account-apikeys']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['users']>['account-apikeys']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['users']>['account-apikeys']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdUsersUserIdAccountApikeysIdIndexKey(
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
              ReturnType<ReturnType<typeof client.api.v3.accounts>['users']>['account-apikeys']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .users(params2)
          ['account-apikeys'](params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV3AccountsAccountIdUsersUserIdAccountApikeysIdIndexKey() {
  return [
    'api',
    '/api/v3/accounts/{account_id}/users/{user_id}/account-apikeys/{id}/',
    'POST',
  ] as const
}

export function usePostApiV3AccountsAccountIdUsersUserIdAccountApikeysIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['users']>['account-apikeys']
        >['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['users']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['users']>['account-apikeys']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['users']>['account-apikeys']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['users']>['account-apikeys']
          >['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['users']>['account-apikeys']
          >['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV3AccountsAccountIdUsersUserIdAccountApikeysIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['users']>['account-apikeys']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['users']>['account-apikeys']
          >['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['users']>['account-apikeys']
          >['post']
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
                ReturnType<ReturnType<typeof client.api.v3.accounts>['users']>['account-apikeys']
              >['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v3.accounts>['users']>['account-apikeys']
              >['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .users(params2)
          ['account-apikeys'](params3)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV3AccountsAccountIdUsersUserIdAccountApikeysIdIndexKey() {
  return [
    'api',
    '/api/v3/accounts/{account_id}/users/{user_id}/account-apikeys/{id}/',
    'DELETE',
  ] as const
}

export function useDeleteApiV3AccountsAccountIdUsersUserIdAccountApikeysIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['users']>['account-apikeys']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['users']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['users']>['account-apikeys']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['users']>['account-apikeys']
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
            ReturnType<ReturnType<typeof client.api.v3.accounts>['users']>['account-apikeys']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['users']>['account-apikeys']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV3AccountsAccountIdUsersUserIdAccountApikeysIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['users']>['account-apikeys']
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
            ReturnType<ReturnType<typeof client.api.v3.accounts>['users']>['account-apikeys']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['users']>['account-apikeys']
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
                ReturnType<ReturnType<typeof client.api.v3.accounts>['users']>['account-apikeys']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v3.accounts>['users']>['account-apikeys']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .users(params2)
          ['account-apikeys'](params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV3AccountsAccountIdWebhooksEventEventIdKey(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['webhooks']['event']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['webhooks']['event']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v3/accounts/{account_id}/webhooks/event/{event_id}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetApiV3AccountsAccountIdWebhooksEventEventId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['webhooks']['event']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['webhooks']['event']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['webhooks']['event']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['webhooks']['event']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdWebhooksEventEventIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['webhooks']['event']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .webhooks.event(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3AccountsAccountIdWebhooksEventEventId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['webhooks']['event']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['webhooks']['event']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['webhooks']['event']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['webhooks']['event']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdWebhooksEventEventIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['webhooks']['event']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .webhooks.event(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV3AccountsAccountIdWebhooksEventEventIdReceiptsKey(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['webhooks']['event']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['webhooks']['event']>['receipts']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v3/accounts/{account_id}/webhooks/event/{event_id}/receipts',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetApiV3AccountsAccountIdWebhooksEventEventIdReceipts<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v3.accounts>['webhooks']['event']
        >['receipts']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['webhooks']['event']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v3.accounts>['webhooks']['event']
            >['receipts']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['webhooks']['event']>['receipts']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdWebhooksEventEventIdReceiptsKey(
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
              ReturnType<typeof client.api.v3.accounts>['webhooks']['event']
            >['receipts']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .webhooks.event(params2)
          .receipts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3AccountsAccountIdWebhooksEventEventIdReceipts<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v3.accounts>['webhooks']['event']
        >['receipts']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['webhooks']['event']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v3.accounts>['webhooks']['event']
            >['receipts']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['webhooks']['event']>['receipts']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdWebhooksEventEventIdReceiptsKey(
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
              ReturnType<typeof client.api.v3.accounts>['webhooks']['event']
            >['receipts']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .webhooks.event(params2)
          .receipts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV3AccountsAccountIdWebhooksReceiptReceiptIdKey(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['webhooks']['receipt']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['webhooks']['receipt']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v3/accounts/{account_id}/webhooks/receipt/{receipt_id}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetApiV3AccountsAccountIdWebhooksReceiptReceiptId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['webhooks']['receipt']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['webhooks']['receipt']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['webhooks']['receipt']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['webhooks']['receipt']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdWebhooksReceiptReceiptIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['webhooks']['receipt']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .webhooks.receipt(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3AccountsAccountIdWebhooksReceiptReceiptId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['webhooks']['receipt']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['webhooks']['receipt']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['webhooks']['receipt']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['webhooks']['receipt']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdWebhooksReceiptReceiptIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['webhooks']['receipt']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .webhooks.receipt(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV3AccountsAccountIdWebhooksSubscriptionSubscriptionIdKey(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['webhooks']['subscription']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['webhooks']['subscription']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v3/accounts/{account_id}/webhooks/subscription/{subscription_id}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetApiV3AccountsAccountIdWebhooksSubscriptionSubscriptionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['webhooks']['subscription']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['webhooks']['subscription']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['webhooks']['subscription']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['webhooks']['subscription']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdWebhooksSubscriptionSubscriptionIdKey(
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
            ReturnType<ReturnType<typeof client.api.v3.accounts>['webhooks']['subscription']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .webhooks.subscription(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3AccountsAccountIdWebhooksSubscriptionSubscriptionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['webhooks']['subscription']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['webhooks']['subscription']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['webhooks']['subscription']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['webhooks']['subscription']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdWebhooksSubscriptionSubscriptionIdKey(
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
            ReturnType<ReturnType<typeof client.api.v3.accounts>['webhooks']['subscription']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .webhooks.subscription(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV3AccountsAccountIdWebhooksSubscriptionSubscriptionIdKey() {
  return [
    'api',
    '/api/v3/accounts/{account_id}/webhooks/subscription/{subscription_id}',
    'PUT',
  ] as const
}

export function usePutApiV3AccountsAccountIdWebhooksSubscriptionSubscriptionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['webhooks']['subscription']>['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['webhooks']['subscription']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['webhooks']['subscription']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['webhooks']['subscription']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['webhooks']['subscription']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV3AccountsAccountIdWebhooksSubscriptionSubscriptionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['webhooks']['subscription']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['webhooks']['subscription']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['webhooks']['subscription']>['put']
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
                ReturnType<typeof client.api.v3.accounts>['webhooks']['subscription']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v3.accounts>['webhooks']['subscription']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .webhooks.subscription(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV3AccountsAccountIdWebhooksSubscriptionSubscriptionIdKey() {
  return [
    'api',
    '/api/v3/accounts/{account_id}/webhooks/subscription/{subscription_id}',
    'DELETE',
  ] as const
}

export function useDeleteApiV3AccountsAccountIdWebhooksSubscriptionSubscriptionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['webhooks']['subscription']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['webhooks']['subscription']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v3.accounts>['webhooks']['subscription']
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
            ReturnType<typeof client.api.v3.accounts>['webhooks']['subscription']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v3.accounts>['webhooks']['subscription']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV3AccountsAccountIdWebhooksSubscriptionSubscriptionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v3.accounts>['webhooks']['subscription']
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
            ReturnType<typeof client.api.v3.accounts>['webhooks']['subscription']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.api.v3.accounts>['webhooks']['subscription']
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
                ReturnType<typeof client.api.v3.accounts>['webhooks']['subscription']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v3.accounts>['webhooks']['subscription']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .webhooks.subscription(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV3AccountsAccountIdWebhooksSubscriptionSubscriptionIdEventEventIdReceiptKey(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['webhooks']['subscription']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['webhooks']['subscription']>['event']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['webhooks']['subscription']>['event']
    >['receipt']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v3/accounts/{account_id}/webhooks/subscription/{subscription_id}/event/{event_id}/receipt',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function useGetApiV3AccountsAccountIdWebhooksSubscriptionSubscriptionIdEventEventIdReceipt<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['webhooks']['subscription']>['event']
        >['receipt']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['webhooks']['subscription']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['webhooks']['subscription']>['event']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v3.accounts>['webhooks']['subscription']
              >['event']
            >['receipt']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['webhooks']['subscription']>['event']
      >['receipt']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdWebhooksSubscriptionSubscriptionIdEventEventIdReceiptKey(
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
                ReturnType<typeof client.api.v3.accounts>['webhooks']['subscription']
              >['event']
            >['receipt']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .webhooks.subscription(params2)
          .event(params3)
          .receipt.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3AccountsAccountIdWebhooksSubscriptionSubscriptionIdEventEventIdReceipt<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['webhooks']['subscription']>['event']
        >['receipt']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['webhooks']['subscription']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['webhooks']['subscription']>['event']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v3.accounts>['webhooks']['subscription']
              >['event']
            >['receipt']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['webhooks']['subscription']>['event']
      >['receipt']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdWebhooksSubscriptionSubscriptionIdEventEventIdReceiptKey(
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
                ReturnType<typeof client.api.v3.accounts>['webhooks']['subscription']
              >['event']
            >['receipt']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .webhooks.subscription(params2)
          .event(params3)
          .receipt.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV3AccountsAccountIdWebhooksSubscriptionSubscriptionIdEventsKey(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['webhooks']['subscription']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.api.v3.accounts>['webhooks']['subscription']
    >['events']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v3/accounts/{account_id}/webhooks/subscription/{subscription_id}/events',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetApiV3AccountsAccountIdWebhooksSubscriptionSubscriptionIdEvents<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v3.accounts>['webhooks']['subscription']
        >['events']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['webhooks']['subscription']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v3.accounts>['webhooks']['subscription']
            >['events']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.api.v3.accounts>['webhooks']['subscription']
      >['events']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdWebhooksSubscriptionSubscriptionIdEventsKey(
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
              ReturnType<typeof client.api.v3.accounts>['webhooks']['subscription']
            >['events']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .webhooks.subscription(params2)
          .events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3AccountsAccountIdWebhooksSubscriptionSubscriptionIdEvents<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v3.accounts>['webhooks']['subscription']
        >['events']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['webhooks']['subscription']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v3.accounts>['webhooks']['subscription']
            >['events']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.api.v3.accounts>['webhooks']['subscription']
      >['events']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdWebhooksSubscriptionSubscriptionIdEventsKey(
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
              ReturnType<typeof client.api.v3.accounts>['webhooks']['subscription']
            >['events']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .webhooks.subscription(params2)
          .events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV3AccountsAccountIdWebhooksSubscriptionSubscriptionIdTestKey(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['webhooks']['subscription']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['webhooks']['subscription']>['test']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v3/accounts/{account_id}/webhooks/subscription/{subscription_id}/test',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetApiV3AccountsAccountIdWebhooksSubscriptionSubscriptionIdTest<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v3.accounts>['webhooks']['subscription']
        >['test']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['webhooks']['subscription']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v3.accounts>['webhooks']['subscription']
            >['test']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.api.v3.accounts>['webhooks']['subscription']
      >['test']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdWebhooksSubscriptionSubscriptionIdTestKey(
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
              ReturnType<typeof client.api.v3.accounts>['webhooks']['subscription']
            >['test']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .webhooks.subscription(params2)
          .test.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3AccountsAccountIdWebhooksSubscriptionSubscriptionIdTest<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v3.accounts>['webhooks']['subscription']
        >['test']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.accounts>['webhooks']['subscription']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.v3.accounts>['webhooks']['subscription']
            >['test']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.api.v3.accounts>['webhooks']['subscription']
      >['test']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdWebhooksSubscriptionSubscriptionIdTestKey(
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
              ReturnType<typeof client.api.v3.accounts>['webhooks']['subscription']
            >['test']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .webhooks.subscription(params2)
          .test.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV3AccountsAccountIdWebhooksSubscriptionsKey(
  params: Parameters<typeof client.api.v3.accounts>[0],
  options?: Parameters<
    ReturnType<typeof client.api.v3.accounts>['webhooks']['subscriptions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/accounts/{account_id}/webhooks/subscriptions', params, keyArgs] as const
}

export function useGetApiV3AccountsAccountIdWebhooksSubscriptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['webhooks']['subscriptions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['webhooks']['subscriptions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.api.v3.accounts>['webhooks']['subscriptions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdWebhooksSubscriptionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['webhooks']['subscriptions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .webhooks.subscriptions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3AccountsAccountIdWebhooksSubscriptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['webhooks']['subscriptions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['webhooks']['subscriptions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.api.v3.accounts>['webhooks']['subscriptions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AccountsAccountIdWebhooksSubscriptionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['webhooks']['subscriptions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .webhooks.subscriptions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV3AccountsAccountIdWebhooksSubscriptionsKey() {
  return ['api', '/api/v3/accounts/{account_id}/webhooks/subscriptions', 'POST'] as const
}

export function usePostApiV3AccountsAccountIdWebhooksSubscriptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['webhooks']['subscriptions']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['webhooks']['subscriptions']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v3.accounts>['webhooks']['subscriptions']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v3.accounts>['webhooks']['subscriptions']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV3AccountsAccountIdWebhooksSubscriptionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['webhooks']['subscriptions']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v3.accounts>['webhooks']['subscriptions']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v3.accounts>['webhooks']['subscriptions']['post']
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
              ReturnType<typeof client.api.v3.accounts>['webhooks']['subscriptions']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v3.accounts>['webhooks']['subscriptions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3
          .accounts(params)
          .webhooks.subscriptions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV3AdapterSchemaIndexKey(
  options: Parameters<(typeof client.api.v3)['adapter-schema']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/adapter-schema/', keyArgs] as const
}

export function useGetApiV3AdapterSchemaIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v3)['adapter-schema']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v3)['adapter-schema']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.v3)['adapter-schema']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AdapterSchemaIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.v3)['adapter-schema']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3['adapter-schema'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3AdapterSchemaIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v3)['adapter-schema']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v3)['adapter-schema']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.v3)['adapter-schema']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3AdapterSchemaIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.v3)['adapter-schema']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3['adapter-schema'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV3UsersUserIdCredentialsIndexKey(
  params: Parameters<typeof client.api.v3.users>[0],
  options?: Parameters<ReturnType<typeof client.api.v3.users>['credentials']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/users/{user_id}/credentials/', params, keyArgs] as const
}

export function useGetApiV3UsersUserIdCredentialsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.users>['credentials']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.users>['credentials']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v3.users>['credentials']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3UsersUserIdCredentialsIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.users>['credentials']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.users(params).credentials.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3UsersUserIdCredentialsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.users>['credentials']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.users>['credentials']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v3.users>['credentials']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3UsersUserIdCredentialsIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.users>['credentials']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3.users(params).credentials.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV3UsersUserIdCredentialsIndexKey() {
  return ['api', '/api/v3/users/{user_id}/credentials/', 'POST'] as const
}

export function usePostApiV3UsersUserIdCredentialsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.users>['credentials']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.users>['credentials']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v3.users>['credentials']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.users>['credentials']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV3UsersUserIdCredentialsIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v3.users>['credentials']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v3.users>['credentials']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v3.users>['credentials']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v3.users>['credentials']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.users>['credentials']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3
          .users(params)
          .credentials.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV3UsersUserIdCredentialsIdIndexKey(
  params: Parameters<typeof client.api.v3.users>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.users>['credentials']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.api.v3.users>['credentials']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/users/{user_id}/credentials/{id}/', params, params2, keyArgs] as const
}

export function useGetApiV3UsersUserIdCredentialsIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v3.users>['credentials']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.users>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.users>['credentials']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v3.users>['credentials']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v3.users>['credentials']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3UsersUserIdCredentialsIdIndexKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v3.users>['credentials']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .users(params)
          .credentials(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV3UsersUserIdCredentialsIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v3.users>['credentials']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.users>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.users>['credentials']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v3.users>['credentials']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v3.users>['credentials']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV3UsersUserIdCredentialsIdIndexKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v3.users>['credentials']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v3
          .users(params)
          .credentials(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV3UsersUserIdCredentialsIdIndexKey() {
  return ['api', '/api/v3/users/{user_id}/credentials/{id}/', 'POST'] as const
}

export function usePostApiV3UsersUserIdCredentialsIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v3.users>['credentials']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.users>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.users>['credentials']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v3.users>['credentials']>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.users>['credentials']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.users>['credentials']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV3UsersUserIdCredentialsIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v3.users>['credentials']>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.users>['credentials']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.users>['credentials']>['post']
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
              ReturnType<ReturnType<typeof client.api.v3.users>['credentials']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v3.users>['credentials']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3
          .users(params)
          .credentials(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV3UsersUserIdCredentialsIdIndexKey() {
  return ['api', '/api/v3/users/{user_id}/credentials/{id}/', 'DELETE'] as const
}

export function useDeleteApiV3UsersUserIdCredentialsIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v3.users>['credentials']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v3.users>[0],
  params2: Parameters<ReturnType<typeof client.api.v3.users>['credentials']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v3.users>['credentials']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.users>['credentials']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.users>['credentials']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV3UsersUserIdCredentialsIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v3.users>['credentials']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.users>['credentials']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v3.users>['credentials']>['delete']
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
              ReturnType<ReturnType<typeof client.api.v3.users>['credentials']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v3.users>['credentials']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v3
          .users(params)
          .credentials(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
