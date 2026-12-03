import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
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

export function getAccountsQueryKey(options?: Parameters<typeof client.accounts.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounts', '/accounts', keyArgs] as const
}

export function getAccountsQueryOptions(options?: Parameters<typeof client.accounts.get>[0]) {
  return {
    queryKey: getAccountsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.accounts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAccounts<
  TData = Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
          ReturnType<typeof getAccountsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.accounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAccountsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.accounts.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostAccountsMutationKey() {
  return ['accounts', '/accounts', 'POST'] as const
}

export function getPostAccountsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.accounts.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.accounts.post>[0]
      options?: Parameters<typeof client.accounts.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.accounts.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.accounts.post>[0]
            options?: Parameters<typeof client.accounts.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAccountsAccountIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options: Parameters<ReturnType<typeof client.accounts>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounts', '/accounts/{accountId}', toValue(params), keyArgs] as const
}

export function getAccountsAccountIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options: Parameters<ReturnType<typeof client.accounts>['get']>[0],
) {
  return {
    queryKey: computed(() => getAccountsAccountIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .accounts(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAccountsAccountId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.accounts>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAccountsAccountIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.accounts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAccountsAccountIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .accounts(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDnsDomainNameRecordsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.dns>[0]>,
  options: Parameters<ReturnType<typeof client.dns>['records']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dns', '/dns/{domainName}/records', toValue(params), keyArgs] as const
}

export function getDnsDomainNameRecordsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.dns>[0]>,
  options: Parameters<ReturnType<typeof client.dns>['records']['get']>[0],
) {
  return {
    queryKey: computed(() => getDnsDomainNameRecordsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .dns(toValue(params))
        .records.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDnsDomainNameRecords<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dns>['records']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dns>['records']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.dns>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.dns>['records']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.dns>['records']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDnsDomainNameRecordsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.dns>['records']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDnsDomainNameRecordsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .dns(toValue(params))
          .records.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostDnsDomainNameRecordsMutationKey() {
  return ['dns', '/dns/{domainName}/records', 'POST'] as const
}

export function getPostDnsDomainNameRecordsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dns>['records']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.dns>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.dns>['records']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.dns>['records']['post']>[0]
      options: Parameters<ReturnType<typeof client.dns>['records']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDnsDomainNameRecordsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dns(toValue(params)).records.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDnsDomainNameRecords<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dns>['records']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.dns>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.dns>['records']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.dns>['records']['post']>[0]
            options: Parameters<ReturnType<typeof client.dns>['records']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDnsDomainNameRecordsMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDnsDomainNameRecordsRecordIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.dns>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dns>['records']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.dns>['records']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'dns',
    '/dns/{domainName}/records/{recordId}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getDnsDomainNameRecordsRecordIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.dns>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dns>['records']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.dns>['records']>['get']>[0],
) {
  return {
    queryKey: computed(() => getDnsDomainNameRecordsRecordIdQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .dns(toValue(params))
        .records(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDnsDomainNameRecordsRecordId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.dns>['records']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.dns>['records']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.dns>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dns>['records']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.dns>['records']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.dns>['records']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDnsDomainNameRecordsRecordIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.dns>['records']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getDnsDomainNameRecordsRecordIdQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .dns(toValue(params))
          .records(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutDnsDomainNameRecordsRecordIdMutationKey() {
  return ['dns', '/dns/{domainName}/records/{recordId}', 'PUT'] as const
}

export function getPutDnsDomainNameRecordsRecordIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.dns>['records']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.dns>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dns>['records']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.dns>['records']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.dns>['records']>['put']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client.dns>['records']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDnsDomainNameRecordsRecordIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .dns(toValue(params))
        .records(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDnsDomainNameRecordsRecordId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.dns>['records']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.dns>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dns>['records']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.dns>['records']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.dns>['records']>['put']>[0]
            options: Parameters<ReturnType<ReturnType<typeof client.dns>['records']>['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutDnsDomainNameRecordsRecordIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteDnsDomainNameRecordsRecordIdMutationKey() {
  return ['dns', '/dns/{domainName}/records/{recordId}', 'DELETE'] as const
}

export function getDeleteDnsDomainNameRecordsRecordIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.dns>['records']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.dns>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dns>['records']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.dns>['records']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.dns>['records']>['delete']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client.dns>['records']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDnsDomainNameRecordsRecordIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .dns(toValue(params))
        .records(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDnsDomainNameRecordsRecordId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.dns>['records']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.dns>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dns>['records']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.dns>['records']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.dns>['records']>['delete']>[0]
            options: Parameters<ReturnType<ReturnType<typeof client.dns>['records']>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteDnsDomainNameRecordsRecordIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDomainsQueryKey(options?: Parameters<typeof client.domains.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['domains', '/domains', keyArgs] as const
}

export function getDomainsQueryOptions(options?: Parameters<typeof client.domains.get>[0]) {
  return {
    queryKey: getDomainsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.domains.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDomains<
  TData = Extract<Awaited<ReturnType<typeof client.domains.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.domains.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.domains.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.domains.get>>, { error: null }>['data'],
          ReturnType<typeof getDomainsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.domains.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDomainsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.domains.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostDomainsRegistrationsMutationKey() {
  return ['domains', '/domains/registrations', 'POST'] as const
}

export function getPostDomainsRegistrationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.domains.registrations.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.domains.registrations.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.domains.registrations.post>[0]
      options?: Parameters<typeof client.domains.registrations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDomainsRegistrationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.domains.registrations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDomainsRegistrations<
  TError = Exclude<Awaited<ReturnType<typeof client.domains.registrations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.domains.registrations.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.domains.registrations.post>[0]
            options?: Parameters<typeof client.domains.registrations.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDomainsRegistrationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostDomainsTransfersMutationKey() {
  return ['domains', '/domains/transfers', 'POST'] as const
}

export function getPostDomainsTransfersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.domains.transfers.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.domains.transfers.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.domains.transfers.post>[0]
      options?: Parameters<typeof client.domains.transfers.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDomainsTransfersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.domains.transfers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDomainsTransfers<
  TError = Exclude<Awaited<ReturnType<typeof client.domains.transfers.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.domains.transfers.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.domains.transfers.post>[0]
            options?: Parameters<typeof client.domains.transfers.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDomainsTransfersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDomainsDomainNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>,
  options: Parameters<ReturnType<typeof client.domains>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['domains', '/domains/{domainName}', toValue(params), keyArgs] as const
}

export function getDomainsDomainNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>,
  options: Parameters<ReturnType<typeof client.domains>['get']>[0],
) {
  return {
    queryKey: computed(() => getDomainsDomainNameQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .domains(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDomainsDomainName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.domains>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.domains>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.domains>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.domains>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDomainsDomainNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.domains>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDomainsDomainNameQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .domains(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutDomainsDomainNameNameserversMutationKey() {
  return ['domains', '/domains/{domainName}/nameservers', 'PUT'] as const
}

export function getPutDomainsDomainNameNameserversMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.domains>['nameservers']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.domains>['nameservers']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.domains>['nameservers']['put']>[0]
      options: Parameters<ReturnType<typeof client.domains>['nameservers']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDomainsDomainNameNameserversMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.domains(toValue(params)).nameservers.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDomainsDomainNameNameservers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.domains>['nameservers']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.domains>['nameservers']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.domains>['nameservers']['put']>[0]
            options: Parameters<ReturnType<typeof client.domains>['nameservers']['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutDomainsDomainNameNameserversMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutDomainsDomainNameRenewMutationKey() {
  return ['domains', '/domains/{domainName}/renew', 'PUT'] as const
}

export function getPutDomainsDomainNameRenewMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.domains>['renew']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.domains>['renew']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.domains>['renew']['put']>[0]
      options: Parameters<ReturnType<typeof client.domains>['renew']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDomainsDomainNameRenewMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.domains(toValue(params)).renew.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDomainsDomainNameRenew<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.domains>['renew']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.domains>['renew']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.domains>['renew']['put']>[0]
            options: Parameters<ReturnType<typeof client.domains>['renew']['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutDomainsDomainNameRenewMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getLinuxhostingsQueryKey(options?: Parameters<typeof client.linuxhostings.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['linuxhostings', '/linuxhostings', keyArgs] as const
}

export function getLinuxhostingsQueryOptions(
  options?: Parameters<typeof client.linuxhostings.get>[0],
) {
  return {
    queryKey: getLinuxhostingsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.linuxhostings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLinuxhostings<
  TData = Extract<Awaited<ReturnType<typeof client.linuxhostings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.linuxhostings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.linuxhostings.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.linuxhostings.get>>, { error: null }>['data'],
          ReturnType<typeof getLinuxhostingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.linuxhostings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLinuxhostingsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.linuxhostings.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getLinuxhostingsDomainNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.linuxhostings>[0]>,
  options: Parameters<ReturnType<typeof client.linuxhostings>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['linuxhostings', '/linuxhostings/{domainName}', toValue(params), keyArgs] as const
}

export function getLinuxhostingsDomainNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.linuxhostings>[0]>,
  options: Parameters<ReturnType<typeof client.linuxhostings>['get']>[0],
) {
  return {
    queryKey: computed(() => getLinuxhostingsDomainNameQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .linuxhostings(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useLinuxhostingsDomainName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.linuxhostings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.linuxhostings>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.linuxhostings>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.linuxhostings>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.linuxhostings>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLinuxhostingsDomainNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.linuxhostings>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getLinuxhostingsDomainNameQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .linuxhostings(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutLinuxhostingsDomainNameFtpConfigurationMutationKey() {
  return ['linuxhostings', '/linuxhostings/{domainName}/ftp/configuration', 'PUT'] as const
}

export function getPutLinuxhostingsDomainNameFtpConfigurationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.linuxhostings>['ftp']['configuration']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.linuxhostings>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.linuxhostings>['ftp']['configuration']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.linuxhostings>['ftp']['configuration']['put']>[0]
      options: Parameters<ReturnType<typeof client.linuxhostings>['ftp']['configuration']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutLinuxhostingsDomainNameFtpConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .linuxhostings(toValue(params))
        .ftp.configuration.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutLinuxhostingsDomainNameFtpConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.linuxhostings>['ftp']['configuration']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.linuxhostings>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.linuxhostings>['ftp']['configuration']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.linuxhostings>['ftp']['configuration']['put']
            >[0]
            options: Parameters<
              ReturnType<typeof client.linuxhostings>['ftp']['configuration']['put']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutLinuxhostingsDomainNameFtpConfigurationMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutLinuxhostingsDomainNamePhpsettingsApcuMutationKey() {
  return ['linuxhostings', '/linuxhostings/{domainName}/phpsettings/apcu', 'PUT'] as const
}

export function getPutLinuxhostingsDomainNamePhpsettingsApcuMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.linuxhostings>['phpsettings']['apcu']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.linuxhostings>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.linuxhostings>['phpsettings']['apcu']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.linuxhostings>['phpsettings']['apcu']['put']>[0]
      options: Parameters<ReturnType<typeof client.linuxhostings>['phpsettings']['apcu']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutLinuxhostingsDomainNamePhpsettingsApcuMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .linuxhostings(toValue(params))
        .phpsettings.apcu.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutLinuxhostingsDomainNamePhpsettingsApcu<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.linuxhostings>['phpsettings']['apcu']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.linuxhostings>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.linuxhostings>['phpsettings']['apcu']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.linuxhostings>['phpsettings']['apcu']['put']
            >[0]
            options: Parameters<
              ReturnType<typeof client.linuxhostings>['phpsettings']['apcu']['put']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutLinuxhostingsDomainNamePhpsettingsApcuMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getLinuxhostingsDomainNamePhpsettingsAvailableversionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.linuxhostings>[0]>,
  options: Parameters<
    ReturnType<typeof client.linuxhostings>['phpsettings']['availableversions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'linuxhostings',
    '/linuxhostings/{domainName}/phpsettings/availableversions',
    toValue(params),
    keyArgs,
  ] as const
}

export function getLinuxhostingsDomainNamePhpsettingsAvailableversionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.linuxhostings>[0]>,
  options: Parameters<
    ReturnType<typeof client.linuxhostings>['phpsettings']['availableversions']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getLinuxhostingsDomainNamePhpsettingsAvailableversionsQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .linuxhostings(toValue(params))
        .phpsettings.availableversions.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useLinuxhostingsDomainNamePhpsettingsAvailableversions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.linuxhostings>['phpsettings']['availableversions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.linuxhostings>['phpsettings']['availableversions']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.linuxhostings>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.linuxhostings>['phpsettings']['availableversions']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.linuxhostings>['phpsettings']['availableversions']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getLinuxhostingsDomainNamePhpsettingsAvailableversionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.linuxhostings>['phpsettings']['availableversions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getLinuxhostingsDomainNamePhpsettingsAvailableversionsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .linuxhostings(toValue(params))
          .phpsettings.availableversions.get({
            ...clientOptions,
            fetch: { ...clientOptions.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutLinuxhostingsDomainNamePhpsettingsMemorylimitMutationKey() {
  return ['linuxhostings', '/linuxhostings/{domainName}/phpsettings/memorylimit', 'PUT'] as const
}

export function getPutLinuxhostingsDomainNamePhpsettingsMemorylimitMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.linuxhostings>['phpsettings']['memorylimit']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.linuxhostings>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.linuxhostings>['phpsettings']['memorylimit']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.linuxhostings>['phpsettings']['memorylimit']['put']
      >[0]
      options: Parameters<
        ReturnType<typeof client.linuxhostings>['phpsettings']['memorylimit']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutLinuxhostingsDomainNamePhpsettingsMemorylimitMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .linuxhostings(toValue(params))
        .phpsettings.memorylimit.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutLinuxhostingsDomainNamePhpsettingsMemorylimit<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.linuxhostings>['phpsettings']['memorylimit']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.linuxhostings>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.linuxhostings>['phpsettings']['memorylimit']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.linuxhostings>['phpsettings']['memorylimit']['put']
            >[0]
            options: Parameters<
              ReturnType<typeof client.linuxhostings>['phpsettings']['memorylimit']['put']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutLinuxhostingsDomainNamePhpsettingsMemorylimitMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutLinuxhostingsDomainNamePhpsettingsVersionMutationKey() {
  return ['linuxhostings', '/linuxhostings/{domainName}/phpsettings/version', 'PUT'] as const
}

export function getPutLinuxhostingsDomainNamePhpsettingsVersionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.linuxhostings>['phpsettings']['version']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.linuxhostings>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.linuxhostings>['phpsettings']['version']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.linuxhostings>['phpsettings']['version']['put']>[0]
      options: Parameters<
        ReturnType<typeof client.linuxhostings>['phpsettings']['version']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutLinuxhostingsDomainNamePhpsettingsVersionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .linuxhostings(toValue(params))
        .phpsettings.version.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutLinuxhostingsDomainNamePhpsettingsVersion<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.linuxhostings>['phpsettings']['version']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.linuxhostings>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.linuxhostings>['phpsettings']['version']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.linuxhostings>['phpsettings']['version']['put']
            >[0]
            options: Parameters<
              ReturnType<typeof client.linuxhostings>['phpsettings']['version']['put']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutLinuxhostingsDomainNamePhpsettingsVersionMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getLinuxhostingsDomainNameScheduledtasksQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.linuxhostings>[0]>,
  options: Parameters<ReturnType<typeof client.linuxhostings>['scheduledtasks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'linuxhostings',
    '/linuxhostings/{domainName}/scheduledtasks',
    toValue(params),
    keyArgs,
  ] as const
}

export function getLinuxhostingsDomainNameScheduledtasksQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.linuxhostings>[0]>,
  options: Parameters<ReturnType<typeof client.linuxhostings>['scheduledtasks']['get']>[0],
) {
  return {
    queryKey: computed(() => getLinuxhostingsDomainNameScheduledtasksQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .linuxhostings(toValue(params))
        .scheduledtasks.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useLinuxhostingsDomainNameScheduledtasks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.linuxhostings>['scheduledtasks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.linuxhostings>['scheduledtasks']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.linuxhostings>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.linuxhostings>['scheduledtasks']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.linuxhostings>['scheduledtasks']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLinuxhostingsDomainNameScheduledtasksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.linuxhostings>['scheduledtasks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getLinuxhostingsDomainNameScheduledtasksQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .linuxhostings(toValue(params))
          .scheduledtasks.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostLinuxhostingsDomainNameScheduledtasksMutationKey() {
  return ['linuxhostings', '/linuxhostings/{domainName}/scheduledtasks', 'POST'] as const
}

export function getPostLinuxhostingsDomainNameScheduledtasksMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.linuxhostings>['scheduledtasks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.linuxhostings>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.linuxhostings>['scheduledtasks']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.linuxhostings>['scheduledtasks']['post']>[0]
      options: Parameters<ReturnType<typeof client.linuxhostings>['scheduledtasks']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLinuxhostingsDomainNameScheduledtasksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .linuxhostings(toValue(params))
        .scheduledtasks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLinuxhostingsDomainNameScheduledtasks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.linuxhostings>['scheduledtasks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.linuxhostings>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.linuxhostings>['scheduledtasks']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.linuxhostings>['scheduledtasks']['post']>[0]
            options: Parameters<
              ReturnType<typeof client.linuxhostings>['scheduledtasks']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostLinuxhostingsDomainNameScheduledtasksMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getLinuxhostingsDomainNameScheduledtasksScheduledTaskIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.linuxhostings>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.linuxhostings>['scheduledtasks']>[0]
  >,
  options: Parameters<
    ReturnType<ReturnType<typeof client.linuxhostings>['scheduledtasks']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'linuxhostings',
    '/linuxhostings/{domainName}/scheduledtasks/{scheduledTaskId}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getLinuxhostingsDomainNameScheduledtasksScheduledTaskIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.linuxhostings>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.linuxhostings>['scheduledtasks']>[0]
  >,
  options: Parameters<
    ReturnType<ReturnType<typeof client.linuxhostings>['scheduledtasks']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getLinuxhostingsDomainNameScheduledtasksScheduledTaskIdQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .linuxhostings(toValue(params))
        .scheduledtasks(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useLinuxhostingsDomainNameScheduledtasksScheduledTaskId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.linuxhostings>['scheduledtasks']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.linuxhostings>['scheduledtasks']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.linuxhostings>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.linuxhostings>['scheduledtasks']>[0]
  >,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.linuxhostings>['scheduledtasks']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.linuxhostings>['scheduledtasks']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getLinuxhostingsDomainNameScheduledtasksScheduledTaskIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.linuxhostings>['scheduledtasks']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getLinuxhostingsDomainNameScheduledtasksScheduledTaskIdQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .linuxhostings(toValue(params))
          .scheduledtasks(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutLinuxhostingsDomainNameScheduledtasksScheduledTaskIdMutationKey() {
  return [
    'linuxhostings',
    '/linuxhostings/{domainName}/scheduledtasks/{scheduledTaskId}',
    'PUT',
  ] as const
}

export function getPutLinuxhostingsDomainNameScheduledtasksScheduledTaskIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.linuxhostings>['scheduledtasks']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.linuxhostings>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.linuxhostings>['scheduledtasks']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.linuxhostings>['scheduledtasks']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.linuxhostings>['scheduledtasks']>['put']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.linuxhostings>['scheduledtasks']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutLinuxhostingsDomainNameScheduledtasksScheduledTaskIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .linuxhostings(toValue(params))
        .scheduledtasks(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutLinuxhostingsDomainNameScheduledtasksScheduledTaskId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.linuxhostings>['scheduledtasks']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.linuxhostings>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.linuxhostings>['scheduledtasks']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.linuxhostings>['scheduledtasks']>['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.linuxhostings>['scheduledtasks']>['put']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.linuxhostings>['scheduledtasks']>['put']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPutLinuxhostingsDomainNameScheduledtasksScheduledTaskIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteLinuxhostingsDomainNameScheduledtasksScheduledTaskIdMutationKey() {
  return [
    'linuxhostings',
    '/linuxhostings/{domainName}/scheduledtasks/{scheduledTaskId}',
    'DELETE',
  ] as const
}

export function getDeleteLinuxhostingsDomainNameScheduledtasksScheduledTaskIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.linuxhostings>['scheduledtasks']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.linuxhostings>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.linuxhostings>['scheduledtasks']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.linuxhostings>['scheduledtasks']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.linuxhostings>['scheduledtasks']>['delete']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.linuxhostings>['scheduledtasks']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteLinuxhostingsDomainNameScheduledtasksScheduledTaskIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .linuxhostings(toValue(params))
        .scheduledtasks(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteLinuxhostingsDomainNameScheduledtasksScheduledTaskId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.linuxhostings>['scheduledtasks']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.linuxhostings>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.linuxhostings>['scheduledtasks']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.linuxhostings>['scheduledtasks']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.linuxhostings>['scheduledtasks']>['delete']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.linuxhostings>['scheduledtasks']>['delete']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteLinuxhostingsDomainNameScheduledtasksScheduledTaskIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutLinuxhostingsDomainNameSettingsGzipcompressionMutationKey() {
  return ['linuxhostings', '/linuxhostings/{domainName}/settings/gzipcompression', 'PUT'] as const
}

export function getPutLinuxhostingsDomainNameSettingsGzipcompressionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.linuxhostings>['settings']['gzipcompression']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.linuxhostings>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.linuxhostings>['settings']['gzipcompression']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.linuxhostings>['settings']['gzipcompression']['put']
      >[0]
      options: Parameters<
        ReturnType<typeof client.linuxhostings>['settings']['gzipcompression']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutLinuxhostingsDomainNameSettingsGzipcompressionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .linuxhostings(toValue(params))
        .settings.gzipcompression.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutLinuxhostingsDomainNameSettingsGzipcompression<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.linuxhostings>['settings']['gzipcompression']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.linuxhostings>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.linuxhostings>['settings']['gzipcompression']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.linuxhostings>['settings']['gzipcompression']['put']
            >[0]
            options: Parameters<
              ReturnType<typeof client.linuxhostings>['settings']['gzipcompression']['put']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutLinuxhostingsDomainNameSettingsGzipcompressionMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostLinuxhostingsDomainNameSitesSiteNameHostheadersMutationKey() {
  return [
    'linuxhostings',
    '/linuxhostings/{domainName}/sites/{siteName}/hostheaders',
    'POST',
  ] as const
}

export function getPostLinuxhostingsDomainNameSitesSiteNameHostheadersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.linuxhostings>['sites']>['hostheaders']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.linuxhostings>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.linuxhostings>['sites']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.linuxhostings>['sites']>['hostheaders']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.linuxhostings>['sites']>['hostheaders']['post']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.linuxhostings>['sites']>['hostheaders']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLinuxhostingsDomainNameSitesSiteNameHostheadersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .linuxhostings(toValue(params))
        .sites(toValue(params2))
        .hostheaders.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.linuxhostings>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.linuxhostings>['sites']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.linuxhostings>['sites']>['hostheaders']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.linuxhostings>['sites']>['hostheaders']['post']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.linuxhostings>['sites']>['hostheaders']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostLinuxhostingsDomainNameSitesSiteNameHostheadersMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutLinuxhostingsDomainNameSitesSiteNameHttp2ConfigurationMutationKey() {
  return [
    'linuxhostings',
    '/linuxhostings/{domainName}/sites/{siteName}/http2/configuration',
    'PUT',
  ] as const
}

export function getPutLinuxhostingsDomainNameSitesSiteNameHttp2ConfigurationMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.linuxhostings>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.linuxhostings>['sites']>[0]>,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPutLinuxhostingsDomainNameSitesSiteNameHttp2ConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .linuxhostings(toValue(params))
        .sites(toValue(params2))
        .http2.configuration.put(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.linuxhostings>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.linuxhostings>['sites']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPutLinuxhostingsDomainNameSitesSiteNameHttp2ConfigurationMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutLinuxhostingsDomainNameSshConfigurationMutationKey() {
  return ['linuxhostings', '/linuxhostings/{domainName}/ssh/configuration', 'PUT'] as const
}

export function getPutLinuxhostingsDomainNameSshConfigurationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.linuxhostings>['ssh']['configuration']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.linuxhostings>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.linuxhostings>['ssh']['configuration']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.linuxhostings>['ssh']['configuration']['put']>[0]
      options: Parameters<ReturnType<typeof client.linuxhostings>['ssh']['configuration']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutLinuxhostingsDomainNameSshConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .linuxhostings(toValue(params))
        .ssh.configuration.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutLinuxhostingsDomainNameSshConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.linuxhostings>['ssh']['configuration']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.linuxhostings>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.linuxhostings>['ssh']['configuration']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.linuxhostings>['ssh']['configuration']['put']
            >[0]
            options: Parameters<
              ReturnType<typeof client.linuxhostings>['ssh']['configuration']['put']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutLinuxhostingsDomainNameSshConfigurationMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getLinuxhostingsDomainNameSshKeysQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.linuxhostings>[0]>,
  options: Parameters<ReturnType<typeof client.linuxhostings>['ssh']['keys']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'linuxhostings',
    '/linuxhostings/{domainName}/ssh/keys',
    toValue(params),
    keyArgs,
  ] as const
}

export function getLinuxhostingsDomainNameSshKeysQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.linuxhostings>[0]>,
  options: Parameters<ReturnType<typeof client.linuxhostings>['ssh']['keys']['get']>[0],
) {
  return {
    queryKey: computed(() => getLinuxhostingsDomainNameSshKeysQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .linuxhostings(toValue(params))
        .ssh.keys.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useLinuxhostingsDomainNameSshKeys<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.linuxhostings>['ssh']['keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.linuxhostings>['ssh']['keys']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.linuxhostings>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.linuxhostings>['ssh']['keys']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.linuxhostings>['ssh']['keys']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLinuxhostingsDomainNameSshKeysQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.linuxhostings>['ssh']['keys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getLinuxhostingsDomainNameSshKeysQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .linuxhostings(toValue(params))
          .ssh.keys.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostLinuxhostingsDomainNameSshKeysMutationKey() {
  return ['linuxhostings', '/linuxhostings/{domainName}/ssh/keys', 'POST'] as const
}

export function getPostLinuxhostingsDomainNameSshKeysMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.linuxhostings>['ssh']['keys']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.linuxhostings>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.linuxhostings>['ssh']['keys']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.linuxhostings>['ssh']['keys']['post']>[0]
      options: Parameters<ReturnType<typeof client.linuxhostings>['ssh']['keys']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLinuxhostingsDomainNameSshKeysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .linuxhostings(toValue(params))
        .ssh.keys.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLinuxhostingsDomainNameSshKeys<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.linuxhostings>['ssh']['keys']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.linuxhostings>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.linuxhostings>['ssh']['keys']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.linuxhostings>['ssh']['keys']['post']>[0]
            options: Parameters<ReturnType<typeof client.linuxhostings>['ssh']['keys']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostLinuxhostingsDomainNameSshKeysMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteLinuxhostingsDomainNameSshKeysFingerprintMutationKey() {
  return ['linuxhostings', '/linuxhostings/{domainName}/ssh/keys/{fingerprint}', 'DELETE'] as const
}

export function getDeleteLinuxhostingsDomainNameSshKeysFingerprintMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.linuxhostings>['ssh']['keys']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.linuxhostings>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.linuxhostings>['ssh']['keys']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.linuxhostings>['ssh']['keys']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.linuxhostings>['ssh']['keys']>['delete']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.linuxhostings>['ssh']['keys']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteLinuxhostingsDomainNameSshKeysFingerprintMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .linuxhostings(toValue(params))
        .ssh.keys(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteLinuxhostingsDomainNameSshKeysFingerprint<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.linuxhostings>['ssh']['keys']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.linuxhostings>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.linuxhostings>['ssh']['keys']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.linuxhostings>['ssh']['keys']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.linuxhostings>['ssh']['keys']>['delete']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.linuxhostings>['ssh']['keys']>['delete']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteLinuxhostingsDomainNameSshKeysFingerprintMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutLinuxhostingsDomainNameSslsettingsHostnameAutoredirectMutationKey() {
  return [
    'linuxhostings',
    '/linuxhostings/{domainName}/sslsettings/{hostname}/autoredirect',
    'PUT',
  ] as const
}

export function getPutLinuxhostingsDomainNameSslsettingsHostnameAutoredirectMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.linuxhostings>['sslsettings']>['autoredirect']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.linuxhostings>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.linuxhostings>['sslsettings']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.linuxhostings>['sslsettings']>['autoredirect']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.linuxhostings>['sslsettings']>['autoredirect']['put']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.linuxhostings>['sslsettings']>['autoredirect']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutLinuxhostingsDomainNameSslsettingsHostnameAutoredirectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .linuxhostings(toValue(params))
        .sslsettings(toValue(params2))
        .autoredirect.put(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.linuxhostings>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.linuxhostings>['sslsettings']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
          {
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
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPutLinuxhostingsDomainNameSslsettingsHostnameAutoredirectMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutLinuxhostingsDomainNameSslsettingsHostnameLetsencryptMutationKey() {
  return [
    'linuxhostings',
    '/linuxhostings/{domainName}/sslsettings/{hostname}/letsencrypt',
    'PUT',
  ] as const
}

export function getPutLinuxhostingsDomainNameSslsettingsHostnameLetsencryptMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.linuxhostings>['sslsettings']>['letsencrypt']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.linuxhostings>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.linuxhostings>['sslsettings']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.linuxhostings>['sslsettings']>['letsencrypt']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.linuxhostings>['sslsettings']>['letsencrypt']['put']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.linuxhostings>['sslsettings']>['letsencrypt']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutLinuxhostingsDomainNameSslsettingsHostnameLetsencryptMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .linuxhostings(toValue(params))
        .sslsettings(toValue(params2))
        .letsencrypt.put(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.linuxhostings>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.linuxhostings>['sslsettings']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.linuxhostings>['sslsettings']
                >['letsencrypt']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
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
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPutLinuxhostingsDomainNameSslsettingsHostnameLetsencryptMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostLinuxhostingsDomainNameSubsitesMutationKey() {
  return ['linuxhostings', '/linuxhostings/{domainName}/subsites', 'POST'] as const
}

export function getPostLinuxhostingsDomainNameSubsitesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.linuxhostings>['subsites']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.linuxhostings>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.linuxhostings>['subsites']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.linuxhostings>['subsites']['post']>[0]
      options: Parameters<ReturnType<typeof client.linuxhostings>['subsites']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLinuxhostingsDomainNameSubsitesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .linuxhostings(toValue(params))
        .subsites.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLinuxhostingsDomainNameSubsites<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.linuxhostings>['subsites']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.linuxhostings>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.linuxhostings>['subsites']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.linuxhostings>['subsites']['post']>[0]
            options: Parameters<ReturnType<typeof client.linuxhostings>['subsites']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostLinuxhostingsDomainNameSubsitesMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteLinuxhostingsDomainNameSubsitesSiteNameMutationKey() {
  return ['linuxhostings', '/linuxhostings/{domainName}/subsites/{siteName}', 'DELETE'] as const
}

export function getDeleteLinuxhostingsDomainNameSubsitesSiteNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.linuxhostings>['subsites']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.linuxhostings>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.linuxhostings>['subsites']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.linuxhostings>['subsites']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.linuxhostings>['subsites']>['delete']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.linuxhostings>['subsites']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteLinuxhostingsDomainNameSubsitesSiteNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .linuxhostings(toValue(params))
        .subsites(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteLinuxhostingsDomainNameSubsitesSiteName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.linuxhostings>['subsites']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.linuxhostings>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.linuxhostings>['subsites']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.linuxhostings>['subsites']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.linuxhostings>['subsites']>['delete']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.linuxhostings>['subsites']>['delete']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteLinuxhostingsDomainNameSubsitesSiteNameMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMailboxesQueryKey(options?: Parameters<typeof client.mailboxes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['mailboxes', '/mailboxes', keyArgs] as const
}

export function getMailboxesQueryOptions(options?: Parameters<typeof client.mailboxes.get>[0]) {
  return {
    queryKey: getMailboxesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.mailboxes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMailboxes<
  TData = Extract<Awaited<ReturnType<typeof client.mailboxes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mailboxes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.mailboxes.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.mailboxes.get>>, { error: null }>['data'],
          ReturnType<typeof getMailboxesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.mailboxes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMailboxesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.mailboxes.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostMailboxesMutationKey() {
  return ['mailboxes', '/mailboxes', 'POST'] as const
}

export function getPostMailboxesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.mailboxes.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.mailboxes.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.mailboxes.post>[0]
      options?: Parameters<typeof client.mailboxes.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMailboxesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.mailboxes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMailboxes<
  TError = Exclude<Awaited<ReturnType<typeof client.mailboxes.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.mailboxes.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.mailboxes.post>[0]
            options?: Parameters<typeof client.mailboxes.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMailboxesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMailboxesMailboxNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.mailboxes>[0]>,
  options: Parameters<ReturnType<typeof client.mailboxes>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['mailboxes', '/mailboxes/{mailboxName}', toValue(params), keyArgs] as const
}

export function getMailboxesMailboxNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.mailboxes>[0]>,
  options: Parameters<ReturnType<typeof client.mailboxes>['get']>[0],
) {
  return {
    queryKey: computed(() => getMailboxesMailboxNameQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .mailboxes(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMailboxesMailboxName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.mailboxes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.mailboxes>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.mailboxes>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.mailboxes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.mailboxes>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMailboxesMailboxNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.mailboxes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getMailboxesMailboxNameQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .mailboxes(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteMailboxesMailboxNameMutationKey() {
  return ['mailboxes', '/mailboxes/{mailboxName}', 'DELETE'] as const
}

export function getDeleteMailboxesMailboxNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.mailboxes>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.mailboxes>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.mailboxes>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.mailboxes>['delete']>[0]
      options: Parameters<ReturnType<typeof client.mailboxes>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMailboxesMailboxNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.mailboxes(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMailboxesMailboxName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.mailboxes>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.mailboxes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.mailboxes>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.mailboxes>['delete']>[0]
            options: Parameters<ReturnType<typeof client.mailboxes>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteMailboxesMailboxNameMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutMailboxesMailboxNameAutoforwardMutationKey() {
  return ['mailboxes', '/mailboxes/{mailboxName}/autoforward', 'PUT'] as const
}

export function getPutMailboxesMailboxNameAutoforwardMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.mailboxes>['autoforward']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.mailboxes>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.mailboxes>['autoforward']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.mailboxes>['autoforward']['put']>[0]
      options: Parameters<ReturnType<typeof client.mailboxes>['autoforward']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutMailboxesMailboxNameAutoforwardMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.mailboxes(toValue(params)).autoforward.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutMailboxesMailboxNameAutoforward<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.mailboxes>['autoforward']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.mailboxes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.mailboxes>['autoforward']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.mailboxes>['autoforward']['put']>[0]
            options: Parameters<ReturnType<typeof client.mailboxes>['autoforward']['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutMailboxesMailboxNameAutoforwardMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutMailboxesMailboxNameAutoreplyMutationKey() {
  return ['mailboxes', '/mailboxes/{mailboxName}/autoreply', 'PUT'] as const
}

export function getPutMailboxesMailboxNameAutoreplyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.mailboxes>['autoreply']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.mailboxes>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.mailboxes>['autoreply']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.mailboxes>['autoreply']['put']>[0]
      options: Parameters<ReturnType<typeof client.mailboxes>['autoreply']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutMailboxesMailboxNameAutoreplyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.mailboxes(toValue(params)).autoreply.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutMailboxesMailboxNameAutoreply<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.mailboxes>['autoreply']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.mailboxes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.mailboxes>['autoreply']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.mailboxes>['autoreply']['put']>[0]
            options: Parameters<ReturnType<typeof client.mailboxes>['autoreply']['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutMailboxesMailboxNameAutoreplyMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutMailboxesMailboxNamePasswordMutationKey() {
  return ['mailboxes', '/mailboxes/{mailboxName}/password', 'PUT'] as const
}

export function getPutMailboxesMailboxNamePasswordMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.mailboxes>['password']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.mailboxes>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.mailboxes>['password']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.mailboxes>['password']['put']>[0]
      options: Parameters<ReturnType<typeof client.mailboxes>['password']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutMailboxesMailboxNamePasswordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.mailboxes(toValue(params)).password.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutMailboxesMailboxNamePassword<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.mailboxes>['password']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.mailboxes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.mailboxes>['password']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.mailboxes>['password']['put']>[0]
            options: Parameters<ReturnType<typeof client.mailboxes>['password']['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutMailboxesMailboxNamePasswordMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMailzonesDomainNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.mailzones>[0]>,
  options: Parameters<ReturnType<typeof client.mailzones>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['mailzones', '/mailzones/{domainName}', toValue(params), keyArgs] as const
}

export function getMailzonesDomainNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.mailzones>[0]>,
  options: Parameters<ReturnType<typeof client.mailzones>['get']>[0],
) {
  return {
    queryKey: computed(() => getMailzonesDomainNameQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .mailzones(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMailzonesDomainName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.mailzones>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.mailzones>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.mailzones>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.mailzones>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.mailzones>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMailzonesDomainNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.mailzones>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getMailzonesDomainNameQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .mailzones(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostMailzonesDomainNameAliasesMutationKey() {
  return ['mailzones', '/mailzones/{domainName}/aliases', 'POST'] as const
}

export function getPostMailzonesDomainNameAliasesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.mailzones>['aliases']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.mailzones>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.mailzones>['aliases']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.mailzones>['aliases']['post']>[0]
      options: Parameters<ReturnType<typeof client.mailzones>['aliases']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMailzonesDomainNameAliasesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.mailzones(toValue(params)).aliases.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMailzonesDomainNameAliases<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.mailzones>['aliases']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.mailzones>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.mailzones>['aliases']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.mailzones>['aliases']['post']>[0]
            options: Parameters<ReturnType<typeof client.mailzones>['aliases']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMailzonesDomainNameAliasesMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutMailzonesDomainNameAliasesEmailAddressMutationKey() {
  return ['mailzones', '/mailzones/{domainName}/aliases/{emailAddress}', 'PUT'] as const
}

export function getPutMailzonesDomainNameAliasesEmailAddressMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.mailzones>['aliases']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.mailzones>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.mailzones>['aliases']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.mailzones>['aliases']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.mailzones>['aliases']>['put']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client.mailzones>['aliases']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutMailzonesDomainNameAliasesEmailAddressMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .mailzones(toValue(params))
        .aliases(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutMailzonesDomainNameAliasesEmailAddress<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.mailzones>['aliases']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.mailzones>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.mailzones>['aliases']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.mailzones>['aliases']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.mailzones>['aliases']>['put']>[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.mailzones>['aliases']>['put']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutMailzonesDomainNameAliasesEmailAddressMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteMailzonesDomainNameAliasesEmailAddressMutationKey() {
  return ['mailzones', '/mailzones/{domainName}/aliases/{emailAddress}', 'DELETE'] as const
}

export function getDeleteMailzonesDomainNameAliasesEmailAddressMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.mailzones>['aliases']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.mailzones>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.mailzones>['aliases']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.mailzones>['aliases']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.mailzones>['aliases']>['delete']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client.mailzones>['aliases']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMailzonesDomainNameAliasesEmailAddressMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .mailzones(toValue(params))
        .aliases(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMailzonesDomainNameAliasesEmailAddress<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.mailzones>['aliases']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.mailzones>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.mailzones>['aliases']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.mailzones>['aliases']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.mailzones>['aliases']>['delete']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.mailzones>['aliases']>['delete']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteMailzonesDomainNameAliasesEmailAddressMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutMailzonesDomainNameAntispamMutationKey() {
  return ['mailzones', '/mailzones/{domainName}/antispam', 'PUT'] as const
}

export function getPutMailzonesDomainNameAntispamMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.mailzones>['antispam']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.mailzones>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.mailzones>['antispam']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.mailzones>['antispam']['put']>[0]
      options: Parameters<ReturnType<typeof client.mailzones>['antispam']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutMailzonesDomainNameAntispamMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.mailzones(toValue(params)).antispam.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutMailzonesDomainNameAntispam<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.mailzones>['antispam']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.mailzones>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.mailzones>['antispam']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.mailzones>['antispam']['put']>[0]
            options: Parameters<ReturnType<typeof client.mailzones>['antispam']['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutMailzonesDomainNameAntispamMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostMailzonesDomainNameCatchallMutationKey() {
  return ['mailzones', '/mailzones/{domainName}/catchall', 'POST'] as const
}

export function getPostMailzonesDomainNameCatchallMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.mailzones>['catchall']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.mailzones>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.mailzones>['catchall']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.mailzones>['catchall']['post']>[0]
      options: Parameters<ReturnType<typeof client.mailzones>['catchall']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMailzonesDomainNameCatchallMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.mailzones(toValue(params)).catchall.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMailzonesDomainNameCatchall<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.mailzones>['catchall']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.mailzones>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.mailzones>['catchall']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.mailzones>['catchall']['post']>[0]
            options: Parameters<ReturnType<typeof client.mailzones>['catchall']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMailzonesDomainNameCatchallMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteMailzonesDomainNameCatchallEmailAddressMutationKey() {
  return ['mailzones', '/mailzones/{domainName}/catchall/{emailAddress}', 'DELETE'] as const
}

export function getDeleteMailzonesDomainNameCatchallEmailAddressMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.mailzones>['catchall']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.mailzones>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.mailzones>['catchall']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.mailzones>['catchall']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.mailzones>['catchall']>['delete']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client.mailzones>['catchall']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMailzonesDomainNameCatchallEmailAddressMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .mailzones(toValue(params))
        .catchall(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMailzonesDomainNameCatchallEmailAddress<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.mailzones>['catchall']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.mailzones>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.mailzones>['catchall']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.mailzones>['catchall']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.mailzones>['catchall']>['delete']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.mailzones>['catchall']>['delete']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteMailzonesDomainNameCatchallEmailAddressMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostMailzonesDomainNameSmtpdomainsMutationKey() {
  return ['mailzones', '/mailzones/{domainName}/smtpdomains', 'POST'] as const
}

export function getPostMailzonesDomainNameSmtpdomainsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.mailzones>['smtpdomains']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.mailzones>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.mailzones>['smtpdomains']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.mailzones>['smtpdomains']['post']>[0]
      options: Parameters<ReturnType<typeof client.mailzones>['smtpdomains']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMailzonesDomainNameSmtpdomainsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .mailzones(toValue(params))
        .smtpdomains.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMailzonesDomainNameSmtpdomains<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.mailzones>['smtpdomains']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.mailzones>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.mailzones>['smtpdomains']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.mailzones>['smtpdomains']['post']>[0]
            options: Parameters<ReturnType<typeof client.mailzones>['smtpdomains']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMailzonesDomainNameSmtpdomainsMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutMailzonesDomainNameSmtpdomainsHostnameMutationKey() {
  return ['mailzones', '/mailzones/{domainName}/smtpdomains/{hostname}', 'PUT'] as const
}

export function getPutMailzonesDomainNameSmtpdomainsHostnameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.mailzones>['smtpdomains']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.mailzones>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.mailzones>['smtpdomains']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.mailzones>['smtpdomains']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.mailzones>['smtpdomains']>['put']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client.mailzones>['smtpdomains']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutMailzonesDomainNameSmtpdomainsHostnameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .mailzones(toValue(params))
        .smtpdomains(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutMailzonesDomainNameSmtpdomainsHostname<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.mailzones>['smtpdomains']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.mailzones>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.mailzones>['smtpdomains']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.mailzones>['smtpdomains']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.mailzones>['smtpdomains']>['put']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.mailzones>['smtpdomains']>['put']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutMailzonesDomainNameSmtpdomainsHostnameMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteMailzonesDomainNameSmtpdomainsHostnameMutationKey() {
  return ['mailzones', '/mailzones/{domainName}/smtpdomains/{hostname}', 'DELETE'] as const
}

export function getDeleteMailzonesDomainNameSmtpdomainsHostnameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.mailzones>['smtpdomains']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.mailzones>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.mailzones>['smtpdomains']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.mailzones>['smtpdomains']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.mailzones>['smtpdomains']>['delete']>[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.mailzones>['smtpdomains']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMailzonesDomainNameSmtpdomainsHostnameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .mailzones(toValue(params))
        .smtpdomains(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMailzonesDomainNameSmtpdomainsHostname<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.mailzones>['smtpdomains']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.mailzones>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.mailzones>['smtpdomains']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.mailzones>['smtpdomains']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.mailzones>['smtpdomains']>['delete']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.mailzones>['smtpdomains']>['delete']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteMailzonesDomainNameSmtpdomainsHostnameMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMysqldatabasesQueryKey(
  options?: Parameters<typeof client.mysqldatabases.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['mysqldatabases', '/mysqldatabases', keyArgs] as const
}

export function getMysqldatabasesQueryOptions(
  options?: Parameters<typeof client.mysqldatabases.get>[0],
) {
  return {
    queryKey: getMysqldatabasesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.mysqldatabases.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMysqldatabases<
  TData = Extract<Awaited<ReturnType<typeof client.mysqldatabases.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mysqldatabases.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.mysqldatabases.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.mysqldatabases.get>>, { error: null }>['data'],
          ReturnType<typeof getMysqldatabasesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.mysqldatabases.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMysqldatabasesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.mysqldatabases.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostMysqldatabasesMutationKey() {
  return ['mysqldatabases', '/mysqldatabases', 'POST'] as const
}

export function getPostMysqldatabasesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.mysqldatabases.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.mysqldatabases.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.mysqldatabases.post>[0]
      options?: Parameters<typeof client.mysqldatabases.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMysqldatabasesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.mysqldatabases.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMysqldatabases<
  TError = Exclude<Awaited<ReturnType<typeof client.mysqldatabases.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.mysqldatabases.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.mysqldatabases.post>[0]
            options?: Parameters<typeof client.mysqldatabases.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMysqldatabasesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMysqldatabasesDatabaseNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.mysqldatabases>[0]>,
  options: Parameters<ReturnType<typeof client.mysqldatabases>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['mysqldatabases', '/mysqldatabases/{databaseName}', toValue(params), keyArgs] as const
}

export function getMysqldatabasesDatabaseNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.mysqldatabases>[0]>,
  options: Parameters<ReturnType<typeof client.mysqldatabases>['get']>[0],
) {
  return {
    queryKey: computed(() => getMysqldatabasesDatabaseNameQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .mysqldatabases(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMysqldatabasesDatabaseName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.mysqldatabases>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.mysqldatabases>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.mysqldatabases>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.mysqldatabases>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.mysqldatabases>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMysqldatabasesDatabaseNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.mysqldatabases>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getMysqldatabasesDatabaseNameQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .mysqldatabases(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteMysqldatabasesDatabaseNameMutationKey() {
  return ['mysqldatabases', '/mysqldatabases/{databaseName}', 'DELETE'] as const
}

export function getDeleteMysqldatabasesDatabaseNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.mysqldatabases>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.mysqldatabases>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.mysqldatabases>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.mysqldatabases>['delete']>[0]
      options: Parameters<ReturnType<typeof client.mysqldatabases>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMysqldatabasesDatabaseNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.mysqldatabases(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMysqldatabasesDatabaseName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.mysqldatabases>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.mysqldatabases>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.mysqldatabases>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.mysqldatabases>['delete']>[0]
            options: Parameters<ReturnType<typeof client.mysqldatabases>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteMysqldatabasesDatabaseNameMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMysqldatabasesDatabaseNameUsersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.mysqldatabases>[0]>,
  options: Parameters<ReturnType<typeof client.mysqldatabases>['users']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'mysqldatabases',
    '/mysqldatabases/{databaseName}/users',
    toValue(params),
    keyArgs,
  ] as const
}

export function getMysqldatabasesDatabaseNameUsersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.mysqldatabases>[0]>,
  options: Parameters<ReturnType<typeof client.mysqldatabases>['users']['get']>[0],
) {
  return {
    queryKey: computed(() => getMysqldatabasesDatabaseNameUsersQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .mysqldatabases(toValue(params))
        .users.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMysqldatabasesDatabaseNameUsers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.mysqldatabases>['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.mysqldatabases>['users']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.mysqldatabases>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.mysqldatabases>['users']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.mysqldatabases>['users']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMysqldatabasesDatabaseNameUsersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.mysqldatabases>['users']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getMysqldatabasesDatabaseNameUsersQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .mysqldatabases(toValue(params))
          .users.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostMysqldatabasesDatabaseNameUsersMutationKey() {
  return ['mysqldatabases', '/mysqldatabases/{databaseName}/users', 'POST'] as const
}

export function getPostMysqldatabasesDatabaseNameUsersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.mysqldatabases>['users']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.mysqldatabases>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.mysqldatabases>['users']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.mysqldatabases>['users']['post']>[0]
      options: Parameters<ReturnType<typeof client.mysqldatabases>['users']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMysqldatabasesDatabaseNameUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.mysqldatabases(toValue(params)).users.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMysqldatabasesDatabaseNameUsers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.mysqldatabases>['users']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.mysqldatabases>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.mysqldatabases>['users']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.mysqldatabases>['users']['post']>[0]
            options: Parameters<ReturnType<typeof client.mysqldatabases>['users']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMysqldatabasesDatabaseNameUsersMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteMysqldatabasesDatabaseNameUsersUserNameMutationKey() {
  return ['mysqldatabases', '/mysqldatabases/{databaseName}/users/{userName}', 'DELETE'] as const
}

export function getDeleteMysqldatabasesDatabaseNameUsersUserNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.mysqldatabases>['users']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.mysqldatabases>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.mysqldatabases>['users']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.mysqldatabases>['users']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.mysqldatabases>['users']>['delete']>[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.mysqldatabases>['users']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMysqldatabasesDatabaseNameUsersUserNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .mysqldatabases(toValue(params))
        .users(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMysqldatabasesDatabaseNameUsersUserName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.mysqldatabases>['users']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.mysqldatabases>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.mysqldatabases>['users']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.mysqldatabases>['users']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.mysqldatabases>['users']>['delete']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.mysqldatabases>['users']>['delete']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteMysqldatabasesDatabaseNameUsersUserNameMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutMysqldatabasesDatabaseNameUsersUserNamePasswordMutationKey() {
  return [
    'mysqldatabases',
    '/mysqldatabases/{databaseName}/users/{userName}/password',
    'PUT',
  ] as const
}

export function getPutMysqldatabasesDatabaseNameUsersUserNamePasswordMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.mysqldatabases>['users']>['password']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.mysqldatabases>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.mysqldatabases>['users']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.mysqldatabases>['users']>['password']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.mysqldatabases>['users']>['password']['put']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.mysqldatabases>['users']>['password']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutMysqldatabasesDatabaseNameUsersUserNamePasswordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .mysqldatabases(toValue(params))
        .users(toValue(params2))
        .password.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutMysqldatabasesDatabaseNameUsersUserNamePassword<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.mysqldatabases>['users']>['password']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.mysqldatabases>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.mysqldatabases>['users']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.mysqldatabases>['users']>['password']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.mysqldatabases>['users']>['password']['put']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.mysqldatabases>['users']>['password']['put']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutMysqldatabasesDatabaseNameUsersUserNamePasswordMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutMysqldatabasesDatabaseNameUsersUserNameStatusMutationKey() {
  return [
    'mysqldatabases',
    '/mysqldatabases/{databaseName}/users/{userName}/status',
    'PUT',
  ] as const
}

export function getPutMysqldatabasesDatabaseNameUsersUserNameStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.mysqldatabases>['users']>['status']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.mysqldatabases>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.mysqldatabases>['users']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.mysqldatabases>['users']>['status']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.mysqldatabases>['users']>['status']['put']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.mysqldatabases>['users']>['status']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutMysqldatabasesDatabaseNameUsersUserNameStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .mysqldatabases(toValue(params))
        .users(toValue(params2))
        .status.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutMysqldatabasesDatabaseNameUsersUserNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.mysqldatabases>['users']>['status']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.mysqldatabases>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.mysqldatabases>['users']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.mysqldatabases>['users']>['status']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.mysqldatabases>['users']>['status']['put']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.mysqldatabases>['users']>['status']['put']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutMysqldatabasesDatabaseNameUsersUserNameStatusMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getProvisioningjobsJobIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.provisioningjobs>[0]>,
  options: Parameters<ReturnType<typeof client.provisioningjobs>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['provisioningjobs', '/provisioningjobs/{jobId}', toValue(params), keyArgs] as const
}

export function getProvisioningjobsJobIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.provisioningjobs>[0]>,
  options: Parameters<ReturnType<typeof client.provisioningjobs>['get']>[0],
) {
  return {
    queryKey: computed(() => getProvisioningjobsJobIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .provisioningjobs(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useProvisioningjobsJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.provisioningjobs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.provisioningjobs>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.provisioningjobs>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.provisioningjobs>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.provisioningjobs>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getProvisioningjobsJobIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.provisioningjobs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getProvisioningjobsJobIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .provisioningjobs(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getServicepacksQueryKey() {
  return ['servicepacks', '/servicepacks'] as const
}

export function getServicepacksQueryOptions(
  options?: Parameters<typeof client.servicepacks.get>[0],
) {
  return {
    queryKey: getServicepacksQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.servicepacks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useServicepacks<
  TData = Extract<Awaited<ReturnType<typeof client.servicepacks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.servicepacks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.servicepacks.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.servicepacks.get>>, { error: null }>['data'],
          ReturnType<typeof getServicepacksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.servicepacks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getServicepacksQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.servicepacks.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSshQueryKey(options?: Parameters<typeof client.ssh.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ssh', '/ssh', keyArgs] as const
}

export function getSshQueryOptions(options?: Parameters<typeof client.ssh.get>[0]) {
  return {
    queryKey: getSshQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ssh.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSsh<
  TData = Extract<Awaited<ReturnType<typeof client.ssh.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ssh.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.ssh.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.ssh.get>>, { error: null }>['data'],
          ReturnType<typeof getSshQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ssh.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSshQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ssh.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSslcertificaterequestsQueryKey(
  options?: Parameters<typeof client.sslcertificaterequests.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sslcertificaterequests', '/sslcertificaterequests', keyArgs] as const
}

export function getSslcertificaterequestsQueryOptions(
  options?: Parameters<typeof client.sslcertificaterequests.get>[0],
) {
  return {
    queryKey: getSslcertificaterequestsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.sslcertificaterequests.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSslcertificaterequests<
  TData = Extract<
    Awaited<ReturnType<typeof client.sslcertificaterequests.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sslcertificaterequests.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.sslcertificaterequests.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.sslcertificaterequests.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSslcertificaterequestsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sslcertificaterequests.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSslcertificaterequestsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.sslcertificaterequests.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostSslcertificaterequestsMutationKey() {
  return ['sslcertificaterequests', '/sslcertificaterequests', 'POST'] as const
}

export function getPostSslcertificaterequestsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sslcertificaterequests.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.sslcertificaterequests.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.sslcertificaterequests.post>[0]
      options?: Parameters<typeof client.sslcertificaterequests.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSslcertificaterequestsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sslcertificaterequests.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSslcertificaterequests<
  TError = Exclude<Awaited<ReturnType<typeof client.sslcertificaterequests.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.sslcertificaterequests.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.sslcertificaterequests.post>[0]
            options?: Parameters<typeof client.sslcertificaterequests.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSslcertificaterequestsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSslcertificaterequestsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.sslcertificaterequests>[0]>,
) {
  return ['sslcertificaterequests', '/sslcertificaterequests/{id}', toValue(params)] as const
}

export function getSslcertificaterequestsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sslcertificaterequests>[0]>,
  options?: Parameters<ReturnType<typeof client.sslcertificaterequests>['get']>[0],
) {
  return {
    queryKey: computed(() => getSslcertificaterequestsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sslcertificaterequests(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSslcertificaterequestsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sslcertificaterequests>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sslcertificaterequests>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sslcertificaterequests>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sslcertificaterequests>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sslcertificaterequests>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSslcertificaterequestsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sslcertificaterequests>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSslcertificaterequestsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sslcertificaterequests(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutSslcertificaterequestsIdMutationKey() {
  return ['sslcertificaterequests', '/sslcertificaterequests/{id}', 'PUT'] as const
}

export function getPutSslcertificaterequestsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sslcertificaterequests>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.sslcertificaterequests>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sslcertificaterequests>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.sslcertificaterequests>['put']>[0]
      options?: Parameters<ReturnType<typeof client.sslcertificaterequests>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSslcertificaterequestsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .sslcertificaterequests(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSslcertificaterequestsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sslcertificaterequests>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sslcertificaterequests>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sslcertificaterequests>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.sslcertificaterequests>['put']>[0]
            options?: Parameters<ReturnType<typeof client.sslcertificaterequests>['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutSslcertificaterequestsIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSslcertificatesQueryKey(
  options?: Parameters<typeof client.sslcertificates.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sslcertificates', '/sslcertificates', keyArgs] as const
}

export function getSslcertificatesQueryOptions(
  options?: Parameters<typeof client.sslcertificates.get>[0],
) {
  return {
    queryKey: getSslcertificatesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.sslcertificates.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSslcertificates<
  TData = Extract<Awaited<ReturnType<typeof client.sslcertificates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sslcertificates.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.sslcertificates.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.sslcertificates.get>>, { error: null }>['data'],
          ReturnType<typeof getSslcertificatesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sslcertificates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSslcertificatesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.sslcertificates.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSslcertificatesSha1FingerprintQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.sslcertificates>[0]>,
  options: Parameters<ReturnType<typeof client.sslcertificates>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'sslcertificates',
    '/sslcertificates/{sha1Fingerprint}',
    toValue(params),
    keyArgs,
  ] as const
}

export function getSslcertificatesSha1FingerprintQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sslcertificates>[0]>,
  options: Parameters<ReturnType<typeof client.sslcertificates>['get']>[0],
) {
  return {
    queryKey: computed(() => getSslcertificatesSha1FingerprintQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sslcertificates(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSslcertificatesSha1Fingerprint<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sslcertificates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sslcertificates>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sslcertificates>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sslcertificates>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sslcertificates>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSslcertificatesSha1FingerprintQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.sslcertificates>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSslcertificatesSha1FingerprintQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sslcertificates(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSslcertificatesSha1FingerprintDownloadQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.sslcertificates>[0]>,
  options: Parameters<ReturnType<typeof client.sslcertificates>['download']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'sslcertificates',
    '/sslcertificates/{sha1Fingerprint}/download',
    toValue(params),
    keyArgs,
  ] as const
}

export function getSslcertificatesSha1FingerprintDownloadQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sslcertificates>[0]>,
  options: Parameters<ReturnType<typeof client.sslcertificates>['download']['get']>[0],
) {
  return {
    queryKey: computed(() => getSslcertificatesSha1FingerprintDownloadQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sslcertificates(toValue(params))
        .download.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSslcertificatesSha1FingerprintDownload<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sslcertificates>['download']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sslcertificates>['download']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sslcertificates>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sslcertificates>['download']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sslcertificates>['download']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSslcertificatesSha1FingerprintDownloadQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.sslcertificates>['download']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getSslcertificatesSha1FingerprintDownloadQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sslcertificates(toValue(params))
          .download.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getWindowshostingsQueryKey(
  options?: Parameters<typeof client.windowshostings.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['windowshostings', '/windowshostings', keyArgs] as const
}

export function getWindowshostingsQueryOptions(
  options?: Parameters<typeof client.windowshostings.get>[0],
) {
  return {
    queryKey: getWindowshostingsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.windowshostings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useWindowshostings<
  TData = Extract<Awaited<ReturnType<typeof client.windowshostings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.windowshostings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.windowshostings.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.windowshostings.get>>, { error: null }>['data'],
          ReturnType<typeof getWindowshostingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.windowshostings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getWindowshostingsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.windowshostings.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getWindowshostingsDomainNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.windowshostings>[0]>,
  options: Parameters<ReturnType<typeof client.windowshostings>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['windowshostings', '/windowshostings/{domainName}', toValue(params), keyArgs] as const
}

export function getWindowshostingsDomainNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.windowshostings>[0]>,
  options: Parameters<ReturnType<typeof client.windowshostings>['get']>[0],
) {
  return {
    queryKey: computed(() => getWindowshostingsDomainNameQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .windowshostings(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWindowshostingsDomainName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.windowshostings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.windowshostings>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.windowshostings>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.windowshostings>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.windowshostings>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWindowshostingsDomainNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.windowshostings>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getWindowshostingsDomainNameQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .windowshostings(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
