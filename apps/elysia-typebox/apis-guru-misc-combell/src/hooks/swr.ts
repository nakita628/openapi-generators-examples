import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getAccountsKey() {
  return ['accounts'] as const
}

export function getDnsKey() {
  return ['dns'] as const
}

export function getDomainsKey() {
  return ['domains'] as const
}

export function getLinuxhostingsKey() {
  return ['linuxhostings'] as const
}

export function getMailboxesKey() {
  return ['mailboxes'] as const
}

export function getMailzonesKey() {
  return ['mailzones'] as const
}

export function getMysqldatabasesKey() {
  return ['mysqldatabases'] as const
}

export function getProvisioningjobsKey() {
  return ['provisioningjobs'] as const
}

export function getServicepacksKey() {
  return ['servicepacks'] as const
}

export function getSshKey() {
  return ['ssh'] as const
}

export function getSslcertificaterequestsKey() {
  return ['sslcertificaterequests'] as const
}

export function getSslcertificatesKey() {
  return ['sslcertificates'] as const
}

export function getWindowshostingsKey() {
  return ['windowshostings'] as const
}

export function getGetAccountsKey(options?: Parameters<typeof client.accounts.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounts', '/accounts', keyArgs] as const
}

export function useGetAccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.accounts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.accounts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAccountsKey() {
  return ['accounts', '/accounts', 'POST'] as const
}

export function usePostAccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.accounts.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.accounts.post>[0]
      options?: Parameters<typeof client.accounts.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.accounts.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.accounts.post>[0]
        options?: Parameters<typeof client.accounts.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.accounts.post>[0]
            options?: Parameters<typeof client.accounts.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.accounts.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAccountsAccountIdKey(
  params: Parameters<typeof client.accounts>[0],
  options: Parameters<ReturnType<typeof client.accounts>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounts', '/accounts/{accountId}', params, keyArgs] as const
}

export function useGetAccountsAccountId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.accounts>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.accounts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountsAccountIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountsAccountId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.accounts>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.accounts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountsAccountIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accounts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDnsDomainNameRecordsKey(
  params: Parameters<typeof client.dns>[0],
  options: Parameters<ReturnType<typeof client.dns>['records']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dns', '/dns/{domainName}/records', params, keyArgs] as const
}

export function useGetDnsDomainNameRecords<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dns>['records']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dns>['records']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.dns>['records']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDnsDomainNameRecordsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dns>['records']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dns(params).records.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDnsDomainNameRecords<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dns>['records']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dns>['records']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.dns>['records']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDnsDomainNameRecordsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dns>['records']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dns(params).records.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDnsDomainNameRecordsKey() {
  return ['dns', '/dns/{domainName}/records', 'POST'] as const
}

export function usePostDnsDomainNameRecords<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dns>['records']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dns>['records']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.dns>['records']['post']>[0]
        options: Parameters<ReturnType<typeof client.dns>['records']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDnsDomainNameRecordsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dns>['records']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.dns>['records']['post']>[0]
        options: Parameters<ReturnType<typeof client.dns>['records']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.dns>['records']['post']>[0]
            options: Parameters<ReturnType<typeof client.dns>['records']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.dns(params).records.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDnsDomainNameRecordsRecordIdKey(
  params: Parameters<typeof client.dns>[0],
  params2: Parameters<ReturnType<typeof client.dns>['records']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.dns>['records']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dns', '/dns/{domainName}/records/{recordId}', params, params2, keyArgs] as const
}

export function useGetDnsDomainNameRecordsRecordId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.dns>['records']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns>[0],
  params2: Parameters<ReturnType<typeof client.dns>['records']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.dns>['records']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<ReturnType<typeof client.dns>['records']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDnsDomainNameRecordsRecordIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.dns>['records']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dns(params).records(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDnsDomainNameRecordsRecordId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.dns>['records']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns>[0],
  params2: Parameters<ReturnType<typeof client.dns>['records']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.dns>['records']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<ReturnType<typeof client.dns>['records']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDnsDomainNameRecordsRecordIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.dns>['records']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dns(params).records(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutDnsDomainNameRecordsRecordIdKey() {
  return ['dns', '/dns/{domainName}/records/{recordId}', 'PUT'] as const
}

export function usePutDnsDomainNameRecordsRecordId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.dns>['records']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns>[0],
  params2: Parameters<ReturnType<typeof client.dns>['records']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.dns>['records']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.dns>['records']>['put']>[0]
        options: Parameters<ReturnType<ReturnType<typeof client.dns>['records']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDnsDomainNameRecordsRecordIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.dns>['records']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.dns>['records']>['put']>[0]
        options: Parameters<ReturnType<ReturnType<typeof client.dns>['records']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.dns>['records']>['put']>[0]
            options: Parameters<ReturnType<ReturnType<typeof client.dns>['records']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.dns(params).records(params2).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteDnsDomainNameRecordsRecordIdKey() {
  return ['dns', '/dns/{domainName}/records/{recordId}', 'DELETE'] as const
}

export function useDeleteDnsDomainNameRecordsRecordId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.dns>['records']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns>[0],
  params2: Parameters<ReturnType<typeof client.dns>['records']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.dns>['records']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.dns>['records']>['delete']>[0]
        options: Parameters<ReturnType<ReturnType<typeof client.dns>['records']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDnsDomainNameRecordsRecordIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.dns>['records']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.dns>['records']>['delete']>[0]
        options: Parameters<ReturnType<ReturnType<typeof client.dns>['records']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.dns>['records']>['delete']>[0]
            options: Parameters<ReturnType<ReturnType<typeof client.dns>['records']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .dns(params)
          .records(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDomainsKey(options?: Parameters<typeof client.domains.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['domains', '/domains', keyArgs] as const
}

export function useGetDomains<
  TError = Exclude<Awaited<ReturnType<typeof client.domains.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.domains.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.domains.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDomainsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.domains.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.domains.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDomains<
  TError = Exclude<Awaited<ReturnType<typeof client.domains.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.domains.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.domains.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDomainsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.domains.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.domains.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDomainsRegistrationsKey() {
  return ['domains', '/domains/registrations', 'POST'] as const
}

export function usePostDomainsRegistrations<
  TError = Exclude<Awaited<ReturnType<typeof client.domains.registrations.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.domains.registrations.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.domains.registrations.post>[0]
      options?: Parameters<typeof client.domains.registrations.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDomainsRegistrationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.domains.registrations.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.domains.registrations.post>[0]
        options?: Parameters<typeof client.domains.registrations.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.domains.registrations.post>[0]
            options?: Parameters<typeof client.domains.registrations.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.domains.registrations.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDomainsTransfersKey() {
  return ['domains', '/domains/transfers', 'POST'] as const
}

export function usePostDomainsTransfers<
  TError = Exclude<Awaited<ReturnType<typeof client.domains.transfers.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.domains.transfers.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.domains.transfers.post>[0]
      options?: Parameters<typeof client.domains.transfers.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDomainsTransfersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.domains.transfers.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.domains.transfers.post>[0]
        options?: Parameters<typeof client.domains.transfers.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.domains.transfers.post>[0]
            options?: Parameters<typeof client.domains.transfers.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.domains.transfers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDomainsDomainNameKey(
  params: Parameters<typeof client.domains>[0],
  options: Parameters<ReturnType<typeof client.domains>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['domains', '/domains/{domainName}', params, keyArgs] as const
}

export function useGetDomainsDomainName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.domains>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.domains>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.domains>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.domains>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDomainsDomainNameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.domains>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.domains(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDomainsDomainName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.domains>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.domains>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.domains>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.domains>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDomainsDomainNameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.domains>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.domains(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutDomainsDomainNameNameserversKey() {
  return ['domains', '/domains/{domainName}/nameservers', 'PUT'] as const
}

export function usePutDomainsDomainNameNameservers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.domains>['nameservers']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.domains>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.domains>['nameservers']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.domains>['nameservers']['put']>[0]
        options: Parameters<ReturnType<typeof client.domains>['nameservers']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDomainsDomainNameNameserversKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.domains>['nameservers']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.domains>['nameservers']['put']>[0]
        options: Parameters<ReturnType<typeof client.domains>['nameservers']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.domains>['nameservers']['put']>[0]
            options: Parameters<ReturnType<typeof client.domains>['nameservers']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.domains(params).nameservers.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutDomainsDomainNameRenewKey() {
  return ['domains', '/domains/{domainName}/renew', 'PUT'] as const
}

export function usePutDomainsDomainNameRenew<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.domains>['renew']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.domains>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.domains>['renew']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.domains>['renew']['put']>[0]
        options: Parameters<ReturnType<typeof client.domains>['renew']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDomainsDomainNameRenewKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.domains>['renew']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.domains>['renew']['put']>[0]
        options: Parameters<ReturnType<typeof client.domains>['renew']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.domains>['renew']['put']>[0]
            options: Parameters<ReturnType<typeof client.domains>['renew']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.domains(params).renew.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetLinuxhostingsKey(options?: Parameters<typeof client.linuxhostings.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['linuxhostings', '/linuxhostings', keyArgs] as const
}

export function useGetLinuxhostings<
  TError = Exclude<Awaited<ReturnType<typeof client.linuxhostings.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.linuxhostings.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.linuxhostings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLinuxhostingsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.linuxhostings.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.linuxhostings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLinuxhostings<
  TError = Exclude<Awaited<ReturnType<typeof client.linuxhostings.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.linuxhostings.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.linuxhostings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLinuxhostingsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.linuxhostings.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.linuxhostings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLinuxhostingsDomainNameKey(
  params: Parameters<typeof client.linuxhostings>[0],
  options: Parameters<ReturnType<typeof client.linuxhostings>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['linuxhostings', '/linuxhostings/{domainName}', params, keyArgs] as const
}

export function useGetLinuxhostingsDomainName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.linuxhostings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.linuxhostings>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.linuxhostings>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.linuxhostings>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLinuxhostingsDomainNameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.linuxhostings>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.linuxhostings(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLinuxhostingsDomainName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.linuxhostings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.linuxhostings>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.linuxhostings>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.linuxhostings>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLinuxhostingsDomainNameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.linuxhostings>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.linuxhostings(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutLinuxhostingsDomainNameFtpConfigurationKey() {
  return ['linuxhostings', '/linuxhostings/{domainName}/ftp/configuration', 'PUT'] as const
}

export function usePutLinuxhostingsDomainNameFtpConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.linuxhostings>['ftp']['configuration']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.linuxhostings>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.linuxhostings>['ftp']['configuration']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.linuxhostings>['ftp']['configuration']['put']>[0]
        options: Parameters<
          ReturnType<typeof client.linuxhostings>['ftp']['configuration']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutLinuxhostingsDomainNameFtpConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.linuxhostings>['ftp']['configuration']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.linuxhostings>['ftp']['configuration']['put']>[0]
        options: Parameters<
          ReturnType<typeof client.linuxhostings>['ftp']['configuration']['put']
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
              ReturnType<typeof client.linuxhostings>['ftp']['configuration']['put']
            >[0]
            options: Parameters<
              ReturnType<typeof client.linuxhostings>['ftp']['configuration']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .linuxhostings(params)
          .ftp.configuration.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutLinuxhostingsDomainNamePhpsettingsApcuKey() {
  return ['linuxhostings', '/linuxhostings/{domainName}/phpsettings/apcu', 'PUT'] as const
}

export function usePutLinuxhostingsDomainNamePhpsettingsApcu<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.linuxhostings>['phpsettings']['apcu']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.linuxhostings>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.linuxhostings>['phpsettings']['apcu']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.linuxhostings>['phpsettings']['apcu']['put']>[0]
        options: Parameters<
          ReturnType<typeof client.linuxhostings>['phpsettings']['apcu']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutLinuxhostingsDomainNamePhpsettingsApcuKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.linuxhostings>['phpsettings']['apcu']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.linuxhostings>['phpsettings']['apcu']['put']>[0]
        options: Parameters<
          ReturnType<typeof client.linuxhostings>['phpsettings']['apcu']['put']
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
              ReturnType<typeof client.linuxhostings>['phpsettings']['apcu']['put']
            >[0]
            options: Parameters<
              ReturnType<typeof client.linuxhostings>['phpsettings']['apcu']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .linuxhostings(params)
          .phpsettings.apcu.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetLinuxhostingsDomainNamePhpsettingsAvailableversionsKey(
  params: Parameters<typeof client.linuxhostings>[0],
  options: Parameters<
    ReturnType<typeof client.linuxhostings>['phpsettings']['availableversions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'linuxhostings',
    '/linuxhostings/{domainName}/phpsettings/availableversions',
    params,
    keyArgs,
  ] as const
}

export function useGetLinuxhostingsDomainNamePhpsettingsAvailableversions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.linuxhostings>['phpsettings']['availableversions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.linuxhostings>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.linuxhostings>['phpsettings']['availableversions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.linuxhostings>['phpsettings']['availableversions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLinuxhostingsDomainNamePhpsettingsAvailableversionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.linuxhostings>['phpsettings']['availableversions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .linuxhostings(params)
          .phpsettings.availableversions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLinuxhostingsDomainNamePhpsettingsAvailableversions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.linuxhostings>['phpsettings']['availableversions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.linuxhostings>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.linuxhostings>['phpsettings']['availableversions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.linuxhostings>['phpsettings']['availableversions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLinuxhostingsDomainNamePhpsettingsAvailableversionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.linuxhostings>['phpsettings']['availableversions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .linuxhostings(params)
          .phpsettings.availableversions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutLinuxhostingsDomainNamePhpsettingsMemorylimitKey() {
  return ['linuxhostings', '/linuxhostings/{domainName}/phpsettings/memorylimit', 'PUT'] as const
}

export function usePutLinuxhostingsDomainNamePhpsettingsMemorylimit<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.linuxhostings>['phpsettings']['memorylimit']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.linuxhostings>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.linuxhostings>['phpsettings']['memorylimit']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.linuxhostings>['phpsettings']['memorylimit']['put']
        >[0]
        options: Parameters<
          ReturnType<typeof client.linuxhostings>['phpsettings']['memorylimit']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutLinuxhostingsDomainNamePhpsettingsMemorylimitKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.linuxhostings>['phpsettings']['memorylimit']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.linuxhostings>['phpsettings']['memorylimit']['put']
        >[0]
        options: Parameters<
          ReturnType<typeof client.linuxhostings>['phpsettings']['memorylimit']['put']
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
              ReturnType<typeof client.linuxhostings>['phpsettings']['memorylimit']['put']
            >[0]
            options: Parameters<
              ReturnType<typeof client.linuxhostings>['phpsettings']['memorylimit']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .linuxhostings(params)
          .phpsettings.memorylimit.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutLinuxhostingsDomainNamePhpsettingsVersionKey() {
  return ['linuxhostings', '/linuxhostings/{domainName}/phpsettings/version', 'PUT'] as const
}

export function usePutLinuxhostingsDomainNamePhpsettingsVersion<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.linuxhostings>['phpsettings']['version']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.linuxhostings>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.linuxhostings>['phpsettings']['version']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.linuxhostings>['phpsettings']['version']['put']
        >[0]
        options: Parameters<
          ReturnType<typeof client.linuxhostings>['phpsettings']['version']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutLinuxhostingsDomainNamePhpsettingsVersionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.linuxhostings>['phpsettings']['version']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.linuxhostings>['phpsettings']['version']['put']
        >[0]
        options: Parameters<
          ReturnType<typeof client.linuxhostings>['phpsettings']['version']['put']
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
              ReturnType<typeof client.linuxhostings>['phpsettings']['version']['put']
            >[0]
            options: Parameters<
              ReturnType<typeof client.linuxhostings>['phpsettings']['version']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .linuxhostings(params)
          .phpsettings.version.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetLinuxhostingsDomainNameScheduledtasksKey(
  params: Parameters<typeof client.linuxhostings>[0],
  options: Parameters<ReturnType<typeof client.linuxhostings>['scheduledtasks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['linuxhostings', '/linuxhostings/{domainName}/scheduledtasks', params, keyArgs] as const
}

export function useGetLinuxhostingsDomainNameScheduledtasks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.linuxhostings>['scheduledtasks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.linuxhostings>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.linuxhostings>['scheduledtasks']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.linuxhostings>['scheduledtasks']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLinuxhostingsDomainNameScheduledtasksKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.linuxhostings>['scheduledtasks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.linuxhostings(params).scheduledtasks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLinuxhostingsDomainNameScheduledtasks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.linuxhostings>['scheduledtasks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.linuxhostings>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.linuxhostings>['scheduledtasks']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.linuxhostings>['scheduledtasks']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLinuxhostingsDomainNameScheduledtasksKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.linuxhostings>['scheduledtasks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.linuxhostings(params).scheduledtasks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostLinuxhostingsDomainNameScheduledtasksKey() {
  return ['linuxhostings', '/linuxhostings/{domainName}/scheduledtasks', 'POST'] as const
}

export function usePostLinuxhostingsDomainNameScheduledtasks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.linuxhostings>['scheduledtasks']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.linuxhostings>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.linuxhostings>['scheduledtasks']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.linuxhostings>['scheduledtasks']['post']>[0]
        options: Parameters<ReturnType<typeof client.linuxhostings>['scheduledtasks']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLinuxhostingsDomainNameScheduledtasksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.linuxhostings>['scheduledtasks']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.linuxhostings>['scheduledtasks']['post']>[0]
        options: Parameters<ReturnType<typeof client.linuxhostings>['scheduledtasks']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.linuxhostings>['scheduledtasks']['post']>[0]
            options: Parameters<
              ReturnType<typeof client.linuxhostings>['scheduledtasks']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .linuxhostings(params)
          .scheduledtasks.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetLinuxhostingsDomainNameScheduledtasksScheduledTaskIdKey(
  params: Parameters<typeof client.linuxhostings>[0],
  params2: Parameters<ReturnType<typeof client.linuxhostings>['scheduledtasks']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.linuxhostings>['scheduledtasks']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'linuxhostings',
    '/linuxhostings/{domainName}/scheduledtasks/{scheduledTaskId}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetLinuxhostingsDomainNameScheduledtasksScheduledTaskId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.linuxhostings>['scheduledtasks']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.linuxhostings>[0],
  params2: Parameters<ReturnType<typeof client.linuxhostings>['scheduledtasks']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.linuxhostings>['scheduledtasks']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.linuxhostings>['scheduledtasks']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLinuxhostingsDomainNameScheduledtasksScheduledTaskIdKey(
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
          ReturnType<ReturnType<ReturnType<typeof client.linuxhostings>['scheduledtasks']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .linuxhostings(params)
          .scheduledtasks(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLinuxhostingsDomainNameScheduledtasksScheduledTaskId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.linuxhostings>['scheduledtasks']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.linuxhostings>[0],
  params2: Parameters<ReturnType<typeof client.linuxhostings>['scheduledtasks']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.linuxhostings>['scheduledtasks']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.linuxhostings>['scheduledtasks']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLinuxhostingsDomainNameScheduledtasksScheduledTaskIdKey(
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
          ReturnType<ReturnType<ReturnType<typeof client.linuxhostings>['scheduledtasks']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .linuxhostings(params)
          .scheduledtasks(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutLinuxhostingsDomainNameScheduledtasksScheduledTaskIdKey() {
  return [
    'linuxhostings',
    '/linuxhostings/{domainName}/scheduledtasks/{scheduledTaskId}',
    'PUT',
  ] as const
}

export function usePutLinuxhostingsDomainNameScheduledtasksScheduledTaskId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.linuxhostings>['scheduledtasks']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.linuxhostings>[0],
  params2: Parameters<ReturnType<typeof client.linuxhostings>['scheduledtasks']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.linuxhostings>['scheduledtasks']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.linuxhostings>['scheduledtasks']>['put']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.linuxhostings>['scheduledtasks']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutLinuxhostingsDomainNameScheduledtasksScheduledTaskIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.linuxhostings>['scheduledtasks']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.linuxhostings>['scheduledtasks']>['put']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.linuxhostings>['scheduledtasks']>['put']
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
              ReturnType<ReturnType<typeof client.linuxhostings>['scheduledtasks']>['put']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.linuxhostings>['scheduledtasks']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .linuxhostings(params)
          .scheduledtasks(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteLinuxhostingsDomainNameScheduledtasksScheduledTaskIdKey() {
  return [
    'linuxhostings',
    '/linuxhostings/{domainName}/scheduledtasks/{scheduledTaskId}',
    'DELETE',
  ] as const
}

export function useDeleteLinuxhostingsDomainNameScheduledtasksScheduledTaskId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.linuxhostings>['scheduledtasks']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.linuxhostings>[0],
  params2: Parameters<ReturnType<typeof client.linuxhostings>['scheduledtasks']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.linuxhostings>['scheduledtasks']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.linuxhostings>['scheduledtasks']>['delete']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.linuxhostings>['scheduledtasks']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteLinuxhostingsDomainNameScheduledtasksScheduledTaskIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.linuxhostings>['scheduledtasks']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.linuxhostings>['scheduledtasks']>['delete']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.linuxhostings>['scheduledtasks']>['delete']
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
              ReturnType<ReturnType<typeof client.linuxhostings>['scheduledtasks']>['delete']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.linuxhostings>['scheduledtasks']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .linuxhostings(params)
          .scheduledtasks(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutLinuxhostingsDomainNameSettingsGzipcompressionKey() {
  return ['linuxhostings', '/linuxhostings/{domainName}/settings/gzipcompression', 'PUT'] as const
}

export function usePutLinuxhostingsDomainNameSettingsGzipcompression<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.linuxhostings>['settings']['gzipcompression']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.linuxhostings>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.linuxhostings>['settings']['gzipcompression']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.linuxhostings>['settings']['gzipcompression']['put']
        >[0]
        options: Parameters<
          ReturnType<typeof client.linuxhostings>['settings']['gzipcompression']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutLinuxhostingsDomainNameSettingsGzipcompressionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.linuxhostings>['settings']['gzipcompression']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.linuxhostings>['settings']['gzipcompression']['put']
        >[0]
        options: Parameters<
          ReturnType<typeof client.linuxhostings>['settings']['gzipcompression']['put']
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
              ReturnType<typeof client.linuxhostings>['settings']['gzipcompression']['put']
            >[0]
            options: Parameters<
              ReturnType<typeof client.linuxhostings>['settings']['gzipcompression']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .linuxhostings(params)
          .settings.gzipcompression.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostLinuxhostingsDomainNameSitesSiteNameHostheadersKey() {
  return [
    'linuxhostings',
    '/linuxhostings/{domainName}/sites/{siteName}/hostheaders',
    'POST',
  ] as const
}

export function usePostLinuxhostingsDomainNameSitesSiteNameHostheaders<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.linuxhostings>['sites']>['hostheaders']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.linuxhostings>[0],
  params2: Parameters<ReturnType<typeof client.linuxhostings>['sites']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.linuxhostings>['sites']>['hostheaders']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.linuxhostings>['sites']>['hostheaders']['post']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.linuxhostings>['sites']>['hostheaders']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLinuxhostingsDomainNameSitesSiteNameHostheadersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.linuxhostings>['sites']>['hostheaders']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.linuxhostings>['sites']>['hostheaders']['post']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.linuxhostings>['sites']>['hostheaders']['post']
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
              ReturnType<ReturnType<typeof client.linuxhostings>['sites']>['hostheaders']['post']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.linuxhostings>['sites']>['hostheaders']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .linuxhostings(params)
          .sites(params2)
          .hostheaders.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutLinuxhostingsDomainNameSitesSiteNameHttp2ConfigurationKey() {
  return [
    'linuxhostings',
    '/linuxhostings/{domainName}/sites/{siteName}/http2/configuration',
    'PUT',
  ] as const
}

export function usePutLinuxhostingsDomainNameSitesSiteNameHttp2Configuration<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.linuxhostings>['sites']
        >['http2']['configuration']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.linuxhostings>[0],
  params2: Parameters<ReturnType<typeof client.linuxhostings>['sites']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.linuxhostings>['sites']
            >['http2']['configuration']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.linuxhostings>['sites']
          >['http2']['configuration']['put']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<typeof client.linuxhostings>['sites']
          >['http2']['configuration']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutLinuxhostingsDomainNameSitesSiteNameHttp2ConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.linuxhostings>['sites']
            >['http2']['configuration']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.linuxhostings>['sites']
          >['http2']['configuration']['put']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<typeof client.linuxhostings>['sites']
          >['http2']['configuration']['put']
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
                ReturnType<typeof client.linuxhostings>['sites']
              >['http2']['configuration']['put']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<typeof client.linuxhostings>['sites']
              >['http2']['configuration']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .linuxhostings(params)
          .sites(params2)
          .http2.configuration.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutLinuxhostingsDomainNameSshConfigurationKey() {
  return ['linuxhostings', '/linuxhostings/{domainName}/ssh/configuration', 'PUT'] as const
}

export function usePutLinuxhostingsDomainNameSshConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.linuxhostings>['ssh']['configuration']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.linuxhostings>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.linuxhostings>['ssh']['configuration']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.linuxhostings>['ssh']['configuration']['put']>[0]
        options: Parameters<
          ReturnType<typeof client.linuxhostings>['ssh']['configuration']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutLinuxhostingsDomainNameSshConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.linuxhostings>['ssh']['configuration']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.linuxhostings>['ssh']['configuration']['put']>[0]
        options: Parameters<
          ReturnType<typeof client.linuxhostings>['ssh']['configuration']['put']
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
              ReturnType<typeof client.linuxhostings>['ssh']['configuration']['put']
            >[0]
            options: Parameters<
              ReturnType<typeof client.linuxhostings>['ssh']['configuration']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .linuxhostings(params)
          .ssh.configuration.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetLinuxhostingsDomainNameSshKeysKey(
  params: Parameters<typeof client.linuxhostings>[0],
  options: Parameters<ReturnType<typeof client.linuxhostings>['ssh']['keys']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['linuxhostings', '/linuxhostings/{domainName}/ssh/keys', params, keyArgs] as const
}

export function useGetLinuxhostingsDomainNameSshKeys<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.linuxhostings>['ssh']['keys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.linuxhostings>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.linuxhostings>['ssh']['keys']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.linuxhostings>['ssh']['keys']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLinuxhostingsDomainNameSshKeysKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.linuxhostings>['ssh']['keys']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.linuxhostings(params).ssh.keys.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLinuxhostingsDomainNameSshKeys<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.linuxhostings>['ssh']['keys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.linuxhostings>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.linuxhostings>['ssh']['keys']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.linuxhostings>['ssh']['keys']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLinuxhostingsDomainNameSshKeysKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.linuxhostings>['ssh']['keys']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.linuxhostings(params).ssh.keys.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostLinuxhostingsDomainNameSshKeysKey() {
  return ['linuxhostings', '/linuxhostings/{domainName}/ssh/keys', 'POST'] as const
}

export function usePostLinuxhostingsDomainNameSshKeys<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.linuxhostings>['ssh']['keys']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.linuxhostings>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.linuxhostings>['ssh']['keys']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.linuxhostings>['ssh']['keys']['post']>[0]
        options: Parameters<ReturnType<typeof client.linuxhostings>['ssh']['keys']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLinuxhostingsDomainNameSshKeysKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.linuxhostings>['ssh']['keys']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.linuxhostings>['ssh']['keys']['post']>[0]
        options: Parameters<ReturnType<typeof client.linuxhostings>['ssh']['keys']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.linuxhostings>['ssh']['keys']['post']>[0]
            options: Parameters<ReturnType<typeof client.linuxhostings>['ssh']['keys']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .linuxhostings(params)
          .ssh.keys.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteLinuxhostingsDomainNameSshKeysFingerprintKey() {
  return ['linuxhostings', '/linuxhostings/{domainName}/ssh/keys/{fingerprint}', 'DELETE'] as const
}

export function useDeleteLinuxhostingsDomainNameSshKeysFingerprint<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.linuxhostings>['ssh']['keys']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.linuxhostings>[0],
  params2: Parameters<ReturnType<typeof client.linuxhostings>['ssh']['keys']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.linuxhostings>['ssh']['keys']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.linuxhostings>['ssh']['keys']>['delete']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.linuxhostings>['ssh']['keys']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteLinuxhostingsDomainNameSshKeysFingerprintKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.linuxhostings>['ssh']['keys']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.linuxhostings>['ssh']['keys']>['delete']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.linuxhostings>['ssh']['keys']>['delete']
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
              ReturnType<ReturnType<typeof client.linuxhostings>['ssh']['keys']>['delete']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.linuxhostings>['ssh']['keys']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .linuxhostings(params)
          .ssh.keys(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutLinuxhostingsDomainNameSslsettingsHostnameAutoredirectKey() {
  return [
    'linuxhostings',
    '/linuxhostings/{domainName}/sslsettings/{hostname}/autoredirect',
    'PUT',
  ] as const
}

export function usePutLinuxhostingsDomainNameSslsettingsHostnameAutoredirect<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.linuxhostings>['sslsettings']>['autoredirect']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.linuxhostings>[0],
  params2: Parameters<ReturnType<typeof client.linuxhostings>['sslsettings']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.linuxhostings>['sslsettings']
            >['autoredirect']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.linuxhostings>['sslsettings']>['autoredirect']['put']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.linuxhostings>['sslsettings']>['autoredirect']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutLinuxhostingsDomainNameSslsettingsHostnameAutoredirectKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.linuxhostings>['sslsettings']
            >['autoredirect']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.linuxhostings>['sslsettings']>['autoredirect']['put']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.linuxhostings>['sslsettings']>['autoredirect']['put']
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
                ReturnType<typeof client.linuxhostings>['sslsettings']
              >['autoredirect']['put']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<typeof client.linuxhostings>['sslsettings']
              >['autoredirect']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .linuxhostings(params)
          .sslsettings(params2)
          .autoredirect.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutLinuxhostingsDomainNameSslsettingsHostnameLetsencryptKey() {
  return [
    'linuxhostings',
    '/linuxhostings/{domainName}/sslsettings/{hostname}/letsencrypt',
    'PUT',
  ] as const
}

export function usePutLinuxhostingsDomainNameSslsettingsHostnameLetsencrypt<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.linuxhostings>['sslsettings']>['letsencrypt']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.linuxhostings>[0],
  params2: Parameters<ReturnType<typeof client.linuxhostings>['sslsettings']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.linuxhostings>['sslsettings']>['letsencrypt']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.linuxhostings>['sslsettings']>['letsencrypt']['put']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.linuxhostings>['sslsettings']>['letsencrypt']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutLinuxhostingsDomainNameSslsettingsHostnameLetsencryptKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.linuxhostings>['sslsettings']>['letsencrypt']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.linuxhostings>['sslsettings']>['letsencrypt']['put']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.linuxhostings>['sslsettings']>['letsencrypt']['put']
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
                ReturnType<typeof client.linuxhostings>['sslsettings']
              >['letsencrypt']['put']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<typeof client.linuxhostings>['sslsettings']
              >['letsencrypt']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .linuxhostings(params)
          .sslsettings(params2)
          .letsencrypt.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostLinuxhostingsDomainNameSubsitesKey() {
  return ['linuxhostings', '/linuxhostings/{domainName}/subsites', 'POST'] as const
}

export function usePostLinuxhostingsDomainNameSubsites<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.linuxhostings>['subsites']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.linuxhostings>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.linuxhostings>['subsites']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.linuxhostings>['subsites']['post']>[0]
        options: Parameters<ReturnType<typeof client.linuxhostings>['subsites']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLinuxhostingsDomainNameSubsitesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.linuxhostings>['subsites']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.linuxhostings>['subsites']['post']>[0]
        options: Parameters<ReturnType<typeof client.linuxhostings>['subsites']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.linuxhostings>['subsites']['post']>[0]
            options: Parameters<ReturnType<typeof client.linuxhostings>['subsites']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .linuxhostings(params)
          .subsites.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteLinuxhostingsDomainNameSubsitesSiteNameKey() {
  return ['linuxhostings', '/linuxhostings/{domainName}/subsites/{siteName}', 'DELETE'] as const
}

export function useDeleteLinuxhostingsDomainNameSubsitesSiteName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.linuxhostings>['subsites']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.linuxhostings>[0],
  params2: Parameters<ReturnType<typeof client.linuxhostings>['subsites']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.linuxhostings>['subsites']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.linuxhostings>['subsites']>['delete']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.linuxhostings>['subsites']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteLinuxhostingsDomainNameSubsitesSiteNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.linuxhostings>['subsites']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.linuxhostings>['subsites']>['delete']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.linuxhostings>['subsites']>['delete']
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
              ReturnType<ReturnType<typeof client.linuxhostings>['subsites']>['delete']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.linuxhostings>['subsites']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .linuxhostings(params)
          .subsites(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMailboxesKey(options?: Parameters<typeof client.mailboxes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['mailboxes', '/mailboxes', keyArgs] as const
}

export function useGetMailboxes<
  TError = Exclude<Awaited<ReturnType<typeof client.mailboxes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.mailboxes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.mailboxes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMailboxesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.mailboxes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.mailboxes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMailboxes<
  TError = Exclude<Awaited<ReturnType<typeof client.mailboxes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.mailboxes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.mailboxes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMailboxesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.mailboxes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.mailboxes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostMailboxesKey() {
  return ['mailboxes', '/mailboxes', 'POST'] as const
}

export function usePostMailboxes<
  TError = Exclude<Awaited<ReturnType<typeof client.mailboxes.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.mailboxes.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.mailboxes.post>[0]
      options?: Parameters<typeof client.mailboxes.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMailboxesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.mailboxes.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.mailboxes.post>[0]
        options?: Parameters<typeof client.mailboxes.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.mailboxes.post>[0]
            options?: Parameters<typeof client.mailboxes.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.mailboxes.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMailboxesMailboxNameKey(
  params: Parameters<typeof client.mailboxes>[0],
  options: Parameters<ReturnType<typeof client.mailboxes>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['mailboxes', '/mailboxes/{mailboxName}', params, keyArgs] as const
}

export function useGetMailboxesMailboxName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.mailboxes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.mailboxes>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.mailboxes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.mailboxes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMailboxesMailboxNameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.mailboxes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.mailboxes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMailboxesMailboxName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.mailboxes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.mailboxes>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.mailboxes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.mailboxes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMailboxesMailboxNameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.mailboxes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.mailboxes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteMailboxesMailboxNameKey() {
  return ['mailboxes', '/mailboxes/{mailboxName}', 'DELETE'] as const
}

export function useDeleteMailboxesMailboxName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.mailboxes>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.mailboxes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.mailboxes>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.mailboxes>['delete']>[0]
        options: Parameters<ReturnType<typeof client.mailboxes>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteMailboxesMailboxNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.mailboxes>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.mailboxes>['delete']>[0]
        options: Parameters<ReturnType<typeof client.mailboxes>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.mailboxes>['delete']>[0]
            options: Parameters<ReturnType<typeof client.mailboxes>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.mailboxes(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutMailboxesMailboxNameAutoforwardKey() {
  return ['mailboxes', '/mailboxes/{mailboxName}/autoforward', 'PUT'] as const
}

export function usePutMailboxesMailboxNameAutoforward<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.mailboxes>['autoforward']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.mailboxes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.mailboxes>['autoforward']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.mailboxes>['autoforward']['put']>[0]
        options: Parameters<ReturnType<typeof client.mailboxes>['autoforward']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutMailboxesMailboxNameAutoforwardKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.mailboxes>['autoforward']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.mailboxes>['autoforward']['put']>[0]
        options: Parameters<ReturnType<typeof client.mailboxes>['autoforward']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.mailboxes>['autoforward']['put']>[0]
            options: Parameters<ReturnType<typeof client.mailboxes>['autoforward']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .mailboxes(params)
          .autoforward.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutMailboxesMailboxNameAutoreplyKey() {
  return ['mailboxes', '/mailboxes/{mailboxName}/autoreply', 'PUT'] as const
}

export function usePutMailboxesMailboxNameAutoreply<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.mailboxes>['autoreply']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.mailboxes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.mailboxes>['autoreply']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.mailboxes>['autoreply']['put']>[0]
        options: Parameters<ReturnType<typeof client.mailboxes>['autoreply']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutMailboxesMailboxNameAutoreplyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.mailboxes>['autoreply']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.mailboxes>['autoreply']['put']>[0]
        options: Parameters<ReturnType<typeof client.mailboxes>['autoreply']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.mailboxes>['autoreply']['put']>[0]
            options: Parameters<ReturnType<typeof client.mailboxes>['autoreply']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.mailboxes(params).autoreply.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutMailboxesMailboxNamePasswordKey() {
  return ['mailboxes', '/mailboxes/{mailboxName}/password', 'PUT'] as const
}

export function usePutMailboxesMailboxNamePassword<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.mailboxes>['password']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.mailboxes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.mailboxes>['password']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.mailboxes>['password']['put']>[0]
        options: Parameters<ReturnType<typeof client.mailboxes>['password']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutMailboxesMailboxNamePasswordKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.mailboxes>['password']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.mailboxes>['password']['put']>[0]
        options: Parameters<ReturnType<typeof client.mailboxes>['password']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.mailboxes>['password']['put']>[0]
            options: Parameters<ReturnType<typeof client.mailboxes>['password']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.mailboxes(params).password.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMailzonesDomainNameKey(
  params: Parameters<typeof client.mailzones>[0],
  options: Parameters<ReturnType<typeof client.mailzones>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['mailzones', '/mailzones/{domainName}', params, keyArgs] as const
}

export function useGetMailzonesDomainName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.mailzones>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.mailzones>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.mailzones>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.mailzones>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMailzonesDomainNameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.mailzones>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.mailzones(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMailzonesDomainName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.mailzones>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.mailzones>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.mailzones>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.mailzones>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMailzonesDomainNameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.mailzones>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.mailzones(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostMailzonesDomainNameAliasesKey() {
  return ['mailzones', '/mailzones/{domainName}/aliases', 'POST'] as const
}

export function usePostMailzonesDomainNameAliases<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.mailzones>['aliases']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.mailzones>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.mailzones>['aliases']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.mailzones>['aliases']['post']>[0]
        options: Parameters<ReturnType<typeof client.mailzones>['aliases']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMailzonesDomainNameAliasesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.mailzones>['aliases']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.mailzones>['aliases']['post']>[0]
        options: Parameters<ReturnType<typeof client.mailzones>['aliases']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.mailzones>['aliases']['post']>[0]
            options: Parameters<ReturnType<typeof client.mailzones>['aliases']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.mailzones(params).aliases.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutMailzonesDomainNameAliasesEmailAddressKey() {
  return ['mailzones', '/mailzones/{domainName}/aliases/{emailAddress}', 'PUT'] as const
}

export function usePutMailzonesDomainNameAliasesEmailAddress<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.mailzones>['aliases']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.mailzones>[0],
  params2: Parameters<ReturnType<typeof client.mailzones>['aliases']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.mailzones>['aliases']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.mailzones>['aliases']>['put']>[0]
        options: Parameters<ReturnType<ReturnType<typeof client.mailzones>['aliases']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutMailzonesDomainNameAliasesEmailAddressKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.mailzones>['aliases']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.mailzones>['aliases']>['put']>[0]
        options: Parameters<ReturnType<ReturnType<typeof client.mailzones>['aliases']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.mailzones>['aliases']>['put']>[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.mailzones>['aliases']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .mailzones(params)
          .aliases(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteMailzonesDomainNameAliasesEmailAddressKey() {
  return ['mailzones', '/mailzones/{domainName}/aliases/{emailAddress}', 'DELETE'] as const
}

export function useDeleteMailzonesDomainNameAliasesEmailAddress<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.mailzones>['aliases']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.mailzones>[0],
  params2: Parameters<ReturnType<typeof client.mailzones>['aliases']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.mailzones>['aliases']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.mailzones>['aliases']>['delete']>[0]
        options: Parameters<ReturnType<ReturnType<typeof client.mailzones>['aliases']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteMailzonesDomainNameAliasesEmailAddressKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.mailzones>['aliases']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.mailzones>['aliases']>['delete']>[0]
        options: Parameters<ReturnType<ReturnType<typeof client.mailzones>['aliases']>['delete']>[1]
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
              ReturnType<ReturnType<typeof client.mailzones>['aliases']>['delete']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.mailzones>['aliases']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .mailzones(params)
          .aliases(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutMailzonesDomainNameAntispamKey() {
  return ['mailzones', '/mailzones/{domainName}/antispam', 'PUT'] as const
}

export function usePutMailzonesDomainNameAntispam<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.mailzones>['antispam']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.mailzones>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.mailzones>['antispam']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.mailzones>['antispam']['put']>[0]
        options: Parameters<ReturnType<typeof client.mailzones>['antispam']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutMailzonesDomainNameAntispamKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.mailzones>['antispam']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.mailzones>['antispam']['put']>[0]
        options: Parameters<ReturnType<typeof client.mailzones>['antispam']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.mailzones>['antispam']['put']>[0]
            options: Parameters<ReturnType<typeof client.mailzones>['antispam']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.mailzones(params).antispam.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMailzonesDomainNameCatchallKey() {
  return ['mailzones', '/mailzones/{domainName}/catchall', 'POST'] as const
}

export function usePostMailzonesDomainNameCatchall<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.mailzones>['catchall']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.mailzones>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.mailzones>['catchall']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.mailzones>['catchall']['post']>[0]
        options: Parameters<ReturnType<typeof client.mailzones>['catchall']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMailzonesDomainNameCatchallKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.mailzones>['catchall']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.mailzones>['catchall']['post']>[0]
        options: Parameters<ReturnType<typeof client.mailzones>['catchall']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.mailzones>['catchall']['post']>[0]
            options: Parameters<ReturnType<typeof client.mailzones>['catchall']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.mailzones(params).catchall.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteMailzonesDomainNameCatchallEmailAddressKey() {
  return ['mailzones', '/mailzones/{domainName}/catchall/{emailAddress}', 'DELETE'] as const
}

export function useDeleteMailzonesDomainNameCatchallEmailAddress<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.mailzones>['catchall']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.mailzones>[0],
  params2: Parameters<ReturnType<typeof client.mailzones>['catchall']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.mailzones>['catchall']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.mailzones>['catchall']>['delete']>[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.mailzones>['catchall']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteMailzonesDomainNameCatchallEmailAddressKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.mailzones>['catchall']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.mailzones>['catchall']>['delete']>[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.mailzones>['catchall']>['delete']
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
              ReturnType<ReturnType<typeof client.mailzones>['catchall']>['delete']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.mailzones>['catchall']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .mailzones(params)
          .catchall(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMailzonesDomainNameSmtpdomainsKey() {
  return ['mailzones', '/mailzones/{domainName}/smtpdomains', 'POST'] as const
}

export function usePostMailzonesDomainNameSmtpdomains<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.mailzones>['smtpdomains']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.mailzones>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.mailzones>['smtpdomains']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.mailzones>['smtpdomains']['post']>[0]
        options: Parameters<ReturnType<typeof client.mailzones>['smtpdomains']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMailzonesDomainNameSmtpdomainsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.mailzones>['smtpdomains']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.mailzones>['smtpdomains']['post']>[0]
        options: Parameters<ReturnType<typeof client.mailzones>['smtpdomains']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.mailzones>['smtpdomains']['post']>[0]
            options: Parameters<ReturnType<typeof client.mailzones>['smtpdomains']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .mailzones(params)
          .smtpdomains.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutMailzonesDomainNameSmtpdomainsHostnameKey() {
  return ['mailzones', '/mailzones/{domainName}/smtpdomains/{hostname}', 'PUT'] as const
}

export function usePutMailzonesDomainNameSmtpdomainsHostname<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.mailzones>['smtpdomains']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.mailzones>[0],
  params2: Parameters<ReturnType<typeof client.mailzones>['smtpdomains']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.mailzones>['smtpdomains']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.mailzones>['smtpdomains']>['put']>[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.mailzones>['smtpdomains']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutMailzonesDomainNameSmtpdomainsHostnameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.mailzones>['smtpdomains']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.mailzones>['smtpdomains']>['put']>[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.mailzones>['smtpdomains']>['put']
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
              ReturnType<ReturnType<typeof client.mailzones>['smtpdomains']>['put']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.mailzones>['smtpdomains']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .mailzones(params)
          .smtpdomains(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteMailzonesDomainNameSmtpdomainsHostnameKey() {
  return ['mailzones', '/mailzones/{domainName}/smtpdomains/{hostname}', 'DELETE'] as const
}

export function useDeleteMailzonesDomainNameSmtpdomainsHostname<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.mailzones>['smtpdomains']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.mailzones>[0],
  params2: Parameters<ReturnType<typeof client.mailzones>['smtpdomains']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.mailzones>['smtpdomains']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.mailzones>['smtpdomains']>['delete']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.mailzones>['smtpdomains']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteMailzonesDomainNameSmtpdomainsHostnameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.mailzones>['smtpdomains']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.mailzones>['smtpdomains']>['delete']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.mailzones>['smtpdomains']>['delete']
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
              ReturnType<ReturnType<typeof client.mailzones>['smtpdomains']>['delete']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.mailzones>['smtpdomains']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .mailzones(params)
          .smtpdomains(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMysqldatabasesKey(options?: Parameters<typeof client.mysqldatabases.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['mysqldatabases', '/mysqldatabases', keyArgs] as const
}

export function useGetMysqldatabases<
  TError = Exclude<Awaited<ReturnType<typeof client.mysqldatabases.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.mysqldatabases.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.mysqldatabases.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMysqldatabasesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.mysqldatabases.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.mysqldatabases.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMysqldatabases<
  TError = Exclude<Awaited<ReturnType<typeof client.mysqldatabases.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.mysqldatabases.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.mysqldatabases.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMysqldatabasesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.mysqldatabases.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.mysqldatabases.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostMysqldatabasesKey() {
  return ['mysqldatabases', '/mysqldatabases', 'POST'] as const
}

export function usePostMysqldatabases<
  TError = Exclude<Awaited<ReturnType<typeof client.mysqldatabases.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.mysqldatabases.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.mysqldatabases.post>[0]
      options?: Parameters<typeof client.mysqldatabases.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMysqldatabasesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.mysqldatabases.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.mysqldatabases.post>[0]
        options?: Parameters<typeof client.mysqldatabases.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.mysqldatabases.post>[0]
            options?: Parameters<typeof client.mysqldatabases.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.mysqldatabases.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMysqldatabasesDatabaseNameKey(
  params: Parameters<typeof client.mysqldatabases>[0],
  options: Parameters<ReturnType<typeof client.mysqldatabases>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['mysqldatabases', '/mysqldatabases/{databaseName}', params, keyArgs] as const
}

export function useGetMysqldatabasesDatabaseName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.mysqldatabases>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.mysqldatabases>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.mysqldatabases>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.mysqldatabases>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMysqldatabasesDatabaseNameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.mysqldatabases>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.mysqldatabases(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMysqldatabasesDatabaseName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.mysqldatabases>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.mysqldatabases>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.mysqldatabases>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.mysqldatabases>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMysqldatabasesDatabaseNameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.mysqldatabases>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.mysqldatabases(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteMysqldatabasesDatabaseNameKey() {
  return ['mysqldatabases', '/mysqldatabases/{databaseName}', 'DELETE'] as const
}

export function useDeleteMysqldatabasesDatabaseName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.mysqldatabases>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.mysqldatabases>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.mysqldatabases>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.mysqldatabases>['delete']>[0]
        options: Parameters<ReturnType<typeof client.mysqldatabases>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteMysqldatabasesDatabaseNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.mysqldatabases>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.mysqldatabases>['delete']>[0]
        options: Parameters<ReturnType<typeof client.mysqldatabases>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.mysqldatabases>['delete']>[0]
            options: Parameters<ReturnType<typeof client.mysqldatabases>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.mysqldatabases(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMysqldatabasesDatabaseNameUsersKey(
  params: Parameters<typeof client.mysqldatabases>[0],
  options: Parameters<ReturnType<typeof client.mysqldatabases>['users']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['mysqldatabases', '/mysqldatabases/{databaseName}/users', params, keyArgs] as const
}

export function useGetMysqldatabasesDatabaseNameUsers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.mysqldatabases>['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.mysqldatabases>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.mysqldatabases>['users']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.mysqldatabases>['users']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMysqldatabasesDatabaseNameUsersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.mysqldatabases>['users']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.mysqldatabases(params).users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMysqldatabasesDatabaseNameUsers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.mysqldatabases>['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.mysqldatabases>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.mysqldatabases>['users']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.mysqldatabases>['users']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMysqldatabasesDatabaseNameUsersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.mysqldatabases>['users']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.mysqldatabases(params).users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostMysqldatabasesDatabaseNameUsersKey() {
  return ['mysqldatabases', '/mysqldatabases/{databaseName}/users', 'POST'] as const
}

export function usePostMysqldatabasesDatabaseNameUsers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.mysqldatabases>['users']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.mysqldatabases>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.mysqldatabases>['users']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.mysqldatabases>['users']['post']>[0]
        options: Parameters<ReturnType<typeof client.mysqldatabases>['users']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMysqldatabasesDatabaseNameUsersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.mysqldatabases>['users']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.mysqldatabases>['users']['post']>[0]
        options: Parameters<ReturnType<typeof client.mysqldatabases>['users']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.mysqldatabases>['users']['post']>[0]
            options: Parameters<ReturnType<typeof client.mysqldatabases>['users']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .mysqldatabases(params)
          .users.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteMysqldatabasesDatabaseNameUsersUserNameKey() {
  return ['mysqldatabases', '/mysqldatabases/{databaseName}/users/{userName}', 'DELETE'] as const
}

export function useDeleteMysqldatabasesDatabaseNameUsersUserName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.mysqldatabases>['users']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.mysqldatabases>[0],
  params2: Parameters<ReturnType<typeof client.mysqldatabases>['users']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.mysqldatabases>['users']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.mysqldatabases>['users']>['delete']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.mysqldatabases>['users']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteMysqldatabasesDatabaseNameUsersUserNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.mysqldatabases>['users']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.mysqldatabases>['users']>['delete']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.mysqldatabases>['users']>['delete']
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
              ReturnType<ReturnType<typeof client.mysqldatabases>['users']>['delete']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.mysqldatabases>['users']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .mysqldatabases(params)
          .users(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutMysqldatabasesDatabaseNameUsersUserNamePasswordKey() {
  return [
    'mysqldatabases',
    '/mysqldatabases/{databaseName}/users/{userName}/password',
    'PUT',
  ] as const
}

export function usePutMysqldatabasesDatabaseNameUsersUserNamePassword<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.mysqldatabases>['users']>['password']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.mysqldatabases>[0],
  params2: Parameters<ReturnType<typeof client.mysqldatabases>['users']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.mysqldatabases>['users']>['password']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.mysqldatabases>['users']>['password']['put']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.mysqldatabases>['users']>['password']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutMysqldatabasesDatabaseNameUsersUserNamePasswordKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.mysqldatabases>['users']>['password']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.mysqldatabases>['users']>['password']['put']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.mysqldatabases>['users']>['password']['put']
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
              ReturnType<ReturnType<typeof client.mysqldatabases>['users']>['password']['put']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.mysqldatabases>['users']>['password']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .mysqldatabases(params)
          .users(params2)
          .password.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutMysqldatabasesDatabaseNameUsersUserNameStatusKey() {
  return [
    'mysqldatabases',
    '/mysqldatabases/{databaseName}/users/{userName}/status',
    'PUT',
  ] as const
}

export function usePutMysqldatabasesDatabaseNameUsersUserNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.mysqldatabases>['users']>['status']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.mysqldatabases>[0],
  params2: Parameters<ReturnType<typeof client.mysqldatabases>['users']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.mysqldatabases>['users']>['status']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.mysqldatabases>['users']>['status']['put']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.mysqldatabases>['users']>['status']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutMysqldatabasesDatabaseNameUsersUserNameStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.mysqldatabases>['users']>['status']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.mysqldatabases>['users']>['status']['put']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.mysqldatabases>['users']>['status']['put']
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
              ReturnType<ReturnType<typeof client.mysqldatabases>['users']>['status']['put']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.mysqldatabases>['users']>['status']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .mysqldatabases(params)
          .users(params2)
          .status.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetProvisioningjobsJobIdKey(
  params: Parameters<typeof client.provisioningjobs>[0],
  options: Parameters<ReturnType<typeof client.provisioningjobs>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['provisioningjobs', '/provisioningjobs/{jobId}', params, keyArgs] as const
}

export function useGetProvisioningjobsJobId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.provisioningjobs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.provisioningjobs>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.provisioningjobs>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.provisioningjobs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProvisioningjobsJobIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.provisioningjobs>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.provisioningjobs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProvisioningjobsJobId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.provisioningjobs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.provisioningjobs>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.provisioningjobs>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.provisioningjobs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProvisioningjobsJobIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.provisioningjobs>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.provisioningjobs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetServicepacksKey() {
  return ['servicepacks', '/servicepacks'] as const
}

export function useGetServicepacks<
  TError = Exclude<Awaited<ReturnType<typeof client.servicepacks.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.servicepacks.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.servicepacks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetServicepacksKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.servicepacks.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.servicepacks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetServicepacks<
  TError = Exclude<Awaited<ReturnType<typeof client.servicepacks.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.servicepacks.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.servicepacks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetServicepacksKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.servicepacks.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.servicepacks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSshKey(options?: Parameters<typeof client.ssh.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ssh', '/ssh', keyArgs] as const
}

export function useGetSsh<
  TError = Exclude<Awaited<ReturnType<typeof client.ssh.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.ssh.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.ssh.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSshKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWR<Extract<Awaited<ReturnType<typeof client.ssh.get>>, { error: null }>['data'], TError>(
      swrKey,
      async () => {
        const { data, error } = await client.ssh.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSsh<
  TError = Exclude<Awaited<ReturnType<typeof client.ssh.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.ssh.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.ssh.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetSshKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.ssh.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ssh.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSslcertificaterequestsKey(
  options?: Parameters<typeof client.sslcertificaterequests.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sslcertificaterequests', '/sslcertificaterequests', keyArgs] as const
}

export function useGetSslcertificaterequests<
  TError = Exclude<Awaited<ReturnType<typeof client.sslcertificaterequests.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.sslcertificaterequests.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.sslcertificaterequests.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSslcertificaterequestsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.sslcertificaterequests.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sslcertificaterequests.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSslcertificaterequests<
  TError = Exclude<Awaited<ReturnType<typeof client.sslcertificaterequests.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.sslcertificaterequests.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.sslcertificaterequests.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSslcertificaterequestsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.sslcertificaterequests.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sslcertificaterequests.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSslcertificaterequestsKey() {
  return ['sslcertificaterequests', '/sslcertificaterequests', 'POST'] as const
}

export function usePostSslcertificaterequests<
  TError = Exclude<Awaited<ReturnType<typeof client.sslcertificaterequests.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sslcertificaterequests.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.sslcertificaterequests.post>[0]
      options?: Parameters<typeof client.sslcertificaterequests.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSslcertificaterequestsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.sslcertificaterequests.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.sslcertificaterequests.post>[0]
        options?: Parameters<typeof client.sslcertificaterequests.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.sslcertificaterequests.post>[0]
            options?: Parameters<typeof client.sslcertificaterequests.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sslcertificaterequests.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSslcertificaterequestsIdKey(
  params: Parameters<typeof client.sslcertificaterequests>[0],
) {
  return ['sslcertificaterequests', '/sslcertificaterequests/{id}', params] as const
}

export function useGetSslcertificaterequestsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sslcertificaterequests>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sslcertificaterequests>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sslcertificaterequests>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.sslcertificaterequests>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSslcertificaterequestsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sslcertificaterequests>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sslcertificaterequests(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSslcertificaterequestsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sslcertificaterequests>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sslcertificaterequests>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sslcertificaterequests>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.sslcertificaterequests>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSslcertificaterequestsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sslcertificaterequests>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sslcertificaterequests(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutSslcertificaterequestsIdKey() {
  return ['sslcertificaterequests', '/sslcertificaterequests/{id}', 'PUT'] as const
}

export function usePutSslcertificaterequestsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sslcertificaterequests>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sslcertificaterequests>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sslcertificaterequests>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.sslcertificaterequests>['put']>[0]
        options?: Parameters<ReturnType<typeof client.sslcertificaterequests>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSslcertificaterequestsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sslcertificaterequests>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.sslcertificaterequests>['put']>[0]
        options?: Parameters<ReturnType<typeof client.sslcertificaterequests>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.sslcertificaterequests>['put']>[0]
            options?: Parameters<ReturnType<typeof client.sslcertificaterequests>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .sslcertificaterequests(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSslcertificatesKey(
  options?: Parameters<typeof client.sslcertificates.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sslcertificates', '/sslcertificates', keyArgs] as const
}

export function useGetSslcertificates<
  TError = Exclude<Awaited<ReturnType<typeof client.sslcertificates.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.sslcertificates.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.sslcertificates.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSslcertificatesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.sslcertificates.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sslcertificates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSslcertificates<
  TError = Exclude<Awaited<ReturnType<typeof client.sslcertificates.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.sslcertificates.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.sslcertificates.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSslcertificatesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.sslcertificates.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sslcertificates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSslcertificatesSha1FingerprintKey(
  params: Parameters<typeof client.sslcertificates>[0],
  options: Parameters<ReturnType<typeof client.sslcertificates>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sslcertificates', '/sslcertificates/{sha1Fingerprint}', params, keyArgs] as const
}

export function useGetSslcertificatesSha1Fingerprint<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sslcertificates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sslcertificates>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sslcertificates>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.sslcertificates>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSslcertificatesSha1FingerprintKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sslcertificates>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sslcertificates(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSslcertificatesSha1Fingerprint<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sslcertificates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sslcertificates>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sslcertificates>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.sslcertificates>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSslcertificatesSha1FingerprintKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sslcertificates>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sslcertificates(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSslcertificatesSha1FingerprintDownloadKey(
  params: Parameters<typeof client.sslcertificates>[0],
  options: Parameters<ReturnType<typeof client.sslcertificates>['download']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'sslcertificates',
    '/sslcertificates/{sha1Fingerprint}/download',
    params,
    keyArgs,
  ] as const
}

export function useGetSslcertificatesSha1FingerprintDownload<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sslcertificates>['download']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sslcertificates>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sslcertificates>['download']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.sslcertificates>['download']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSslcertificatesSha1FingerprintDownloadKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sslcertificates>['download']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sslcertificates(params).download.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSslcertificatesSha1FingerprintDownload<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sslcertificates>['download']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sslcertificates>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sslcertificates>['download']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.sslcertificates>['download']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSslcertificatesSha1FingerprintDownloadKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sslcertificates>['download']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sslcertificates(params).download.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetWindowshostingsKey(
  options?: Parameters<typeof client.windowshostings.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['windowshostings', '/windowshostings', keyArgs] as const
}

export function useGetWindowshostings<
  TError = Exclude<Awaited<ReturnType<typeof client.windowshostings.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.windowshostings.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.windowshostings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWindowshostingsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.windowshostings.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.windowshostings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWindowshostings<
  TError = Exclude<Awaited<ReturnType<typeof client.windowshostings.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.windowshostings.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.windowshostings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWindowshostingsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.windowshostings.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.windowshostings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetWindowshostingsDomainNameKey(
  params: Parameters<typeof client.windowshostings>[0],
  options: Parameters<ReturnType<typeof client.windowshostings>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['windowshostings', '/windowshostings/{domainName}', params, keyArgs] as const
}

export function useGetWindowshostingsDomainName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.windowshostings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.windowshostings>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.windowshostings>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.windowshostings>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWindowshostingsDomainNameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.windowshostings>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.windowshostings(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWindowshostingsDomainName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.windowshostings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.windowshostings>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.windowshostings>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.windowshostings>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWindowshostingsDomainNameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.windowshostings>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.windowshostings(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
