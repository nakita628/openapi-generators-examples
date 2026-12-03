import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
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

export function getAccountsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.get>>['error'], null>,
>(options?: Parameters<typeof client.accounts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsQueryKey>
  >({
    queryKey: getAccountsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.accounts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAccounts<
  TData = Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAccountsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.accounts.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAccountsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostAccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.accounts.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.accounts.post>[0]
            options?: Parameters<typeof client.accounts.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAccountsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAccountsAccountIdQueryKey(
  params: Parameters<typeof client.accounts>[0],
  options: Parameters<ReturnType<typeof client.accounts>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounts', '/accounts/{accountId}', params, keyArgs] as const
}

export function getAccountsAccountIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.accounts>[0],
  options: Parameters<ReturnType<typeof client.accounts>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsAccountIdQueryKey>
  >({
    queryKey: getAccountsAccountIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .accounts(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAccountsAccountId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.accounts>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.accounts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAccountsAccountIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.accounts>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getAccountsAccountIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDnsDomainNameRecordsQueryKey(
  params: Parameters<typeof client.dns>[0],
  options: Parameters<ReturnType<typeof client.dns>['records']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dns', '/dns/{domainName}/records', params, keyArgs] as const
}

export function getDnsDomainNameRecordsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dns>['records']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dns>['records']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns>[0],
  options: Parameters<ReturnType<typeof client.dns>['records']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.dns>['records']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDnsDomainNameRecordsQueryKey>
  >({
    queryKey: getDnsDomainNameRecordsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .dns(params)
        .records.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createDnsDomainNameRecords<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dns>['records']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dns>['records']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.dns>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.dns>['records']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDnsDomainNameRecordsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.dns>['records']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getDnsDomainNameRecordsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.dns>[0]) {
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
      const { data, error } = await client.dns(params).records.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDnsDomainNameRecords<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dns>['records']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.dns>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDnsDomainNameRecordsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDnsDomainNameRecordsRecordIdQueryKey(
  params: Parameters<typeof client.dns>[0],
  params2: Parameters<ReturnType<typeof client.dns>['records']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.dns>['records']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dns', '/dns/{domainName}/records/{recordId}', params, params2, keyArgs] as const
}

export function getDnsDomainNameRecordsRecordIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.dns>['records']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.dns>['records']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dns>[0],
  params2: Parameters<ReturnType<typeof client.dns>['records']>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.dns>['records']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.dns>['records']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDnsDomainNameRecordsRecordIdQueryKey>
  >({
    queryKey: getDnsDomainNameRecordsRecordIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .dns(params)
        .records(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createDnsDomainNameRecordsRecordId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.dns>['records']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.dns>['records']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.dns>[0],
  params2: () => Parameters<ReturnType<typeof client.dns>['records']>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.dns>['records']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDnsDomainNameRecordsRecordIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.dns>['records']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getDnsDomainNameRecordsRecordIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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
  params: Parameters<typeof client.dns>[0],
  params2: Parameters<ReturnType<typeof client.dns>['records']>[0],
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
      const { data, error } = await client.dns(params).records(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutDnsDomainNameRecordsRecordId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.dns>['records']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.dns>[0],
  params2: () => Parameters<ReturnType<typeof client.dns>['records']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutDnsDomainNameRecordsRecordIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.dns>[0],
  params2: Parameters<ReturnType<typeof client.dns>['records']>[0],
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
      const { data, error } = await client.dns(params).records(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteDnsDomainNameRecordsRecordId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.dns>['records']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.dns>[0],
  params2: () => Parameters<ReturnType<typeof client.dns>['records']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteDnsDomainNameRecordsRecordIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDomainsQueryKey(options?: Parameters<typeof client.domains.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['domains', '/domains', keyArgs] as const
}

export function getDomainsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.domains.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.domains.get>>['error'], null>,
>(options?: Parameters<typeof client.domains.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.domains.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDomainsQueryKey>
  >({
    queryKey: getDomainsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.domains.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDomains<
  TData = Extract<Awaited<ReturnType<typeof client.domains.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.domains.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.domains.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getDomainsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.domains.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getDomainsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostDomainsRegistrations<
  TError = Exclude<Awaited<ReturnType<typeof client.domains.registrations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDomainsRegistrationsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostDomainsTransfers<
  TError = Exclude<Awaited<ReturnType<typeof client.domains.transfers.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDomainsTransfersMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDomainsDomainNameQueryKey(
  params: Parameters<typeof client.domains>[0],
  options: Parameters<ReturnType<typeof client.domains>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['domains', '/domains/{domainName}', params, keyArgs] as const
}

export function getDomainsDomainNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.domains>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.domains>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.domains>[0],
  options: Parameters<ReturnType<typeof client.domains>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.domains>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDomainsDomainNameQueryKey>
  >({
    queryKey: getDomainsDomainNameQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .domains(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createDomainsDomainName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.domains>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.domains>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.domains>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.domains>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getDomainsDomainNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.domains>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getDomainsDomainNameQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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
>(params: Parameters<typeof client.domains>[0]) {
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
      const { data, error } = await client.domains(params).nameservers.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutDomainsDomainNameNameservers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.domains>['nameservers']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.domains>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutDomainsDomainNameNameserversMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.domains>[0]) {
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
      const { data, error } = await client.domains(params).renew.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutDomainsDomainNameRenew<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.domains>['renew']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.domains>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutDomainsDomainNameRenewMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getLinuxhostingsQueryKey(options?: Parameters<typeof client.linuxhostings.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['linuxhostings', '/linuxhostings', keyArgs] as const
}

export function getLinuxhostingsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.linuxhostings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.linuxhostings.get>>['error'], null>,
>(options?: Parameters<typeof client.linuxhostings.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.linuxhostings.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLinuxhostingsQueryKey>
  >({
    queryKey: getLinuxhostingsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.linuxhostings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createLinuxhostings<
  TData = Extract<Awaited<ReturnType<typeof client.linuxhostings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.linuxhostings.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.linuxhostings.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getLinuxhostingsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.linuxhostings.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getLinuxhostingsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getLinuxhostingsDomainNameQueryKey(
  params: Parameters<typeof client.linuxhostings>[0],
  options: Parameters<ReturnType<typeof client.linuxhostings>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['linuxhostings', '/linuxhostings/{domainName}', params, keyArgs] as const
}

export function getLinuxhostingsDomainNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.linuxhostings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.linuxhostings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.linuxhostings>[0],
  options: Parameters<ReturnType<typeof client.linuxhostings>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.linuxhostings>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLinuxhostingsDomainNameQueryKey>
  >({
    queryKey: getLinuxhostingsDomainNameQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .linuxhostings(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createLinuxhostingsDomainName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.linuxhostings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.linuxhostings>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.linuxhostings>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.linuxhostings>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLinuxhostingsDomainNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.linuxhostings>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getLinuxhostingsDomainNameQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.linuxhostings>[0]) {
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
        .linuxhostings(params)
        .ftp.configuration.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutLinuxhostingsDomainNameFtpConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.linuxhostings>['ftp']['configuration']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.linuxhostings>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutLinuxhostingsDomainNameFtpConfigurationMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.linuxhostings>[0]) {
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
      const { data, error } = await client.linuxhostings(params).phpsettings.apcu.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutLinuxhostingsDomainNamePhpsettingsApcu<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.linuxhostings>['phpsettings']['apcu']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.linuxhostings>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutLinuxhostingsDomainNamePhpsettingsApcuMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getLinuxhostingsDomainNamePhpsettingsAvailableversionsQueryKey(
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

export function getLinuxhostingsDomainNamePhpsettingsAvailableversionsQueryOptions<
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
  params: Parameters<typeof client.linuxhostings>[0],
  options: Parameters<
    ReturnType<typeof client.linuxhostings>['phpsettings']['availableversions']['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getLinuxhostingsDomainNamePhpsettingsAvailableversionsQueryKey>
  >({
    queryKey: getLinuxhostingsDomainNamePhpsettingsAvailableversionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .linuxhostings(params)
        .phpsettings.availableversions.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createLinuxhostingsDomainNamePhpsettingsAvailableversions<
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
  params: () => Parameters<typeof client.linuxhostings>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getLinuxhostingsDomainNamePhpsettingsAvailableversionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.linuxhostings>['phpsettings']['availableversions']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getLinuxhostingsDomainNamePhpsettingsAvailableversionsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.linuxhostings>[0]) {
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
        .linuxhostings(params)
        .phpsettings.memorylimit.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutLinuxhostingsDomainNamePhpsettingsMemorylimit<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.linuxhostings>['phpsettings']['memorylimit']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.linuxhostings>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutLinuxhostingsDomainNamePhpsettingsMemorylimitMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.linuxhostings>[0]) {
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
        .linuxhostings(params)
        .phpsettings.version.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutLinuxhostingsDomainNamePhpsettingsVersion<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.linuxhostings>['phpsettings']['version']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.linuxhostings>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutLinuxhostingsDomainNamePhpsettingsVersionMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getLinuxhostingsDomainNameScheduledtasksQueryKey(
  params: Parameters<typeof client.linuxhostings>[0],
  options: Parameters<ReturnType<typeof client.linuxhostings>['scheduledtasks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['linuxhostings', '/linuxhostings/{domainName}/scheduledtasks', params, keyArgs] as const
}

export function getLinuxhostingsDomainNameScheduledtasksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.linuxhostings>['scheduledtasks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.linuxhostings>['scheduledtasks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.linuxhostings>[0],
  options: Parameters<ReturnType<typeof client.linuxhostings>['scheduledtasks']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.linuxhostings>['scheduledtasks']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLinuxhostingsDomainNameScheduledtasksQueryKey>
  >({
    queryKey: getLinuxhostingsDomainNameScheduledtasksQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .linuxhostings(params)
        .scheduledtasks.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createLinuxhostingsDomainNameScheduledtasks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.linuxhostings>['scheduledtasks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.linuxhostings>['scheduledtasks']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.linuxhostings>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.linuxhostings>['scheduledtasks']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLinuxhostingsDomainNameScheduledtasksQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.linuxhostings>['scheduledtasks']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getLinuxhostingsDomainNameScheduledtasksQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.linuxhostings>[0]) {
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
      const { data, error } = await client.linuxhostings(params).scheduledtasks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostLinuxhostingsDomainNameScheduledtasks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.linuxhostings>['scheduledtasks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.linuxhostings>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostLinuxhostingsDomainNameScheduledtasksMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getLinuxhostingsDomainNameScheduledtasksScheduledTaskIdQueryKey(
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

export function getLinuxhostingsDomainNameScheduledtasksScheduledTaskIdQueryOptions<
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
  params: Parameters<typeof client.linuxhostings>[0],
  params2: Parameters<ReturnType<typeof client.linuxhostings>['scheduledtasks']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.linuxhostings>['scheduledtasks']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.linuxhostings>['scheduledtasks']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLinuxhostingsDomainNameScheduledtasksScheduledTaskIdQueryKey>
  >({
    queryKey: getLinuxhostingsDomainNameScheduledtasksScheduledTaskIdQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .linuxhostings(params)
        .scheduledtasks(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createLinuxhostingsDomainNameScheduledtasksScheduledTaskId<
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
  params: () => Parameters<typeof client.linuxhostings>[0],
  params2: () => Parameters<ReturnType<typeof client.linuxhostings>['scheduledtasks']>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getLinuxhostingsDomainNameScheduledtasksScheduledTaskIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.linuxhostings>['scheduledtasks']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getLinuxhostingsDomainNameScheduledtasksScheduledTaskIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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
  params: Parameters<typeof client.linuxhostings>[0],
  params2: Parameters<ReturnType<typeof client.linuxhostings>['scheduledtasks']>[0],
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
        .linuxhostings(params)
        .scheduledtasks(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutLinuxhostingsDomainNameScheduledtasksScheduledTaskId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.linuxhostings>['scheduledtasks']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.linuxhostings>[0],
  params2: () => Parameters<ReturnType<typeof client.linuxhostings>['scheduledtasks']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPutLinuxhostingsDomainNameScheduledtasksScheduledTaskIdMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.linuxhostings>[0],
  params2: Parameters<ReturnType<typeof client.linuxhostings>['scheduledtasks']>[0],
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
        .linuxhostings(params)
        .scheduledtasks(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteLinuxhostingsDomainNameScheduledtasksScheduledTaskId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.linuxhostings>['scheduledtasks']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.linuxhostings>[0],
  params2: () => Parameters<ReturnType<typeof client.linuxhostings>['scheduledtasks']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getDeleteLinuxhostingsDomainNameScheduledtasksScheduledTaskIdMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.linuxhostings>[0]) {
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
        .linuxhostings(params)
        .settings.gzipcompression.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutLinuxhostingsDomainNameSettingsGzipcompression<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.linuxhostings>['settings']['gzipcompression']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.linuxhostings>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutLinuxhostingsDomainNameSettingsGzipcompressionMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.linuxhostings>[0],
  params2: Parameters<ReturnType<typeof client.linuxhostings>['sites']>[0],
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
        .linuxhostings(params)
        .sites(params2)
        .hostheaders.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostLinuxhostingsDomainNameSitesSiteNameHostheaders<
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
  params: () => Parameters<typeof client.linuxhostings>[0],
  params2: () => Parameters<ReturnType<typeof client.linuxhostings>['sites']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostLinuxhostingsDomainNameSitesSiteNameHostheadersMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.linuxhostings>[0],
  params2: Parameters<ReturnType<typeof client.linuxhostings>['sites']>[0],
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
        .linuxhostings(params)
        .sites(params2)
        .http2.configuration.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutLinuxhostingsDomainNameSitesSiteNameHttp2Configuration<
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
  params: () => Parameters<typeof client.linuxhostings>[0],
  params2: () => Parameters<ReturnType<typeof client.linuxhostings>['sites']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPutLinuxhostingsDomainNameSitesSiteNameHttp2ConfigurationMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.linuxhostings>[0]) {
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
        .linuxhostings(params)
        .ssh.configuration.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutLinuxhostingsDomainNameSshConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.linuxhostings>['ssh']['configuration']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.linuxhostings>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutLinuxhostingsDomainNameSshConfigurationMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getLinuxhostingsDomainNameSshKeysQueryKey(
  params: Parameters<typeof client.linuxhostings>[0],
  options: Parameters<ReturnType<typeof client.linuxhostings>['ssh']['keys']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['linuxhostings', '/linuxhostings/{domainName}/ssh/keys', params, keyArgs] as const
}

export function getLinuxhostingsDomainNameSshKeysQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.linuxhostings>['ssh']['keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.linuxhostings>['ssh']['keys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.linuxhostings>[0],
  options: Parameters<ReturnType<typeof client.linuxhostings>['ssh']['keys']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.linuxhostings>['ssh']['keys']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLinuxhostingsDomainNameSshKeysQueryKey>
  >({
    queryKey: getLinuxhostingsDomainNameSshKeysQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .linuxhostings(params)
        .ssh.keys.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createLinuxhostingsDomainNameSshKeys<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.linuxhostings>['ssh']['keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.linuxhostings>['ssh']['keys']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.linuxhostings>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.linuxhostings>['ssh']['keys']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLinuxhostingsDomainNameSshKeysQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.linuxhostings>['ssh']['keys']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getLinuxhostingsDomainNameSshKeysQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.linuxhostings>[0]) {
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
      const { data, error } = await client.linuxhostings(params).ssh.keys.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostLinuxhostingsDomainNameSshKeys<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.linuxhostings>['ssh']['keys']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.linuxhostings>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostLinuxhostingsDomainNameSshKeysMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.linuxhostings>[0],
  params2: Parameters<ReturnType<typeof client.linuxhostings>['ssh']['keys']>[0],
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
        .linuxhostings(params)
        .ssh.keys(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteLinuxhostingsDomainNameSshKeysFingerprint<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.linuxhostings>['ssh']['keys']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.linuxhostings>[0],
  params2: () => Parameters<ReturnType<typeof client.linuxhostings>['ssh']['keys']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteLinuxhostingsDomainNameSshKeysFingerprintMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.linuxhostings>[0],
  params2: Parameters<ReturnType<typeof client.linuxhostings>['sslsettings']>[0],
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
        .linuxhostings(params)
        .sslsettings(params2)
        .autoredirect.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutLinuxhostingsDomainNameSslsettingsHostnameAutoredirect<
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
  params: () => Parameters<typeof client.linuxhostings>[0],
  params2: () => Parameters<ReturnType<typeof client.linuxhostings>['sslsettings']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPutLinuxhostingsDomainNameSslsettingsHostnameAutoredirectMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.linuxhostings>[0],
  params2: Parameters<ReturnType<typeof client.linuxhostings>['sslsettings']>[0],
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
        .linuxhostings(params)
        .sslsettings(params2)
        .letsencrypt.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutLinuxhostingsDomainNameSslsettingsHostnameLetsencrypt<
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
  params: () => Parameters<typeof client.linuxhostings>[0],
  params2: () => Parameters<ReturnType<typeof client.linuxhostings>['sslsettings']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPutLinuxhostingsDomainNameSslsettingsHostnameLetsencryptMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.linuxhostings>[0]) {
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
      const { data, error } = await client.linuxhostings(params).subsites.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostLinuxhostingsDomainNameSubsites<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.linuxhostings>['subsites']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.linuxhostings>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostLinuxhostingsDomainNameSubsitesMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.linuxhostings>[0],
  params2: Parameters<ReturnType<typeof client.linuxhostings>['subsites']>[0],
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
        .linuxhostings(params)
        .subsites(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteLinuxhostingsDomainNameSubsitesSiteName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.linuxhostings>['subsites']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.linuxhostings>[0],
  params2: () => Parameters<ReturnType<typeof client.linuxhostings>['subsites']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteLinuxhostingsDomainNameSubsitesSiteNameMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getMailboxesQueryKey(options?: Parameters<typeof client.mailboxes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['mailboxes', '/mailboxes', keyArgs] as const
}

export function getMailboxesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.mailboxes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mailboxes.get>>['error'], null>,
>(options?: Parameters<typeof client.mailboxes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.mailboxes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMailboxesQueryKey>
  >({
    queryKey: getMailboxesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.mailboxes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createMailboxes<
  TData = Extract<Awaited<ReturnType<typeof client.mailboxes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mailboxes.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.mailboxes.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getMailboxesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.mailboxes.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMailboxesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostMailboxes<
  TError = Exclude<Awaited<ReturnType<typeof client.mailboxes.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.mailboxes.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.mailboxes.post>[0]
            options?: Parameters<typeof client.mailboxes.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostMailboxesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getMailboxesMailboxNameQueryKey(
  params: Parameters<typeof client.mailboxes>[0],
  options: Parameters<ReturnType<typeof client.mailboxes>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['mailboxes', '/mailboxes/{mailboxName}', params, keyArgs] as const
}

export function getMailboxesMailboxNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.mailboxes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.mailboxes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.mailboxes>[0],
  options: Parameters<ReturnType<typeof client.mailboxes>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.mailboxes>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMailboxesMailboxNameQueryKey>
  >({
    queryKey: getMailboxesMailboxNameQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .mailboxes(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createMailboxesMailboxName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.mailboxes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.mailboxes>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.mailboxes>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.mailboxes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMailboxesMailboxNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.mailboxes>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getMailboxesMailboxNameQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.mailboxes>[0]) {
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
      const { data, error } = await client.mailboxes(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteMailboxesMailboxName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.mailboxes>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.mailboxes>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteMailboxesMailboxNameMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.mailboxes>[0]) {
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
      const { data, error } = await client.mailboxes(params).autoforward.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutMailboxesMailboxNameAutoforward<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.mailboxes>['autoforward']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.mailboxes>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutMailboxesMailboxNameAutoforwardMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.mailboxes>[0]) {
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
      const { data, error } = await client.mailboxes(params).autoreply.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutMailboxesMailboxNameAutoreply<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.mailboxes>['autoreply']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.mailboxes>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutMailboxesMailboxNameAutoreplyMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.mailboxes>[0]) {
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
      const { data, error } = await client.mailboxes(params).password.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutMailboxesMailboxNamePassword<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.mailboxes>['password']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.mailboxes>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutMailboxesMailboxNamePasswordMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getMailzonesDomainNameQueryKey(
  params: Parameters<typeof client.mailzones>[0],
  options: Parameters<ReturnType<typeof client.mailzones>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['mailzones', '/mailzones/{domainName}', params, keyArgs] as const
}

export function getMailzonesDomainNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.mailzones>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.mailzones>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.mailzones>[0],
  options: Parameters<ReturnType<typeof client.mailzones>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.mailzones>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMailzonesDomainNameQueryKey>
  >({
    queryKey: getMailzonesDomainNameQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .mailzones(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createMailzonesDomainName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.mailzones>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.mailzones>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.mailzones>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.mailzones>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMailzonesDomainNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.mailzones>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getMailzonesDomainNameQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.mailzones>[0]) {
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
      const { data, error } = await client.mailzones(params).aliases.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostMailzonesDomainNameAliases<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.mailzones>['aliases']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.mailzones>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostMailzonesDomainNameAliasesMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.mailzones>[0],
  params2: Parameters<ReturnType<typeof client.mailzones>['aliases']>[0],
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
      const { data, error } = await client.mailzones(params).aliases(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutMailzonesDomainNameAliasesEmailAddress<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.mailzones>['aliases']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.mailzones>[0],
  params2: () => Parameters<ReturnType<typeof client.mailzones>['aliases']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutMailzonesDomainNameAliasesEmailAddressMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.mailzones>[0],
  params2: Parameters<ReturnType<typeof client.mailzones>['aliases']>[0],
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
      const { data, error } = await client.mailzones(params).aliases(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteMailzonesDomainNameAliasesEmailAddress<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.mailzones>['aliases']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.mailzones>[0],
  params2: () => Parameters<ReturnType<typeof client.mailzones>['aliases']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteMailzonesDomainNameAliasesEmailAddressMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.mailzones>[0]) {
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
      const { data, error } = await client.mailzones(params).antispam.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutMailzonesDomainNameAntispam<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.mailzones>['antispam']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.mailzones>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutMailzonesDomainNameAntispamMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.mailzones>[0]) {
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
      const { data, error } = await client.mailzones(params).catchall.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostMailzonesDomainNameCatchall<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.mailzones>['catchall']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.mailzones>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostMailzonesDomainNameCatchallMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.mailzones>[0],
  params2: Parameters<ReturnType<typeof client.mailzones>['catchall']>[0],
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
      const { data, error } = await client.mailzones(params).catchall(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteMailzonesDomainNameCatchallEmailAddress<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.mailzones>['catchall']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.mailzones>[0],
  params2: () => Parameters<ReturnType<typeof client.mailzones>['catchall']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteMailzonesDomainNameCatchallEmailAddressMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.mailzones>[0]) {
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
      const { data, error } = await client.mailzones(params).smtpdomains.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostMailzonesDomainNameSmtpdomains<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.mailzones>['smtpdomains']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.mailzones>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostMailzonesDomainNameSmtpdomainsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.mailzones>[0],
  params2: Parameters<ReturnType<typeof client.mailzones>['smtpdomains']>[0],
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
      const { data, error } = await client.mailzones(params).smtpdomains(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutMailzonesDomainNameSmtpdomainsHostname<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.mailzones>['smtpdomains']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.mailzones>[0],
  params2: () => Parameters<ReturnType<typeof client.mailzones>['smtpdomains']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutMailzonesDomainNameSmtpdomainsHostnameMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.mailzones>[0],
  params2: Parameters<ReturnType<typeof client.mailzones>['smtpdomains']>[0],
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
        .mailzones(params)
        .smtpdomains(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteMailzonesDomainNameSmtpdomainsHostname<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.mailzones>['smtpdomains']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.mailzones>[0],
  params2: () => Parameters<ReturnType<typeof client.mailzones>['smtpdomains']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteMailzonesDomainNameSmtpdomainsHostnameMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getMysqldatabasesQueryKey(
  options?: Parameters<typeof client.mysqldatabases.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['mysqldatabases', '/mysqldatabases', keyArgs] as const
}

export function getMysqldatabasesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.mysqldatabases.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mysqldatabases.get>>['error'], null>,
>(options?: Parameters<typeof client.mysqldatabases.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.mysqldatabases.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMysqldatabasesQueryKey>
  >({
    queryKey: getMysqldatabasesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.mysqldatabases.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createMysqldatabases<
  TData = Extract<Awaited<ReturnType<typeof client.mysqldatabases.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.mysqldatabases.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.mysqldatabases.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getMysqldatabasesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.mysqldatabases.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMysqldatabasesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostMysqldatabases<
  TError = Exclude<Awaited<ReturnType<typeof client.mysqldatabases.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.mysqldatabases.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.mysqldatabases.post>[0]
            options?: Parameters<typeof client.mysqldatabases.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostMysqldatabasesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getMysqldatabasesDatabaseNameQueryKey(
  params: Parameters<typeof client.mysqldatabases>[0],
  options: Parameters<ReturnType<typeof client.mysqldatabases>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['mysqldatabases', '/mysqldatabases/{databaseName}', params, keyArgs] as const
}

export function getMysqldatabasesDatabaseNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.mysqldatabases>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.mysqldatabases>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.mysqldatabases>[0],
  options: Parameters<ReturnType<typeof client.mysqldatabases>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.mysqldatabases>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMysqldatabasesDatabaseNameQueryKey>
  >({
    queryKey: getMysqldatabasesDatabaseNameQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .mysqldatabases(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createMysqldatabasesDatabaseName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.mysqldatabases>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.mysqldatabases>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.mysqldatabases>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.mysqldatabases>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMysqldatabasesDatabaseNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.mysqldatabases>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getMysqldatabasesDatabaseNameQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.mysqldatabases>[0]) {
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
      const { data, error } = await client.mysqldatabases(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteMysqldatabasesDatabaseName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.mysqldatabases>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.mysqldatabases>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteMysqldatabasesDatabaseNameMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getMysqldatabasesDatabaseNameUsersQueryKey(
  params: Parameters<typeof client.mysqldatabases>[0],
  options: Parameters<ReturnType<typeof client.mysqldatabases>['users']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['mysqldatabases', '/mysqldatabases/{databaseName}/users', params, keyArgs] as const
}

export function getMysqldatabasesDatabaseNameUsersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.mysqldatabases>['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.mysqldatabases>['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.mysqldatabases>[0],
  options: Parameters<ReturnType<typeof client.mysqldatabases>['users']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.mysqldatabases>['users']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMysqldatabasesDatabaseNameUsersQueryKey>
  >({
    queryKey: getMysqldatabasesDatabaseNameUsersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .mysqldatabases(params)
        .users.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createMysqldatabasesDatabaseNameUsers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.mysqldatabases>['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.mysqldatabases>['users']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.mysqldatabases>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.mysqldatabases>['users']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMysqldatabasesDatabaseNameUsersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.mysqldatabases>['users']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getMysqldatabasesDatabaseNameUsersQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.mysqldatabases>[0]) {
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
      const { data, error } = await client.mysqldatabases(params).users.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostMysqldatabasesDatabaseNameUsers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.mysqldatabases>['users']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.mysqldatabases>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostMysqldatabasesDatabaseNameUsersMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.mysqldatabases>[0],
  params2: Parameters<ReturnType<typeof client.mysqldatabases>['users']>[0],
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
        .mysqldatabases(params)
        .users(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteMysqldatabasesDatabaseNameUsersUserName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.mysqldatabases>['users']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.mysqldatabases>[0],
  params2: () => Parameters<ReturnType<typeof client.mysqldatabases>['users']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteMysqldatabasesDatabaseNameUsersUserNameMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.mysqldatabases>[0],
  params2: Parameters<ReturnType<typeof client.mysqldatabases>['users']>[0],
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
        .mysqldatabases(params)
        .users(params2)
        .password.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutMysqldatabasesDatabaseNameUsersUserNamePassword<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.mysqldatabases>['users']>['password']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.mysqldatabases>[0],
  params2: () => Parameters<ReturnType<typeof client.mysqldatabases>['users']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutMysqldatabasesDatabaseNameUsersUserNamePasswordMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.mysqldatabases>[0],
  params2: Parameters<ReturnType<typeof client.mysqldatabases>['users']>[0],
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
        .mysqldatabases(params)
        .users(params2)
        .status.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutMysqldatabasesDatabaseNameUsersUserNameStatus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.mysqldatabases>['users']>['status']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.mysqldatabases>[0],
  params2: () => Parameters<ReturnType<typeof client.mysqldatabases>['users']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutMysqldatabasesDatabaseNameUsersUserNameStatusMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getProvisioningjobsJobIdQueryKey(
  params: Parameters<typeof client.provisioningjobs>[0],
  options: Parameters<ReturnType<typeof client.provisioningjobs>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['provisioningjobs', '/provisioningjobs/{jobId}', params, keyArgs] as const
}

export function getProvisioningjobsJobIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.provisioningjobs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.provisioningjobs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.provisioningjobs>[0],
  options: Parameters<ReturnType<typeof client.provisioningjobs>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.provisioningjobs>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProvisioningjobsJobIdQueryKey>
  >({
    queryKey: getProvisioningjobsJobIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .provisioningjobs(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createProvisioningjobsJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.provisioningjobs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.provisioningjobs>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.provisioningjobs>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.provisioningjobs>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getProvisioningjobsJobIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.provisioningjobs>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getProvisioningjobsJobIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getServicepacksQueryKey() {
  return ['servicepacks', '/servicepacks'] as const
}

export function getServicepacksQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.servicepacks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.servicepacks.get>>['error'], null>,
>(options?: Parameters<typeof client.servicepacks.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.servicepacks.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getServicepacksQueryKey>
  >({
    queryKey: getServicepacksQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.servicepacks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createServicepacks<
  TData = Extract<Awaited<ReturnType<typeof client.servicepacks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.servicepacks.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.servicepacks.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getServicepacksQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.servicepacks.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getServicepacksQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSshQueryKey(options?: Parameters<typeof client.ssh.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ssh', '/ssh', keyArgs] as const
}

export function getSshQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.ssh.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ssh.get>>['error'], null>,
>(options?: Parameters<typeof client.ssh.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.ssh.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSshQueryKey>
  >({
    queryKey: getSshQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ssh.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSsh<
  TData = Extract<Awaited<ReturnType<typeof client.ssh.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ssh.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.ssh.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSshQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ssh.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSshQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSslcertificaterequestsQueryKey(
  options?: Parameters<typeof client.sslcertificaterequests.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sslcertificaterequests', '/sslcertificaterequests', keyArgs] as const
}

export function getSslcertificaterequestsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sslcertificaterequests.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sslcertificaterequests.get>>['error'], null>,
>(options?: Parameters<typeof client.sslcertificaterequests.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.sslcertificaterequests.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSslcertificaterequestsQueryKey>
  >({
    queryKey: getSslcertificaterequestsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sslcertificaterequests.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSslcertificaterequests<
  TData = Extract<
    Awaited<ReturnType<typeof client.sslcertificaterequests.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sslcertificaterequests.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.sslcertificaterequests.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSslcertificaterequestsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sslcertificaterequests.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSslcertificaterequestsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostSslcertificaterequests<
  TError = Exclude<Awaited<ReturnType<typeof client.sslcertificaterequests.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSslcertificaterequestsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSslcertificaterequestsIdQueryKey(
  params: Parameters<typeof client.sslcertificaterequests>[0],
) {
  return ['sslcertificaterequests', '/sslcertificaterequests/{id}', params] as const
}

export function getSslcertificaterequestsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sslcertificaterequests>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sslcertificaterequests>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sslcertificaterequests>[0],
  options?: Parameters<ReturnType<typeof client.sslcertificaterequests>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sslcertificaterequests>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSslcertificaterequestsIdQueryKey>
  >({
    queryKey: getSslcertificaterequestsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sslcertificaterequests(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSslcertificaterequestsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sslcertificaterequests>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sslcertificaterequests>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.sslcertificaterequests>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sslcertificaterequests>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSslcertificaterequestsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sslcertificaterequests>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSslcertificaterequestsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.sslcertificaterequests>[0]) {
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
      const { data, error } = await client.sslcertificaterequests(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutSslcertificaterequestsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sslcertificaterequests>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.sslcertificaterequests>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutSslcertificaterequestsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSslcertificatesQueryKey(
  options?: Parameters<typeof client.sslcertificates.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sslcertificates', '/sslcertificates', keyArgs] as const
}

export function getSslcertificatesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.sslcertificates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sslcertificates.get>>['error'], null>,
>(options?: Parameters<typeof client.sslcertificates.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.sslcertificates.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSslcertificatesQueryKey>
  >({
    queryKey: getSslcertificatesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sslcertificates.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSslcertificates<
  TData = Extract<Awaited<ReturnType<typeof client.sslcertificates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sslcertificates.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.sslcertificates.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSslcertificatesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sslcertificates.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSslcertificatesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSslcertificatesSha1FingerprintQueryKey(
  params: Parameters<typeof client.sslcertificates>[0],
  options: Parameters<ReturnType<typeof client.sslcertificates>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sslcertificates', '/sslcertificates/{sha1Fingerprint}', params, keyArgs] as const
}

export function getSslcertificatesSha1FingerprintQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sslcertificates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sslcertificates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sslcertificates>[0],
  options: Parameters<ReturnType<typeof client.sslcertificates>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sslcertificates>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSslcertificatesSha1FingerprintQueryKey>
  >({
    queryKey: getSslcertificatesSha1FingerprintQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sslcertificates(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSslcertificatesSha1Fingerprint<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sslcertificates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sslcertificates>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.sslcertificates>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sslcertificates>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSslcertificatesSha1FingerprintQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.sslcertificates>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getSslcertificatesSha1FingerprintQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getSslcertificatesSha1FingerprintDownloadQueryKey(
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

export function getSslcertificatesSha1FingerprintDownloadQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sslcertificates>['download']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sslcertificates>['download']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sslcertificates>[0],
  options: Parameters<ReturnType<typeof client.sslcertificates>['download']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sslcertificates>['download']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSslcertificatesSha1FingerprintDownloadQueryKey>
  >({
    queryKey: getSslcertificatesSha1FingerprintDownloadQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sslcertificates(params)
        .download.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSslcertificatesSha1FingerprintDownload<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sslcertificates>['download']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sslcertificates>['download']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.sslcertificates>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sslcertificates>['download']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSslcertificatesSha1FingerprintDownloadQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.sslcertificates>['download']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getSslcertificatesSha1FingerprintDownloadQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getWindowshostingsQueryKey(
  options?: Parameters<typeof client.windowshostings.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['windowshostings', '/windowshostings', keyArgs] as const
}

export function getWindowshostingsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.windowshostings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.windowshostings.get>>['error'], null>,
>(options?: Parameters<typeof client.windowshostings.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.windowshostings.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getWindowshostingsQueryKey>
  >({
    queryKey: getWindowshostingsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.windowshostings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createWindowshostings<
  TData = Extract<Awaited<ReturnType<typeof client.windowshostings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.windowshostings.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.windowshostings.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getWindowshostingsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.windowshostings.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getWindowshostingsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getWindowshostingsDomainNameQueryKey(
  params: Parameters<typeof client.windowshostings>[0],
  options: Parameters<ReturnType<typeof client.windowshostings>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['windowshostings', '/windowshostings/{domainName}', params, keyArgs] as const
}

export function getWindowshostingsDomainNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.windowshostings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.windowshostings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.windowshostings>[0],
  options: Parameters<ReturnType<typeof client.windowshostings>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.windowshostings>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWindowshostingsDomainNameQueryKey>
  >({
    queryKey: getWindowshostingsDomainNameQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .windowshostings(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createWindowshostingsDomainName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.windowshostings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.windowshostings>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.windowshostings>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.windowshostings>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getWindowshostingsDomainNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.windowshostings>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getWindowshostingsDomainNameQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}
