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

export function getApiKey() {
  return ['api'] as const
}

export function getApiV3AccountsIndexQueryKey(
  options?: Parameters<typeof client.api.v3.accounts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/accounts/', keyArgs] as const
}

export function getApiV3AccountsIndexQueryOptions(
  options?: Parameters<typeof client.api.v3.accounts.get>[0],
) {
  return {
    queryKey: getApiV3AccountsIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3.accounts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3AccountsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.v3.accounts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v3.accounts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v3.accounts.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v3.accounts.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV3AccountsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v3.accounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV3AccountsIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3.accounts.get({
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

export function getApiV3AccountsAccountIdAnalyticsCredentialsIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  options?: Parameters<
    ReturnType<typeof client.api.v3.accounts>['analytics-credentials']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v3/accounts/{account_id}/analytics-credentials/',
    toValue(params),
    keyArgs,
  ] as const
}

export function getApiV3AccountsAccountIdAnalyticsCredentialsIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  options?: Parameters<
    ReturnType<typeof client.api.v3.accounts>['analytics-credentials']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiV3AccountsAccountIdAnalyticsCredentialsIndexQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        ['analytics-credentials'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3AccountsAccountIdAnalyticsCredentialsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['analytics-credentials']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['analytics-credentials']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['analytics-credentials']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['analytics-credentials']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3AccountsAccountIdAnalyticsCredentialsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.api.v3.accounts>['analytics-credentials']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV3AccountsAccountIdAnalyticsCredentialsIndexQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3
          .accounts(toValue(params))
          ['analytics-credentials'].get({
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

export function getPostApiV3AccountsAccountIdAnalyticsCredentialsIndexMutationKey() {
  return ['api', '/api/v3/accounts/{account_id}/analytics-credentials/', 'POST'] as const
}

export function getPostApiV3AccountsAccountIdAnalyticsCredentialsIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['analytics-credentials']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['analytics-credentials']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.api.v3.accounts>['analytics-credentials']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.api.v3.accounts>['analytics-credentials']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3AccountsAccountIdAnalyticsCredentialsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        ['analytics-credentials'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3AccountsAccountIdAnalyticsCredentialsIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['analytics-credentials']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['analytics-credentials']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.v3.accounts>['analytics-credentials']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v3.accounts>['analytics-credentials']['post']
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
  const mutationDefaults = getPostApiV3AccountsAccountIdAnalyticsCredentialsIndexMutationOptions<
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

export function getApiV3AccountsAccountIdAnalyticsCredentialsIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['analytics-credentials']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['analytics-credentials']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v3/accounts/{account_id}/analytics-credentials/{id}/',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getApiV3AccountsAccountIdAnalyticsCredentialsIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['analytics-credentials']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['analytics-credentials']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiV3AccountsAccountIdAnalyticsCredentialsIdIndexQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        ['analytics-credentials'](toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3AccountsAccountIdAnalyticsCredentialsIdIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['analytics-credentials']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['analytics-credentials']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['analytics-credentials']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v3.accounts>['analytics-credentials']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v3.accounts>['analytics-credentials']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3AccountsAccountIdAnalyticsCredentialsIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['analytics-credentials']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV3AccountsAccountIdAnalyticsCredentialsIdIndexQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3
          .accounts(toValue(params))
          ['analytics-credentials'](toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteApiV3AccountsAccountIdAnalyticsCredentialsIdIndexMutationKey() {
  return ['api', '/api/v3/accounts/{account_id}/analytics-credentials/{id}/', 'DELETE'] as const
}

export function getDeleteApiV3AccountsAccountIdAnalyticsCredentialsIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['analytics-credentials']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['analytics-credentials']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['analytics-credentials']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['analytics-credentials']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['analytics-credentials']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV3AccountsAccountIdAnalyticsCredentialsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        ['analytics-credentials'](toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['analytics-credentials']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v3.accounts>['analytics-credentials']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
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
    getDeleteApiV3AccountsAccountIdAnalyticsCredentialsIdIndexMutationOptions<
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

export function getPatchApiV3AccountsAccountIdAnalyticsCredentialsIdIndexMutationKey() {
  return ['api', '/api/v3/accounts/{account_id}/analytics-credentials/{id}/', 'PATCH'] as const
}

export function getPatchApiV3AccountsAccountIdAnalyticsCredentialsIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['analytics-credentials']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['analytics-credentials']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['analytics-credentials']>['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['analytics-credentials']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['analytics-credentials']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiV3AccountsAccountIdAnalyticsCredentialsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        ['analytics-credentials'](toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['analytics-credentials']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v3.accounts>['analytics-credentials']
                >['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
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
  const mutationDefaults = getPatchApiV3AccountsAccountIdAnalyticsCredentialsIdIndexMutationOptions<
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

export function getPostApiV3AccountsAccountIdAssignGroupsIndexMutationKey() {
  return ['api', '/api/v3/accounts/{account_id}/assign-groups/', 'POST'] as const
}

export function getPostApiV3AccountsAccountIdAssignGroupsIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['assign-groups']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['assign-groups']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v3.accounts>['assign-groups']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.accounts>['assign-groups']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3AccountsAccountIdAssignGroupsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        ['assign-groups'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3AccountsAccountIdAssignGroupsIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['assign-groups']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['assign-groups']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v3.accounts>['assign-groups']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v3.accounts>['assign-groups']['post']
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
  const mutationDefaults = getPostApiV3AccountsAccountIdAssignGroupsIndexMutationOptions<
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

export function getApiV3AccountsAccountIdAuditLogsIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v3.accounts>['audit-logs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/accounts/{account_id}/audit-logs/', toValue(params), keyArgs] as const
}

export function getApiV3AccountsAccountIdAuditLogsIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v3.accounts>['audit-logs']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV3AccountsAccountIdAuditLogsIndexQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        ['audit-logs'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3AccountsAccountIdAuditLogsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['audit-logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['audit-logs']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['audit-logs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['audit-logs']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3AccountsAccountIdAuditLogsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.accounts>['audit-logs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV3AccountsAccountIdAuditLogsIndexQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3
          .accounts(toValue(params))
          ['audit-logs'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV3AccountsAccountIdAuditLogsDownloadIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  options?: Parameters<
    ReturnType<typeof client.api.v3.accounts>['audit-logs']['download']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v3/accounts/{account_id}/audit-logs/download/',
    toValue(params),
    keyArgs,
  ] as const
}

export function getApiV3AccountsAccountIdAuditLogsDownloadIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  options?: Parameters<
    ReturnType<typeof client.api.v3.accounts>['audit-logs']['download']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiV3AccountsAccountIdAuditLogsDownloadIndexQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        ['audit-logs'].download.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3AccountsAccountIdAuditLogsDownloadIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['audit-logs']['download']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['audit-logs']['download']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['audit-logs']['download']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['audit-logs']['download']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3AccountsAccountIdAuditLogsDownloadIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.api.v3.accounts>['audit-logs']['download']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV3AccountsAccountIdAuditLogsDownloadIndexQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3
          .accounts(toValue(params))
          ['audit-logs'].download.get({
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

export function getApiV3AccountsAccountIdAuditLogsExportIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v3.accounts>['audit-logs']['export']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v3/accounts/{account_id}/audit-logs/export/',
    toValue(params),
    keyArgs,
  ] as const
}

export function getApiV3AccountsAccountIdAuditLogsExportIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v3.accounts>['audit-logs']['export']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getApiV3AccountsAccountIdAuditLogsExportIndexQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        ['audit-logs'].export.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3AccountsAccountIdAuditLogsExportIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['audit-logs']['export']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['audit-logs']['export']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['audit-logs']['export']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['audit-logs']['export']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3AccountsAccountIdAuditLogsExportIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.api.v3.accounts>['audit-logs']['export']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV3AccountsAccountIdAuditLogsExportIndexQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3
          .accounts(toValue(params))
          ['audit-logs'].export.get({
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

export function getPostApiV3AccountsAccountIdAuditLogsExportIndexMutationKey() {
  return ['api', '/api/v3/accounts/{account_id}/audit-logs/export/', 'POST'] as const
}

export function getPostApiV3AccountsAccountIdAuditLogsExportIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['audit-logs']['export']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['audit-logs']['export']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.api.v3.accounts>['audit-logs']['export']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.api.v3.accounts>['audit-logs']['export']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3AccountsAccountIdAuditLogsExportIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        ['audit-logs'].export.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3AccountsAccountIdAuditLogsExportIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['audit-logs']['export']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['audit-logs']['export']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.api.v3.accounts>['audit-logs']['export']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v3.accounts>['audit-logs']['export']['post']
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
  const mutationDefaults = getPostApiV3AccountsAccountIdAuditLogsExportIndexMutationOptions<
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

export function getApiV3AccountsAccountIdAuditLogsExportJobIdentifierDownloadIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['audit-logs']['export']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['audit-logs']['export']>['download']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v3/accounts/{account_id}/audit-logs/export/{job_identifier}/download/',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getApiV3AccountsAccountIdAuditLogsExportJobIdentifierDownloadIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['audit-logs']['export']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['audit-logs']['export']>['download']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiV3AccountsAccountIdAuditLogsExportJobIdentifierDownloadIndexQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        ['audit-logs'].export(toValue(params2))
        .download.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3AccountsAccountIdAuditLogsExportJobIdentifierDownloadIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v3.accounts>['audit-logs']['export']
        >['download']['get']
      >
    >,
    { error: null }
  >['data'],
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['audit-logs']['export']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          TError,
          TData,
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
          ReturnType<
            typeof getApiV3AccountsAccountIdAuditLogsExportJobIdentifierDownloadIndexQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.api.v3.accounts>['audit-logs']['export']
      >['download']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV3AccountsAccountIdAuditLogsExportJobIdentifierDownloadIndexQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3
          .accounts(toValue(params))
          ['audit-logs'].export(toValue(params2))
          .download.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV3AccountsAccountIdConnectionsIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v3.accounts>['connections']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/accounts/{account_id}/connections/', toValue(params), keyArgs] as const
}

export function getApiV3AccountsAccountIdConnectionsIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v3.accounts>['connections']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV3AccountsAccountIdConnectionsIndexQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        .connections.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3AccountsAccountIdConnectionsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['connections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['connections']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['connections']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['connections']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3AccountsAccountIdConnectionsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.accounts>['connections']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV3AccountsAccountIdConnectionsIndexQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3
          .accounts(toValue(params))
          .connections.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV3AccountsAccountIdConnectionsIndexMutationKey() {
  return ['api', '/api/v3/accounts/{account_id}/connections/', 'POST'] as const
}

export function getPostApiV3AccountsAccountIdConnectionsIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['connections']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['connections']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v3.accounts>['connections']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.accounts>['connections']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3AccountsAccountIdConnectionsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        .connections.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3AccountsAccountIdConnectionsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['connections']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['connections']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v3.accounts>['connections']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v3.accounts>['connections']['post']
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
  const mutationDefaults = getPostApiV3AccountsAccountIdConnectionsIndexMutationOptions<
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

export function getApiV3AccountsAccountIdConnectionsIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['connections']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['connections']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v3/accounts/{account_id}/connections/{id}/',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getApiV3AccountsAccountIdConnectionsIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['connections']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['connections']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiV3AccountsAccountIdConnectionsIdIndexQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        .connections(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3AccountsAccountIdConnectionsIdIndex<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['connections']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['connections']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['connections']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v3.accounts>['connections']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v3.accounts>['connections']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3AccountsAccountIdConnectionsIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['connections']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV3AccountsAccountIdConnectionsIdIndexQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3
          .accounts(toValue(params))
          .connections(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteApiV3AccountsAccountIdConnectionsIdIndexMutationKey() {
  return ['api', '/api/v3/accounts/{account_id}/connections/{id}/', 'DELETE'] as const
}

export function getDeleteApiV3AccountsAccountIdConnectionsIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['connections']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['connections']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['connections']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['connections']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['connections']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV3AccountsAccountIdConnectionsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        .connections(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV3AccountsAccountIdConnectionsIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['connections']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['connections']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v3.accounts>['connections']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['connections']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['connections']>['delete']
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
  const mutationDefaults = getDeleteApiV3AccountsAccountIdConnectionsIdIndexMutationOptions<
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

export function getPatchApiV3AccountsAccountIdConnectionsIdIndexMutationKey() {
  return ['api', '/api/v3/accounts/{account_id}/connections/{id}/', 'PATCH'] as const
}

export function getPatchApiV3AccountsAccountIdConnectionsIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['connections']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['connections']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['connections']>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['connections']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['connections']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiV3AccountsAccountIdConnectionsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        .connections(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiV3AccountsAccountIdConnectionsIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['connections']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['connections']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v3.accounts>['connections']>['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['connections']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['connections']>['patch']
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
  const mutationDefaults = getPatchApiV3AccountsAccountIdConnectionsIdIndexMutationOptions<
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

export function getDeleteApiV3AccountsAccountIdEnvironmentsEnvironmentIdSaoCacheIndexMutationKey() {
  return [
    'api',
    '/api/v3/accounts/{account_id}/environments/{environment_id}/sao-cache/',
    'DELETE',
  ] as const
}

export function getDeleteApiV3AccountsAccountIdEnvironmentsEnvironmentIdSaoCacheIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['environments']>['sao-cache']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['environments']>[0]
  >,
) {
  return mutationOptions<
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
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['environments']>['sao-cache']['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['environments']>['sao-cache']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV3AccountsAccountIdEnvironmentsEnvironmentIdSaoCacheIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        .environments(toValue(params2))
        ['sao-cache'].delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['environments']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getDeleteApiV3AccountsAccountIdEnvironmentsEnvironmentIdSaoCacheIndexMutationOptions<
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

export function getApiV3AccountsAccountIdFavoriteAssetsIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v3.accounts>['favorite-assets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v3/accounts/{account_id}/favorite-assets/',
    toValue(params),
    keyArgs,
  ] as const
}

export function getApiV3AccountsAccountIdFavoriteAssetsIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v3.accounts>['favorite-assets']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV3AccountsAccountIdFavoriteAssetsIndexQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        ['favorite-assets'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3AccountsAccountIdFavoriteAssetsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['favorite-assets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['favorite-assets']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['favorite-assets']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['favorite-assets']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3AccountsAccountIdFavoriteAssetsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.accounts>['favorite-assets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV3AccountsAccountIdFavoriteAssetsIndexQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3
          .accounts(toValue(params))
          ['favorite-assets'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV3AccountsAccountIdGithubApplicationsIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v3.accounts>['github-applications']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v3/accounts/{account_id}/github-applications/',
    toValue(params),
    keyArgs,
  ] as const
}

export function getApiV3AccountsAccountIdGithubApplicationsIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v3.accounts>['github-applications']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getApiV3AccountsAccountIdGithubApplicationsIndexQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        ['github-applications'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3AccountsAccountIdGithubApplicationsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['github-applications']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['github-applications']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['github-applications']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['github-applications']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3AccountsAccountIdGithubApplicationsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.accounts>['github-applications']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV3AccountsAccountIdGithubApplicationsIndexQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3
          .accounts(toValue(params))
          ['github-applications'].get({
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

export function getPostApiV3AccountsAccountIdGithubApplicationsIndexMutationKey() {
  return ['api', '/api/v3/accounts/{account_id}/github-applications/', 'POST'] as const
}

export function getPostApiV3AccountsAccountIdGithubApplicationsIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['github-applications']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['github-applications']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v3.accounts>['github-applications']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.api.v3.accounts>['github-applications']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3AccountsAccountIdGithubApplicationsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        ['github-applications'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3AccountsAccountIdGithubApplicationsIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['github-applications']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['github-applications']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.v3.accounts>['github-applications']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v3.accounts>['github-applications']['post']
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
  const mutationDefaults = getPostApiV3AccountsAccountIdGithubApplicationsIndexMutationOptions<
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

export function getApiV3AccountsAccountIdGithubApplicationsIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['github-applications']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['github-applications']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v3/accounts/{account_id}/github-applications/{id}/',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getApiV3AccountsAccountIdGithubApplicationsIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['github-applications']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['github-applications']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiV3AccountsAccountIdGithubApplicationsIdIndexQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        ['github-applications'](toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3AccountsAccountIdGithubApplicationsIdIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['github-applications']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['github-applications']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['github-applications']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v3.accounts>['github-applications']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v3.accounts>['github-applications']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3AccountsAccountIdGithubApplicationsIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['github-applications']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV3AccountsAccountIdGithubApplicationsIdIndexQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3
          .accounts(toValue(params))
          ['github-applications'](toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteApiV3AccountsAccountIdGithubApplicationsIdIndexMutationKey() {
  return ['api', '/api/v3/accounts/{account_id}/github-applications/{id}/', 'DELETE'] as const
}

export function getDeleteApiV3AccountsAccountIdGithubApplicationsIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['github-applications']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['github-applications']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['github-applications']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['github-applications']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['github-applications']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV3AccountsAccountIdGithubApplicationsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        ['github-applications'](toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['github-applications']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v3.accounts>['github-applications']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['github-applications']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['github-applications']>['delete']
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
  const mutationDefaults = getDeleteApiV3AccountsAccountIdGithubApplicationsIdIndexMutationOptions<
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

export function getPatchApiV3AccountsAccountIdGithubApplicationsIdIndexMutationKey() {
  return ['api', '/api/v3/accounts/{account_id}/github-applications/{id}/', 'PATCH'] as const
}

export function getPatchApiV3AccountsAccountIdGithubApplicationsIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['github-applications']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['github-applications']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['github-applications']>['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['github-applications']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['github-applications']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiV3AccountsAccountIdGithubApplicationsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        ['github-applications'](toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['github-applications']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v3.accounts>['github-applications']
                >['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['github-applications']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['github-applications']>['patch']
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
  const mutationDefaults = getPatchApiV3AccountsAccountIdGithubApplicationsIdIndexMutationOptions<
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

export function getPostApiV3AccountsAccountIdGroupPermissionsGroupIdIndexMutationKey() {
  return ['api', '/api/v3/accounts/{account_id}/group-permissions/{group_id}/', 'POST'] as const
}

export function getPostApiV3AccountsAccountIdGroupPermissionsGroupIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['group-permissions']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['group-permissions']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['group-permissions']>['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['group-permissions']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['group-permissions']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3AccountsAccountIdGroupPermissionsGroupIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        ['group-permissions'](toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3AccountsAccountIdGroupPermissionsGroupIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['group-permissions']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['group-permissions']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v3.accounts>['group-permissions']>['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['group-permissions']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['group-permissions']>['post']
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
  const mutationDefaults = getPostApiV3AccountsAccountIdGroupPermissionsGroupIdIndexMutationOptions<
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

export function getApiV3AccountsAccountIdGroupsIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v3.accounts>['groups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/accounts/{account_id}/groups/', toValue(params), keyArgs] as const
}

export function getApiV3AccountsAccountIdGroupsIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v3.accounts>['groups']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV3AccountsAccountIdGroupsIndexQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        .groups.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3AccountsAccountIdGroupsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['groups']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['groups']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['groups']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3AccountsAccountIdGroupsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.accounts>['groups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV3AccountsAccountIdGroupsIndexQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3
          .accounts(toValue(params))
          .groups.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV3AccountsAccountIdGroupsIndexMutationKey() {
  return ['api', '/api/v3/accounts/{account_id}/groups/', 'POST'] as const
}

export function getPostApiV3AccountsAccountIdGroupsIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['groups']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['groups']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v3.accounts>['groups']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.accounts>['groups']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3AccountsAccountIdGroupsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        .groups.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3AccountsAccountIdGroupsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['groups']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['groups']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v3.accounts>['groups']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.accounts>['groups']['post']>[1]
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
  const mutationDefaults = getPostApiV3AccountsAccountIdGroupsIndexMutationOptions<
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

export function getApiV3AccountsAccountIdGroupsIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['groups']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.api.v3.accounts>['groups']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v3/accounts/{account_id}/groups/{id}/',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getApiV3AccountsAccountIdGroupsIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['groups']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.api.v3.accounts>['groups']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getApiV3AccountsAccountIdGroupsIdIndexQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        .groups(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3AccountsAccountIdGroupsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['groups']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['groups']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['groups']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['groups']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['groups']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3AccountsAccountIdGroupsIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v3.accounts>['groups']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV3AccountsAccountIdGroupsIdIndexQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3
          .accounts(toValue(params))
          .groups(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV3AccountsAccountIdGroupsIdIndexMutationKey() {
  return ['api', '/api/v3/accounts/{account_id}/groups/{id}/', 'POST'] as const
}

export function getPostApiV3AccountsAccountIdGroupsIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['groups']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['groups']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['groups']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.api.v3.accounts>['groups']>['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['groups']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3AccountsAccountIdGroupsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        .groups(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3AccountsAccountIdGroupsIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['groups']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['groups']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['groups']>['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['groups']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['groups']>['post']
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
  const mutationDefaults = getPostApiV3AccountsAccountIdGroupsIdIndexMutationOptions<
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

export function getPostApiV3AccountsAccountIdInvitesIndexMutationKey() {
  return ['api', '/api/v3/accounts/{account_id}/invites/', 'POST'] as const
}

export function getPostApiV3AccountsAccountIdInvitesIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['invites']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['invites']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v3.accounts>['invites']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.accounts>['invites']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3AccountsAccountIdInvitesIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        .invites.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3AccountsAccountIdInvitesIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['invites']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['invites']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v3.accounts>['invites']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.accounts>['invites']['post']>[1]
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
  const mutationDefaults = getPostApiV3AccountsAccountIdInvitesIndexMutationOptions<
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

export function getApiV3AccountsAccountIdIpRestrictionsIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v3.accounts>['ip-restrictions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v3/accounts/{account_id}/ip-restrictions/',
    toValue(params),
    keyArgs,
  ] as const
}

export function getApiV3AccountsAccountIdIpRestrictionsIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v3.accounts>['ip-restrictions']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV3AccountsAccountIdIpRestrictionsIndexQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        ['ip-restrictions'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3AccountsAccountIdIpRestrictionsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['ip-restrictions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['ip-restrictions']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['ip-restrictions']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['ip-restrictions']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3AccountsAccountIdIpRestrictionsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.accounts>['ip-restrictions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV3AccountsAccountIdIpRestrictionsIndexQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3
          .accounts(toValue(params))
          ['ip-restrictions'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV3AccountsAccountIdIpRestrictionsIndexMutationKey() {
  return ['api', '/api/v3/accounts/{account_id}/ip-restrictions/', 'POST'] as const
}

export function getPostApiV3AccountsAccountIdIpRestrictionsIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['ip-restrictions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['ip-restrictions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v3.accounts>['ip-restrictions']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.accounts>['ip-restrictions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3AccountsAccountIdIpRestrictionsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        ['ip-restrictions'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3AccountsAccountIdIpRestrictionsIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['ip-restrictions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['ip-restrictions']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.v3.accounts>['ip-restrictions']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v3.accounts>['ip-restrictions']['post']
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
  const mutationDefaults = getPostApiV3AccountsAccountIdIpRestrictionsIndexMutationOptions<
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

export function getPostApiV3AccountsAccountIdIpRestrictionsSetIndexMutationKey() {
  return ['api', '/api/v3/accounts/{account_id}/ip-restrictions-set/', 'POST'] as const
}

export function getPostApiV3AccountsAccountIdIpRestrictionsSetIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['ip-restrictions-set']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['ip-restrictions-set']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v3.accounts>['ip-restrictions-set']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.api.v3.accounts>['ip-restrictions-set']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3AccountsAccountIdIpRestrictionsSetIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        ['ip-restrictions-set'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3AccountsAccountIdIpRestrictionsSetIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['ip-restrictions-set']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['ip-restrictions-set']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.v3.accounts>['ip-restrictions-set']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v3.accounts>['ip-restrictions-set']['post']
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
  const mutationDefaults = getPostApiV3AccountsAccountIdIpRestrictionsSetIndexMutationOptions<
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

export function getApiV3AccountsAccountIdIpRestrictionsSetIdValidateIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['ip-restrictions-set']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['ip-restrictions-set']>['validate']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v3/accounts/{account_id}/ip-restrictions-set/{id}/validate/',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getApiV3AccountsAccountIdIpRestrictionsSetIdValidateIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['ip-restrictions-set']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['ip-restrictions-set']>['validate']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiV3AccountsAccountIdIpRestrictionsSetIdValidateIndexQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        ['ip-restrictions-set'](toValue(params2))
        .validate.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3AccountsAccountIdIpRestrictionsSetIdValidateIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v3.accounts>['ip-restrictions-set']
        >['validate']['get']
      >
    >,
    { error: null }
  >['data'],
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['ip-restrictions-set']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          TError,
          TData,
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
          ReturnType<typeof getApiV3AccountsAccountIdIpRestrictionsSetIdValidateIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.api.v3.accounts>['ip-restrictions-set']
      >['validate']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV3AccountsAccountIdIpRestrictionsSetIdValidateIndexQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3
          .accounts(toValue(params))
          ['ip-restrictions-set'](toValue(params2))
          .validate.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV3AccountsAccountIdIpRestrictionsSetIdValidateRuleIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['ip-restrictions-set']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['ip-restrictions-set']>['validate']
    >[0]
  >,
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
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getApiV3AccountsAccountIdIpRestrictionsSetIdValidateRuleIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['ip-restrictions-set']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['ip-restrictions-set']>['validate']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['ip-restrictions-set']>['validate']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiV3AccountsAccountIdIpRestrictionsSetIdValidateRuleIdQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        ['ip-restrictions-set'](toValue(params2))
        .validate(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3AccountsAccountIdIpRestrictionsSetIdValidateRuleId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['ip-restrictions-set']>['validate']
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['ip-restrictions-set']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['ip-restrictions-set']>['validate']
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          TError,
          TData,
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
          ReturnType<typeof getApiV3AccountsAccountIdIpRestrictionsSetIdValidateRuleIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['ip-restrictions-set']>['validate']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV3AccountsAccountIdIpRestrictionsSetIdValidateRuleIdQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3
          .accounts(toValue(params))
          ['ip-restrictions-set'](toValue(params2))
          .validate(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV3AccountsAccountIdIpRestrictionsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['ip-restrictions']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['ip-restrictions']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v3/accounts/{account_id}/ip-restrictions/{id}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getApiV3AccountsAccountIdIpRestrictionsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['ip-restrictions']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['ip-restrictions']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiV3AccountsAccountIdIpRestrictionsIdQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        ['ip-restrictions'](toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3AccountsAccountIdIpRestrictionsId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['ip-restrictions']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['ip-restrictions']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['ip-restrictions']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v3.accounts>['ip-restrictions']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v3.accounts>['ip-restrictions']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3AccountsAccountIdIpRestrictionsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['ip-restrictions']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV3AccountsAccountIdIpRestrictionsIdQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3
          .accounts(toValue(params))
          ['ip-restrictions'](toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV3AccountsAccountIdIpRestrictionsIdMutationKey() {
  return ['api', '/api/v3/accounts/{account_id}/ip-restrictions/{id}', 'PUT'] as const
}

export function getPutApiV3AccountsAccountIdIpRestrictionsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['ip-restrictions']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['ip-restrictions']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['ip-restrictions']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['ip-restrictions']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['ip-restrictions']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV3AccountsAccountIdIpRestrictionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        ['ip-restrictions'](toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV3AccountsAccountIdIpRestrictionsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['ip-restrictions']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['ip-restrictions']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v3.accounts>['ip-restrictions']>['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['ip-restrictions']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['ip-restrictions']>['put']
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
  const mutationDefaults = getPutApiV3AccountsAccountIdIpRestrictionsIdMutationOptions<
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

export function getDeleteApiV3AccountsAccountIdIpRestrictionsIdMutationKey() {
  return ['api', '/api/v3/accounts/{account_id}/ip-restrictions/{id}', 'DELETE'] as const
}

export function getDeleteApiV3AccountsAccountIdIpRestrictionsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['ip-restrictions']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['ip-restrictions']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['ip-restrictions']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['ip-restrictions']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['ip-restrictions']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV3AccountsAccountIdIpRestrictionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        ['ip-restrictions'](toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV3AccountsAccountIdIpRestrictionsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['ip-restrictions']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['ip-restrictions']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v3.accounts>['ip-restrictions']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['ip-restrictions']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['ip-restrictions']>['delete']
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
  const mutationDefaults = getDeleteApiV3AccountsAccountIdIpRestrictionsIdMutationOptions<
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

export function getApiV3AccountsAccountIdJobsTimezonesIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v3.accounts>['jobs']['timezones']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/accounts/{account_id}/jobs/timezones/', toValue(params), keyArgs] as const
}

export function getApiV3AccountsAccountIdJobsTimezonesIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v3.accounts>['jobs']['timezones']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV3AccountsAccountIdJobsTimezonesIndexQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        .jobs.timezones.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3AccountsAccountIdJobsTimezonesIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['jobs']['timezones']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['jobs']['timezones']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['jobs']['timezones']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['jobs']['timezones']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3AccountsAccountIdJobsTimezonesIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.accounts>['jobs']['timezones']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV3AccountsAccountIdJobsTimezonesIndexQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3
          .accounts(toValue(params))
          .jobs.timezones.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV3AccountsAccountIdLicenseMapsIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v3.accounts>['license-maps']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/accounts/{account_id}/license-maps/', toValue(params), keyArgs] as const
}

export function getApiV3AccountsAccountIdLicenseMapsIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v3.accounts>['license-maps']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV3AccountsAccountIdLicenseMapsIndexQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        ['license-maps'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3AccountsAccountIdLicenseMapsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['license-maps']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['license-maps']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['license-maps']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['license-maps']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3AccountsAccountIdLicenseMapsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.accounts>['license-maps']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV3AccountsAccountIdLicenseMapsIndexQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3
          .accounts(toValue(params))
          ['license-maps'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV3AccountsAccountIdLicenseMapsIndexMutationKey() {
  return ['api', '/api/v3/accounts/{account_id}/license-maps/', 'POST'] as const
}

export function getPostApiV3AccountsAccountIdLicenseMapsIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['license-maps']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['license-maps']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v3.accounts>['license-maps']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.accounts>['license-maps']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3AccountsAccountIdLicenseMapsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        ['license-maps'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3AccountsAccountIdLicenseMapsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['license-maps']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['license-maps']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v3.accounts>['license-maps']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v3.accounts>['license-maps']['post']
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
  const mutationDefaults = getPostApiV3AccountsAccountIdLicenseMapsIndexMutationOptions<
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

export function getApiV3AccountsAccountIdLicenseMapsIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['license-maps']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['license-maps']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v3/accounts/{account_id}/license-maps/{id}/',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getApiV3AccountsAccountIdLicenseMapsIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['license-maps']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['license-maps']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiV3AccountsAccountIdLicenseMapsIdIndexQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        ['license-maps'](toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3AccountsAccountIdLicenseMapsIdIndex<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['license-maps']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['license-maps']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['license-maps']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v3.accounts>['license-maps']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v3.accounts>['license-maps']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3AccountsAccountIdLicenseMapsIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['license-maps']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV3AccountsAccountIdLicenseMapsIdIndexQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3
          .accounts(toValue(params))
          ['license-maps'](toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV3AccountsAccountIdLicenseMapsIdIndexMutationKey() {
  return ['api', '/api/v3/accounts/{account_id}/license-maps/{id}/', 'POST'] as const
}

export function getPostApiV3AccountsAccountIdLicenseMapsIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['license-maps']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['license-maps']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['license-maps']>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['license-maps']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['license-maps']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3AccountsAccountIdLicenseMapsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        ['license-maps'](toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3AccountsAccountIdLicenseMapsIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['license-maps']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['license-maps']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v3.accounts>['license-maps']>['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['license-maps']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['license-maps']>['post']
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
  const mutationDefaults = getPostApiV3AccountsAccountIdLicenseMapsIdIndexMutationOptions<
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

export function getDeleteApiV3AccountsAccountIdLicenseMapsIdIndexMutationKey() {
  return ['api', '/api/v3/accounts/{account_id}/license-maps/{id}/', 'DELETE'] as const
}

export function getDeleteApiV3AccountsAccountIdLicenseMapsIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['license-maps']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['license-maps']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['license-maps']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['license-maps']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['license-maps']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV3AccountsAccountIdLicenseMapsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        ['license-maps'](toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV3AccountsAccountIdLicenseMapsIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['license-maps']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['license-maps']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v3.accounts>['license-maps']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['license-maps']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['license-maps']>['delete']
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
  const mutationDefaults = getDeleteApiV3AccountsAccountIdLicenseMapsIdIndexMutationOptions<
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

export function getApiV3AccountsAccountIdMantleMigrationStatusIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  options: Parameters<
    ReturnType<typeof client.api.v3.accounts>['mantle-migration']['status']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v3/accounts/{account_id}/mantle-migration/status/',
    toValue(params),
    keyArgs,
  ] as const
}

export function getApiV3AccountsAccountIdMantleMigrationStatusIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  options: Parameters<
    ReturnType<typeof client.api.v3.accounts>['mantle-migration']['status']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiV3AccountsAccountIdMantleMigrationStatusIndexQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        ['mantle-migration'].status.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3AccountsAccountIdMantleMigrationStatusIndex<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['mantle-migration']['status']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['mantle-migration']['status']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.v3.accounts>['mantle-migration']['status']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.v3.accounts>['mantle-migration']['status']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3AccountsAccountIdMantleMigrationStatusIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.v3.accounts>['mantle-migration']['status']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV3AccountsAccountIdMantleMigrationStatusIndexQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3
          .accounts(toValue(params))
          ['mantle-migration'].status.get({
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

export function getPostApiV3AccountsAccountIdMigrationInventoryEnvironmentOverridesDisableIndexMutationKey() {
  return [
    'api',
    '/api/v3/accounts/{account_id}/migration-inventory/environment-overrides/disable/',
    'POST',
  ] as const
}

export function getPostApiV3AccountsAccountIdMigrationInventoryEnvironmentOverridesDisableIndexMutationOptions<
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
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV3AccountsAccountIdMigrationInventoryEnvironmentOverridesDisableIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        ['migration-inventory']['environment-overrides'].disable.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getPostApiV3AccountsAccountIdMigrationInventoryEnvironmentOverridesDisableIndexMutationOptions<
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

export function getPostApiV3AccountsAccountIdMigrationInventoryEnvironmentOverridesEnableIndexMutationKey() {
  return [
    'api',
    '/api/v3/accounts/{account_id}/migration-inventory/environment-overrides/enable/',
    'POST',
  ] as const
}

export function getPostApiV3AccountsAccountIdMigrationInventoryEnvironmentOverridesEnableIndexMutationOptions<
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
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV3AccountsAccountIdMigrationInventoryEnvironmentOverridesEnableIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        ['migration-inventory']['environment-overrides'].enable.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getPostApiV3AccountsAccountIdMigrationInventoryEnvironmentOverridesEnableIndexMutationOptions<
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

export function getApiV3AccountsAccountIdMigrationInventoryEnvironmentsIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  options?: Parameters<
    ReturnType<typeof client.api.v3.accounts>['migration-inventory']['environments']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v3/accounts/{account_id}/migration-inventory/environments/',
    toValue(params),
    keyArgs,
  ] as const
}

export function getApiV3AccountsAccountIdMigrationInventoryEnvironmentsIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  options?: Parameters<
    ReturnType<typeof client.api.v3.accounts>['migration-inventory']['environments']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiV3AccountsAccountIdMigrationInventoryEnvironmentsIndexQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        ['migration-inventory'].environments.get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3AccountsAccountIdMigrationInventoryEnvironmentsIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.v3.accounts>['migration-inventory']['environments']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.v3.accounts>['migration-inventory']['environments']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.api.v3.accounts
                >['migration-inventory']['environments']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.api.v3.accounts
                >['migration-inventory']['environments']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3AccountsAccountIdMigrationInventoryEnvironmentsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.api.v3.accounts>['migration-inventory']['environments']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV3AccountsAccountIdMigrationInventoryEnvironmentsIndexQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3
          .accounts(toValue(params))
          ['migration-inventory'].environments.get({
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

export function getApiV3AccountsAccountIdMigrationInventoryEnvironmentsEnvironmentIdJobGroupsIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['migration-inventory']['environments']>[0]
  >,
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
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getApiV3AccountsAccountIdMigrationInventoryEnvironmentsEnvironmentIdJobGroupsIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['migration-inventory']['environments']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.api.v3.accounts>['migration-inventory']['environments']
    >['job-groups']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiV3AccountsAccountIdMigrationInventoryEnvironmentsEnvironmentIdJobGroupsIndexQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        ['migration-inventory'].environments(toValue(params2))
        ['job-groups'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3AccountsAccountIdMigrationInventoryEnvironmentsEnvironmentIdJobGroupsIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v3.accounts>['migration-inventory']['environments']
        >['job-groups']['get']
      >
    >,
    { error: null }
  >['data'],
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['migration-inventory']['environments']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          TError,
          TData,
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
          ReturnType<
            typeof getApiV3AccountsAccountIdMigrationInventoryEnvironmentsEnvironmentIdJobGroupsIndexQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.api.v3.accounts>['migration-inventory']['environments']
      >['job-groups']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV3AccountsAccountIdMigrationInventoryEnvironmentsEnvironmentIdJobGroupsIndexQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3
          .accounts(toValue(params))
          ['migration-inventory'].environments(toValue(params2))
          ['job-groups'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV3AccountsAccountIdMigrationInventorySummaryIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  options?: Parameters<
    ReturnType<typeof client.api.v3.accounts>['migration-inventory']['summary']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v3/accounts/{account_id}/migration-inventory/summary/',
    toValue(params),
    keyArgs,
  ] as const
}

export function getApiV3AccountsAccountIdMigrationInventorySummaryIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  options?: Parameters<
    ReturnType<typeof client.api.v3.accounts>['migration-inventory']['summary']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiV3AccountsAccountIdMigrationInventorySummaryIndexQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        ['migration-inventory'].summary.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3AccountsAccountIdMigrationInventorySummaryIndex<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['migration-inventory']['summary']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['migration-inventory']['summary']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.v3.accounts>['migration-inventory']['summary']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.v3.accounts>['migration-inventory']['summary']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3AccountsAccountIdMigrationInventorySummaryIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.api.v3.accounts>['migration-inventory']['summary']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV3AccountsAccountIdMigrationInventorySummaryIndexQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3
          .accounts(toValue(params))
          ['migration-inventory'].summary.get({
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

export function getApiV3AccountsAccountIdOauthConfigurationsIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v3.accounts>['oauth-configurations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v3/accounts/{account_id}/oauth-configurations/',
    toValue(params),
    keyArgs,
  ] as const
}

export function getApiV3AccountsAccountIdOauthConfigurationsIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v3.accounts>['oauth-configurations']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getApiV3AccountsAccountIdOauthConfigurationsIndexQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        ['oauth-configurations'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3AccountsAccountIdOauthConfigurationsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['oauth-configurations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['oauth-configurations']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['oauth-configurations']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['oauth-configurations']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3AccountsAccountIdOauthConfigurationsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.api.v3.accounts>['oauth-configurations']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV3AccountsAccountIdOauthConfigurationsIndexQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3
          .accounts(toValue(params))
          ['oauth-configurations'].get({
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

export function getPostApiV3AccountsAccountIdOauthConfigurationsIndexMutationKey() {
  return ['api', '/api/v3/accounts/{account_id}/oauth-configurations/', 'POST'] as const
}

export function getPostApiV3AccountsAccountIdOauthConfigurationsIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['oauth-configurations']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['oauth-configurations']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v3.accounts>['oauth-configurations']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.api.v3.accounts>['oauth-configurations']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3AccountsAccountIdOauthConfigurationsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        ['oauth-configurations'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3AccountsAccountIdOauthConfigurationsIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['oauth-configurations']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['oauth-configurations']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.v3.accounts>['oauth-configurations']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v3.accounts>['oauth-configurations']['post']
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
  const mutationDefaults = getPostApiV3AccountsAccountIdOauthConfigurationsIndexMutationOptions<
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

export function getApiV3AccountsAccountIdOauthConfigurationsIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['oauth-configurations']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['oauth-configurations']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v3/accounts/{account_id}/oauth-configurations/{id}/',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getApiV3AccountsAccountIdOauthConfigurationsIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['oauth-configurations']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['oauth-configurations']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiV3AccountsAccountIdOauthConfigurationsIdIndexQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        ['oauth-configurations'](toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3AccountsAccountIdOauthConfigurationsIdIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['oauth-configurations']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['oauth-configurations']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['oauth-configurations']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v3.accounts>['oauth-configurations']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v3.accounts>['oauth-configurations']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3AccountsAccountIdOauthConfigurationsIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['oauth-configurations']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV3AccountsAccountIdOauthConfigurationsIdIndexQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3
          .accounts(toValue(params))
          ['oauth-configurations'](toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV3AccountsAccountIdOauthConfigurationsIdIndexMutationKey() {
  return ['api', '/api/v3/accounts/{account_id}/oauth-configurations/{id}/', 'POST'] as const
}

export function getPostApiV3AccountsAccountIdOauthConfigurationsIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['oauth-configurations']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['oauth-configurations']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['oauth-configurations']>['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['oauth-configurations']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['oauth-configurations']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3AccountsAccountIdOauthConfigurationsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        ['oauth-configurations'](toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['oauth-configurations']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v3.accounts>['oauth-configurations']
                >['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['oauth-configurations']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['oauth-configurations']>['post']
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
  const mutationDefaults = getPostApiV3AccountsAccountIdOauthConfigurationsIdIndexMutationOptions<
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

export function getDeleteApiV3AccountsAccountIdOauthConfigurationsIdIndexMutationKey() {
  return ['api', '/api/v3/accounts/{account_id}/oauth-configurations/{id}/', 'DELETE'] as const
}

export function getDeleteApiV3AccountsAccountIdOauthConfigurationsIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['oauth-configurations']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['oauth-configurations']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['oauth-configurations']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['oauth-configurations']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['oauth-configurations']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV3AccountsAccountIdOauthConfigurationsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        ['oauth-configurations'](toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['oauth-configurations']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v3.accounts>['oauth-configurations']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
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
  const mutationDefaults = getDeleteApiV3AccountsAccountIdOauthConfigurationsIdIndexMutationOptions<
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

export function getApiV3AccountsAccountIdPrivateEndpointsIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v3.accounts>['private-endpoints']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v3/accounts/{account_id}/private-endpoints/',
    toValue(params),
    keyArgs,
  ] as const
}

export function getApiV3AccountsAccountIdPrivateEndpointsIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v3.accounts>['private-endpoints']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getApiV3AccountsAccountIdPrivateEndpointsIndexQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        ['private-endpoints'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3AccountsAccountIdPrivateEndpointsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['private-endpoints']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['private-endpoints']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['private-endpoints']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['private-endpoints']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3AccountsAccountIdPrivateEndpointsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.accounts>['private-endpoints']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV3AccountsAccountIdPrivateEndpointsIndexQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3
          .accounts(toValue(params))
          ['private-endpoints'].get({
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

export function getPostApiV3AccountsAccountIdPrivateEndpointsIndexMutationKey() {
  return ['api', '/api/v3/accounts/{account_id}/private-endpoints/', 'POST'] as const
}

export function getPostApiV3AccountsAccountIdPrivateEndpointsIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['private-endpoints']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['private-endpoints']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v3.accounts>['private-endpoints']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.api.v3.accounts>['private-endpoints']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3AccountsAccountIdPrivateEndpointsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        ['private-endpoints'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3AccountsAccountIdPrivateEndpointsIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['private-endpoints']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['private-endpoints']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.api.v3.accounts>['private-endpoints']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v3.accounts>['private-endpoints']['post']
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
  const mutationDefaults = getPostApiV3AccountsAccountIdPrivateEndpointsIndexMutationOptions<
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

export function getApiV3AccountsAccountIdPrivateEndpointsPlEndpointKsuidIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['private-endpoints']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['private-endpoints']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v3/accounts/{account_id}/private-endpoints/{pl_endpoint_ksuid}/',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getApiV3AccountsAccountIdPrivateEndpointsPlEndpointKsuidIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['private-endpoints']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['private-endpoints']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiV3AccountsAccountIdPrivateEndpointsPlEndpointKsuidIndexQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        ['private-endpoints'](toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3AccountsAccountIdPrivateEndpointsPlEndpointKsuidIndex<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['private-endpoints']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['private-endpoints']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['private-endpoints']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v3.accounts>['private-endpoints']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v3.accounts>['private-endpoints']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3AccountsAccountIdPrivateEndpointsPlEndpointKsuidIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['private-endpoints']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV3AccountsAccountIdPrivateEndpointsPlEndpointKsuidIndexQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3
          .accounts(toValue(params))
          ['private-endpoints'](toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteApiV3AccountsAccountIdPrivateEndpointsPlEndpointKsuidIndexMutationKey() {
  return [
    'api',
    '/api/v3/accounts/{account_id}/private-endpoints/{pl_endpoint_ksuid}/',
    'DELETE',
  ] as const
}

export function getDeleteApiV3AccountsAccountIdPrivateEndpointsPlEndpointKsuidIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['private-endpoints']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['private-endpoints']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['private-endpoints']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['private-endpoints']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['private-endpoints']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV3AccountsAccountIdPrivateEndpointsPlEndpointKsuidIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        ['private-endpoints'](toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['private-endpoints']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v3.accounts>['private-endpoints']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['private-endpoints']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['private-endpoints']>['delete']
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
    getDeleteApiV3AccountsAccountIdPrivateEndpointsPlEndpointKsuidIndexMutationOptions<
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

export function getPatchApiV3AccountsAccountIdPrivateEndpointsPlEndpointKsuidIndexMutationKey() {
  return [
    'api',
    '/api/v3/accounts/{account_id}/private-endpoints/{pl_endpoint_ksuid}/',
    'PATCH',
  ] as const
}

export function getPatchApiV3AccountsAccountIdPrivateEndpointsPlEndpointKsuidIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['private-endpoints']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['private-endpoints']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['private-endpoints']>['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['private-endpoints']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['private-endpoints']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiV3AccountsAccountIdPrivateEndpointsPlEndpointKsuidIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        ['private-endpoints'](toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['private-endpoints']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v3.accounts>['private-endpoints']>['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['private-endpoints']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['private-endpoints']>['patch']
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
    getPatchApiV3AccountsAccountIdPrivateEndpointsPlEndpointKsuidIndexMutationOptions<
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

export function getApiV3AccountsAccountIdProjectsIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v3.accounts>['projects']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/accounts/{account_id}/projects/', toValue(params), keyArgs] as const
}

export function getApiV3AccountsAccountIdProjectsIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v3.accounts>['projects']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV3AccountsAccountIdProjectsIndexQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        .projects.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3AccountsAccountIdProjectsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3AccountsAccountIdProjectsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.accounts>['projects']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV3AccountsAccountIdProjectsIndexQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3
          .accounts(toValue(params))
          .projects.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV3AccountsAccountIdProjectsIndexMutationKey() {
  return ['api', '/api/v3/accounts/{account_id}/projects/', 'POST'] as const
}

export function getPostApiV3AccountsAccountIdProjectsIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v3.accounts>['projects']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.accounts>['projects']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3AccountsAccountIdProjectsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        .projects.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3AccountsAccountIdProjectsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v3.accounts>['projects']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.accounts>['projects']['post']>[1]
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
  const mutationDefaults = getPostApiV3AccountsAccountIdProjectsIndexMutationOptions<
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

export function getApiV3AccountsAccountIdProjectsIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v3/accounts/{account_id}/projects/{id}/',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getApiV3AccountsAccountIdProjectsIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getApiV3AccountsAccountIdProjectsIdIndexQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        .projects(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3AccountsAccountIdProjectsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3AccountsAccountIdProjectsIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV3AccountsAccountIdProjectsIdIndexQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3
          .accounts(toValue(params))
          .projects(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV3AccountsAccountIdProjectsIdIndexMutationKey() {
  return ['api', '/api/v3/accounts/{account_id}/projects/{id}/', 'POST'] as const
}

export function getPostApiV3AccountsAccountIdProjectsIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3AccountsAccountIdProjectsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        .projects(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3AccountsAccountIdProjectsIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['post']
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
  const mutationDefaults = getPostApiV3AccountsAccountIdProjectsIdIndexMutationOptions<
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

export function getDeleteApiV3AccountsAccountIdProjectsIdIndexMutationKey() {
  return ['api', '/api/v3/accounts/{account_id}/projects/{id}/', 'DELETE'] as const
}

export function getDeleteApiV3AccountsAccountIdProjectsIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV3AccountsAccountIdProjectsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        .projects(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV3AccountsAccountIdProjectsIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['delete']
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
  const mutationDefaults = getDeleteApiV3AccountsAccountIdProjectsIdIndexMutationOptions<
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

export function getPostApiV3AccountsAccountIdProjectsProjectIdAdaptersIndexMutationKey() {
  return ['api', '/api/v3/accounts/{account_id}/projects/{project_id}/adapters/', 'POST'] as const
}

export function getPostApiV3AccountsAccountIdProjectsProjectIdAdaptersIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['adapters']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['adapters']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['adapters']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['adapters']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3AccountsAccountIdProjectsProjectIdAdaptersIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        .projects(toValue(params2))
        .adapters.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v3.accounts>['projects']
                >['adapters']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['adapters']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['adapters']['post']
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
    getPostApiV3AccountsAccountIdProjectsProjectIdAdaptersIndexMutationOptions<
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

export function getApiV3AccountsAccountIdProjectsProjectIdAdaptersIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['adapters']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['adapters']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v3/accounts/{account_id}/projects/{project_id}/adapters/{id}/',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getApiV3AccountsAccountIdProjectsProjectIdAdaptersIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['adapters']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['adapters']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiV3AccountsAccountIdProjectsProjectIdAdaptersIdIndexQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        .projects(toValue(params2))
        .adapters(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3AccountsAccountIdProjectsProjectIdAdaptersIdIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['adapters']
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['adapters']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          TError,
          TData,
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
          ReturnType<typeof getApiV3AccountsAccountIdProjectsProjectIdAdaptersIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['adapters']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV3AccountsAccountIdProjectsProjectIdAdaptersIdIndexQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3
          .accounts(toValue(params))
          .projects(toValue(params2))
          .adapters(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV3AccountsAccountIdProjectsProjectIdAdaptersIdIndexMutationKey() {
  return [
    'api',
    '/api/v3/accounts/{account_id}/projects/{project_id}/adapters/{id}/',
    'POST',
  ] as const
}

export function getPostApiV3AccountsAccountIdProjectsProjectIdAdaptersIdIndexMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['adapters']>[0]
  >,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3AccountsAccountIdProjectsProjectIdAdaptersIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        .projects(toValue(params2))
        .adapters(toValue(params3))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['adapters']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getPostApiV3AccountsAccountIdProjectsProjectIdAdaptersIdIndexMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV3AccountsAccountIdProjectsProjectIdAdaptersIdIndexMutationKey() {
  return [
    'api',
    '/api/v3/accounts/{account_id}/projects/{project_id}/adapters/{id}/',
    'DELETE',
  ] as const
}

export function getDeleteApiV3AccountsAccountIdProjectsProjectIdAdaptersIdIndexMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['adapters']>[0]
  >,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV3AccountsAccountIdProjectsProjectIdAdaptersIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        .projects(toValue(params2))
        .adapters(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['adapters']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getDeleteApiV3AccountsAccountIdProjectsProjectIdAdaptersIdIndexMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV3AccountsAccountIdProjectsProjectIdConnectionsIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['connections']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v3/accounts/{account_id}/projects/{project_id}/connections/',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getApiV3AccountsAccountIdProjectsProjectIdConnectionsIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['connections']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiV3AccountsAccountIdProjectsProjectIdConnectionsIndexQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        .projects(toValue(params2))
        .connections.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3AccountsAccountIdProjectsProjectIdConnectionsIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['connections']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['connections']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v3.accounts>['projects']
                >['connections']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v3.accounts>['projects']
                >['connections']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3AccountsAccountIdProjectsProjectIdConnectionsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['connections']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV3AccountsAccountIdProjectsProjectIdConnectionsIndexQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3
          .accounts(toValue(params))
          .projects(toValue(params2))
          .connections.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV3AccountsAccountIdProjectsProjectIdConnectionsIndexMutationKey() {
  return [
    'api',
    '/api/v3/accounts/{account_id}/projects/{project_id}/connections/',
    'POST',
  ] as const
}

export function getPostApiV3AccountsAccountIdProjectsProjectIdConnectionsIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['connections']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['connections']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['connections']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['connections']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3AccountsAccountIdProjectsProjectIdConnectionsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        .projects(toValue(params2))
        .connections.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v3.accounts>['projects']
                >['connections']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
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
    getPostApiV3AccountsAccountIdProjectsProjectIdConnectionsIndexMutationOptions<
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

export function getApiV3AccountsAccountIdProjectsProjectIdConnectionsIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['connections']>[0]
  >,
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
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getApiV3AccountsAccountIdProjectsProjectIdConnectionsIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['connections']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['connections']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiV3AccountsAccountIdProjectsProjectIdConnectionsIdIndexQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        .projects(toValue(params2))
        .connections(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3AccountsAccountIdProjectsProjectIdConnectionsIdIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['connections']
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['connections']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          TError,
          TData,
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
          ReturnType<typeof getApiV3AccountsAccountIdProjectsProjectIdConnectionsIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['connections']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV3AccountsAccountIdProjectsProjectIdConnectionsIdIndexQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3
          .accounts(toValue(params))
          .projects(toValue(params2))
          .connections(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV3AccountsAccountIdProjectsProjectIdConnectionsIdIndexMutationKey() {
  return [
    'api',
    '/api/v3/accounts/{account_id}/projects/{project_id}/connections/{id}/',
    'POST',
  ] as const
}

export function getPostApiV3AccountsAccountIdProjectsProjectIdConnectionsIdIndexMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['connections']>[0]
  >,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3AccountsAccountIdProjectsProjectIdConnectionsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        .projects(toValue(params2))
        .connections(toValue(params3))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['connections']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getPostApiV3AccountsAccountIdProjectsProjectIdConnectionsIdIndexMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV3AccountsAccountIdProjectsProjectIdConnectionsIdIndexMutationKey() {
  return [
    'api',
    '/api/v3/accounts/{account_id}/projects/{project_id}/connections/{id}/',
    'DELETE',
  ] as const
}

export function getDeleteApiV3AccountsAccountIdProjectsProjectIdConnectionsIdIndexMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['connections']>[0]
  >,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV3AccountsAccountIdProjectsProjectIdConnectionsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        .projects(toValue(params2))
        .connections(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['connections']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getDeleteApiV3AccountsAccountIdProjectsProjectIdConnectionsIdIndexMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV3AccountsAccountIdProjectsProjectIdCredentialsIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['credentials']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v3/accounts/{account_id}/projects/{project_id}/credentials/',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getApiV3AccountsAccountIdProjectsProjectIdCredentialsIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['credentials']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiV3AccountsAccountIdProjectsProjectIdCredentialsIndexQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        .projects(toValue(params2))
        .credentials.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3AccountsAccountIdProjectsProjectIdCredentialsIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['credentials']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['credentials']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v3.accounts>['projects']
                >['credentials']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v3.accounts>['projects']
                >['credentials']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3AccountsAccountIdProjectsProjectIdCredentialsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['credentials']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV3AccountsAccountIdProjectsProjectIdCredentialsIndexQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3
          .accounts(toValue(params))
          .projects(toValue(params2))
          .credentials.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV3AccountsAccountIdProjectsProjectIdCredentialsIndexMutationKey() {
  return [
    'api',
    '/api/v3/accounts/{account_id}/projects/{project_id}/credentials/',
    'POST',
  ] as const
}

export function getPostApiV3AccountsAccountIdProjectsProjectIdCredentialsIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['credentials']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['credentials']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['credentials']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['credentials']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3AccountsAccountIdProjectsProjectIdCredentialsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        .projects(toValue(params2))
        .credentials.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v3.accounts>['projects']
                >['credentials']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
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
    getPostApiV3AccountsAccountIdProjectsProjectIdCredentialsIndexMutationOptions<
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

export function getApiV3AccountsAccountIdProjectsProjectIdCredentialsIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['credentials']>[0]
  >,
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
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getApiV3AccountsAccountIdProjectsProjectIdCredentialsIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['credentials']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['credentials']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiV3AccountsAccountIdProjectsProjectIdCredentialsIdIndexQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        .projects(toValue(params2))
        .credentials(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3AccountsAccountIdProjectsProjectIdCredentialsIdIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['credentials']
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['credentials']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          TError,
          TData,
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
          ReturnType<typeof getApiV3AccountsAccountIdProjectsProjectIdCredentialsIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['credentials']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV3AccountsAccountIdProjectsProjectIdCredentialsIdIndexQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3
          .accounts(toValue(params))
          .projects(toValue(params2))
          .credentials(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV3AccountsAccountIdProjectsProjectIdCredentialsIdIndexMutationKey() {
  return [
    'api',
    '/api/v3/accounts/{account_id}/projects/{project_id}/credentials/{id}/',
    'POST',
  ] as const
}

export function getPostApiV3AccountsAccountIdProjectsProjectIdCredentialsIdIndexMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['credentials']>[0]
  >,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3AccountsAccountIdProjectsProjectIdCredentialsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        .projects(toValue(params2))
        .credentials(toValue(params3))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['credentials']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getPostApiV3AccountsAccountIdProjectsProjectIdCredentialsIdIndexMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV3AccountsAccountIdProjectsProjectIdCredentialsIdIndexMutationKey() {
  return [
    'api',
    '/api/v3/accounts/{account_id}/projects/{project_id}/credentials/{id}/',
    'DELETE',
  ] as const
}

export function getDeleteApiV3AccountsAccountIdProjectsProjectIdCredentialsIdIndexMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['credentials']>[0]
  >,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV3AccountsAccountIdProjectsProjectIdCredentialsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        .projects(toValue(params2))
        .credentials(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['credentials']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getDeleteApiV3AccountsAccountIdProjectsProjectIdCredentialsIdIndexMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchApiV3AccountsAccountIdProjectsProjectIdCredentialsIdIndexMutationKey() {
  return [
    'api',
    '/api/v3/accounts/{account_id}/projects/{project_id}/credentials/{id}/',
    'PATCH',
  ] as const
}

export function getPatchApiV3AccountsAccountIdProjectsProjectIdCredentialsIdIndexMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['credentials']>[0]
  >,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiV3AccountsAccountIdProjectsProjectIdCredentialsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        .projects(toValue(params2))
        .credentials(toValue(params3))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['credentials']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getPatchApiV3AccountsAccountIdProjectsProjectIdCredentialsIdIndexMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesIndexMutationKey() {
  return [
    'api',
    '/api/v3/accounts/{account_id}/projects/{project_id}/environment-variables/',
    'POST',
  ] as const
}

export function getPostApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesIndexMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        .projects(toValue(params2))
        ['environment-variables'].post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getPostApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesIndexMutationOptions<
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

export function getPostApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesIdIndexMutationKey() {
  return [
    'api',
    '/api/v3/accounts/{account_id}/projects/{project_id}/environment-variables/{id}/',
    'POST',
  ] as const
}

export function getPostApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesIdIndexMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['environment-variables']
    >[0]
  >,
) {
  return mutationOptions<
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
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['environment-variables']
        >['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['environment-variables']
        >['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        .projects(toValue(params2))
        ['environment-variables'](toValue(params3))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['environment-variables']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getPostApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesIdIndexMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesIdIndexMutationKey() {
  return [
    'api',
    '/api/v3/accounts/{account_id}/projects/{project_id}/environment-variables/{id}/',
    'DELETE',
  ] as const
}

export function getDeleteApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesIdIndexMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['environment-variables']
    >[0]
  >,
) {
  return mutationOptions<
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
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['environment-variables']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['environment-variables']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        .projects(toValue(params2))
        ['environment-variables'](toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['environment-variables']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getDeleteApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesIdIndexMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesBulkIndexMutationKey() {
  return [
    'api',
    '/api/v3/accounts/{account_id}/projects/{project_id}/environment-variables/bulk/',
    'PUT',
  ] as const
}

export function getPutApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesBulkIndexMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesBulkIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        .projects(toValue(params2))
        ['environment-variables'].bulk.put(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getPutApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesBulkIndexMutationOptions<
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

export function getPostApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesBulkIndexMutationKey() {
  return [
    'api',
    '/api/v3/accounts/{account_id}/projects/{project_id}/environment-variables/bulk/',
    'POST',
  ] as const
}

export function getPostApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesBulkIndexMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesBulkIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        .projects(toValue(params2))
        ['environment-variables'].bulk.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getPostApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesBulkIndexMutationOptions<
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

export function getDeleteApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesBulkIndexMutationKey() {
  return [
    'api',
    '/api/v3/accounts/{account_id}/projects/{project_id}/environment-variables/bulk/',
    'DELETE',
  ] as const
}

export function getDeleteApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesBulkIndexMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesBulkIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        .projects(toValue(params2))
        ['environment-variables'].bulk.delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getDeleteApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesBulkIndexMutationOptions<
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

export function getApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesEnvironmentIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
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
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesEnvironmentIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.api.v3.accounts>['projects']
    >['environment-variables']['environment']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesEnvironmentIndexQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        .projects(toValue(params2))
        ['environment-variables'].environment.get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesEnvironmentIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v3.accounts>['projects']
        >['environment-variables']['environment']['get']
      >
    >,
    { error: null }
  >['data'],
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          TError,
          TData,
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
          ReturnType<
            typeof getApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesEnvironmentIndexQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.api.v3.accounts>['projects']
      >['environment-variables']['environment']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesEnvironmentIndexQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3
          .accounts(toValue(params))
          .projects(toValue(params2))
          ['environment-variables'].environment.get({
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

export function getApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesJobIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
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
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesJobIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
  options: Parameters<
    ReturnType<
      ReturnType<typeof client.api.v3.accounts>['projects']
    >['environment-variables']['job']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesJobIndexQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        .projects(toValue(params2))
        ['environment-variables'].job.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesJobIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v3.accounts>['projects']
        >['environment-variables']['job']['get']
      >
    >,
    { error: null }
  >['data'],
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          TError,
          TData,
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
          ReturnType<
            typeof getApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesJobIndexQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<typeof client.api.v3.accounts>['projects']
      >['environment-variables']['job']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesJobIndexQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3
          .accounts(toValue(params))
          .projects(toValue(params2))
          ['environment-variables'].job.get({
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

export function getApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesUserIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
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
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesUserIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
  options: Parameters<
    ReturnType<
      ReturnType<typeof client.api.v3.accounts>['projects']
    >['environment-variables']['user']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesUserIndexQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        .projects(toValue(params2))
        ['environment-variables'].user.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesUserIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v3.accounts>['projects']
        >['environment-variables']['user']['get']
      >
    >,
    { error: null }
  >['data'],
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          TError,
          TData,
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
          ReturnType<
            typeof getApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesUserIndexQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<typeof client.api.v3.accounts>['projects']
      >['environment-variables']['user']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV3AccountsAccountIdProjectsProjectIdEnvironmentVariablesUserIndexQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3
          .accounts(toValue(params))
          .projects(toValue(params2))
          ['environment-variables'].user.get({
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

export function getApiV3AccountsAccountIdProjectsProjectIdEnvironmentsIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['environments']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v3/accounts/{account_id}/projects/{project_id}/environments/',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getApiV3AccountsAccountIdProjectsProjectIdEnvironmentsIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['environments']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiV3AccountsAccountIdProjectsProjectIdEnvironmentsIndexQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        .projects(toValue(params2))
        .environments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3AccountsAccountIdProjectsProjectIdEnvironmentsIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['environments']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['environments']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v3.accounts>['projects']
                >['environments']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v3.accounts>['projects']
                >['environments']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3AccountsAccountIdProjectsProjectIdEnvironmentsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['environments']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV3AccountsAccountIdProjectsProjectIdEnvironmentsIndexQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3
          .accounts(toValue(params))
          .projects(toValue(params2))
          .environments.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV3AccountsAccountIdProjectsProjectIdEnvironmentsIndexMutationKey() {
  return [
    'api',
    '/api/v3/accounts/{account_id}/projects/{project_id}/environments/',
    'POST',
  ] as const
}

export function getPostApiV3AccountsAccountIdProjectsProjectIdEnvironmentsIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['environments']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['environments']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['environments']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['environments']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3AccountsAccountIdProjectsProjectIdEnvironmentsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        .projects(toValue(params2))
        .environments.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
          {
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
    getPostApiV3AccountsAccountIdProjectsProjectIdEnvironmentsIndexMutationOptions<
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

export function getApiV3AccountsAccountIdProjectsProjectIdEnvironmentsIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['environments']>[0]
  >,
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
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getApiV3AccountsAccountIdProjectsProjectIdEnvironmentsIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['environments']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['environments']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiV3AccountsAccountIdProjectsProjectIdEnvironmentsIdIndexQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        .projects(toValue(params2))
        .environments(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3AccountsAccountIdProjectsProjectIdEnvironmentsIdIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['environments']
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['environments']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          TError,
          TData,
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
          ReturnType<typeof getApiV3AccountsAccountIdProjectsProjectIdEnvironmentsIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['environments']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV3AccountsAccountIdProjectsProjectIdEnvironmentsIdIndexQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3
          .accounts(toValue(params))
          .projects(toValue(params2))
          .environments(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV3AccountsAccountIdProjectsProjectIdEnvironmentsIdIndexMutationKey() {
  return [
    'api',
    '/api/v3/accounts/{account_id}/projects/{project_id}/environments/{id}/',
    'POST',
  ] as const
}

export function getPostApiV3AccountsAccountIdProjectsProjectIdEnvironmentsIdIndexMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['environments']>[0]
  >,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3AccountsAccountIdProjectsProjectIdEnvironmentsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        .projects(toValue(params2))
        .environments(toValue(params3))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['environments']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getPostApiV3AccountsAccountIdProjectsProjectIdEnvironmentsIdIndexMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV3AccountsAccountIdProjectsProjectIdEnvironmentsIdIndexMutationKey() {
  return [
    'api',
    '/api/v3/accounts/{account_id}/projects/{project_id}/environments/{id}/',
    'DELETE',
  ] as const
}

export function getDeleteApiV3AccountsAccountIdProjectsProjectIdEnvironmentsIdIndexMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['environments']>[0]
  >,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV3AccountsAccountIdProjectsProjectIdEnvironmentsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        .projects(toValue(params2))
        .environments(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['environments']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getDeleteApiV3AccountsAccountIdProjectsProjectIdEnvironmentsIdIndexMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV3AccountsAccountIdProjectsProjectIdExtendedAttributesIndexMutationKey() {
  return [
    'api',
    '/api/v3/accounts/{account_id}/projects/{project_id}/extended-attributes/',
    'POST',
  ] as const
}

export function getPostApiV3AccountsAccountIdProjectsProjectIdExtendedAttributesIndexMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3AccountsAccountIdProjectsProjectIdExtendedAttributesIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        .projects(toValue(params2))
        ['extended-attributes'].post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getPostApiV3AccountsAccountIdProjectsProjectIdExtendedAttributesIndexMutationOptions<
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

export function getApiV3AccountsAccountIdProjectsProjectIdExtendedAttributesIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['extended-attributes']
    >[0]
  >,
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
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getApiV3AccountsAccountIdProjectsProjectIdExtendedAttributesIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['extended-attributes']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['extended-attributes']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiV3AccountsAccountIdProjectsProjectIdExtendedAttributesIdIndexQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        .projects(toValue(params2))
        ['extended-attributes'](toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3AccountsAccountIdProjectsProjectIdExtendedAttributesIdIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['extended-attributes']
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['extended-attributes']
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          TError,
          TData,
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
          ReturnType<
            typeof getApiV3AccountsAccountIdProjectsProjectIdExtendedAttributesIdIndexQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['extended-attributes']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV3AccountsAccountIdProjectsProjectIdExtendedAttributesIdIndexQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3
          .accounts(toValue(params))
          .projects(toValue(params2))
          ['extended-attributes'](toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteApiV3AccountsAccountIdProjectsProjectIdExtendedAttributesIdIndexMutationKey() {
  return [
    'api',
    '/api/v3/accounts/{account_id}/projects/{project_id}/extended-attributes/{id}/',
    'DELETE',
  ] as const
}

export function getDeleteApiV3AccountsAccountIdProjectsProjectIdExtendedAttributesIdIndexMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['extended-attributes']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['extended-attributes']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteApiV3AccountsAccountIdProjectsProjectIdExtendedAttributesIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        .projects(toValue(params2))
        ['extended-attributes'](toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['extended-attributes']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
          {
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
    getDeleteApiV3AccountsAccountIdProjectsProjectIdExtendedAttributesIdIndexMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchApiV3AccountsAccountIdProjectsProjectIdExtendedAttributesIdIndexMutationKey() {
  return [
    'api',
    '/api/v3/accounts/{account_id}/projects/{project_id}/extended-attributes/{id}/',
    'PATCH',
  ] as const
}

export function getPatchApiV3AccountsAccountIdProjectsProjectIdExtendedAttributesIdIndexMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['extended-attributes']
    >[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['extended-attributes']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getPatchApiV3AccountsAccountIdProjectsProjectIdExtendedAttributesIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        .projects(toValue(params2))
        ['extended-attributes'](toValue(params3))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['extended-attributes']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
          {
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
    getPatchApiV3AccountsAccountIdProjectsProjectIdExtendedAttributesIdIndexMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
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
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.api.v3.accounts>['projects']
    >['integrations']['lineage']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIndexQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        .projects(toValue(params2))
        .integrations.lineage.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v3.accounts>['projects']
        >['integrations']['lineage']['get']
      >
    >,
    { error: null }
  >['data'],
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          TError,
          TData,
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
          ReturnType<
            typeof getApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIndexQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.api.v3.accounts>['projects']
      >['integrations']['lineage']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIndexQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3
          .accounts(toValue(params))
          .projects(toValue(params2))
          .integrations.lineage.get({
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

export function getPostApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIndexMutationKey() {
  return [
    'api',
    '/api/v3/accounts/{account_id}/projects/{project_id}/integrations/lineage/',
    'POST',
  ] as const
}

export function getPostApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIndexMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        .projects(toValue(params2))
        .integrations.lineage.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getPostApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIndexMutationOptions<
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

export function getApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['integrations']['lineage']
    >[0]
  >,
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
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['integrations']['lineage']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['integrations']['lineage']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIdIndexQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        .projects(toValue(params2))
        .integrations.lineage(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIdIndex<
  TData = Extract<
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['integrations']['lineage']
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          TError,
          TData,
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
          ReturnType<
            typeof getApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIdIndexQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['integrations']['lineage']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIdIndexQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3
          .accounts(toValue(params))
          .projects(toValue(params2))
          .integrations.lineage(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIdIndexMutationKey() {
  return [
    'api',
    '/api/v3/accounts/{account_id}/projects/{project_id}/integrations/lineage/{id}/',
    'DELETE',
  ] as const
}

export function getDeleteApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIdIndexMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['integrations']['lineage']
    >[0]
  >,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        .projects(toValue(params2))
        .integrations.lineage(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['integrations']['lineage']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getDeleteApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIdIndexMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIdIndexMutationKey() {
  return [
    'api',
    '/api/v3/accounts/{account_id}/projects/{project_id}/integrations/lineage/{id}/',
    'PATCH',
  ] as const
}

export function getPatchApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIdIndexMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['integrations']['lineage']
    >[0]
  >,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getPatchApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        .projects(toValue(params2))
        .integrations.lineage(toValue(params3))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['integrations']['lineage']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getPatchApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIdIndexMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIdCollectionsIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['integrations']['lineage']
    >[0]
  >,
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
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIdCollectionsIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['integrations']['lineage']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['integrations']['lineage']
    >['collections']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIdCollectionsIndexQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        .projects(toValue(params2))
        .integrations.lineage(toValue(params3))
        .collections.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIdCollectionsIndex<
  TData = Extract<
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['integrations']['lineage']
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          TError,
          TData,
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
          ReturnType<
            typeof getApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIdCollectionsIndexQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['integrations']['lineage']
      >['collections']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIdCollectionsIndexQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3
          .accounts(toValue(params))
          .projects(toValue(params2))
          .integrations.lineage(toValue(params3))
          .collections.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIdCollectionsCollectionIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['integrations']['lineage']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['integrations']['lineage']
      >['collections']
    >[0]
  >,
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
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
    keyArgs,
  ] as const
}

export function getApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIdCollectionsCollectionIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['integrations']['lineage']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['integrations']['lineage']
      >['collections']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['integrations']['lineage']
      >['collections']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIdCollectionsCollectionIdIndexQueryKey(
        params,
        params2,
        params3,
        params4,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        .projects(toValue(params2))
        .integrations.lineage(toValue(params3))
        .collections(toValue(params4))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIdCollectionsCollectionIdIndex<
  TData = Extract<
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['integrations']['lineage']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['integrations']['lineage']
      >['collections']
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          TError,
          TData,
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
          ReturnType<
            typeof getApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIdCollectionsCollectionIdIndexQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIdCollectionsCollectionIdIndexQueryKey(
          params,
          params2,
          params3,
          params4,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3
          .accounts(toValue(params))
          .projects(toValue(params2))
          .integrations.lineage(toValue(params3))
          .collections(toValue(params4))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIdSelectionsMutationKey() {
  return [
    'api',
    '/api/v3/accounts/{account_id}/projects/{project_id}/integrations/lineage/{id}/selections',
    'POST',
  ] as const
}

export function getPostApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIdSelectionsMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['integrations']['lineage']
    >[0]
  >,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIdSelectionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        .projects(toValue(params2))
        .integrations.lineage(toValue(params3))
        .selections.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['integrations']['lineage']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getPostApiV3AccountsAccountIdProjectsProjectIdIntegrationsLineageIdSelectionsMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV3AccountsAccountIdProjectsProjectIdManagedRepositoriesIndexMutationKey() {
  return [
    'api',
    '/api/v3/accounts/{account_id}/projects/{project_id}/managed-repositories/',
    'POST',
  ] as const
}

export function getPostApiV3AccountsAccountIdProjectsProjectIdManagedRepositoriesIndexMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV3AccountsAccountIdProjectsProjectIdManagedRepositoriesIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        .projects(toValue(params2))
        ['managed-repositories'].post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getPostApiV3AccountsAccountIdProjectsProjectIdManagedRepositoriesIndexMutationOptions<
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

export function getApiV3AccountsAccountIdProjectsProjectIdManagedRepositoriesRepositoryIdDownloadIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['managed-repositories']
    >[0]
  >,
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
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getApiV3AccountsAccountIdProjectsProjectIdManagedRepositoriesRepositoryIdDownloadIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['managed-repositories']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['managed-repositories']
    >['download']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiV3AccountsAccountIdProjectsProjectIdManagedRepositoriesRepositoryIdDownloadIndexQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        .projects(toValue(params2))
        ['managed-repositories'](toValue(params3))
        .download.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3AccountsAccountIdProjectsProjectIdManagedRepositoriesRepositoryIdDownloadIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['managed-repositories']
        >['download']['get']
      >
    >,
    { error: null }
  >['data'],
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['managed-repositories']
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          TError,
          TData,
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
          ReturnType<
            typeof getApiV3AccountsAccountIdProjectsProjectIdManagedRepositoriesRepositoryIdDownloadIndexQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['managed-repositories']
      >['download']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV3AccountsAccountIdProjectsProjectIdManagedRepositoriesRepositoryIdDownloadIndexQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3
          .accounts(toValue(params))
          .projects(toValue(params2))
          ['managed-repositories'](toValue(params3))
          .download.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV3AccountsAccountIdProjectsProjectIdProfilesIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['profiles']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v3/accounts/{account_id}/projects/{project_id}/profiles/',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getApiV3AccountsAccountIdProjectsProjectIdProfilesIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['profiles']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiV3AccountsAccountIdProjectsProjectIdProfilesIndexQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        .projects(toValue(params2))
        .profiles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3AccountsAccountIdProjectsProjectIdProfilesIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['profiles']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['profiles']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['profiles']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['profiles']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3AccountsAccountIdProjectsProjectIdProfilesIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['profiles']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV3AccountsAccountIdProjectsProjectIdProfilesIndexQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3
          .accounts(toValue(params))
          .projects(toValue(params2))
          .profiles.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV3AccountsAccountIdProjectsProjectIdProfilesIndexMutationKey() {
  return ['api', '/api/v3/accounts/{account_id}/projects/{project_id}/profiles/', 'POST'] as const
}

export function getPostApiV3AccountsAccountIdProjectsProjectIdProfilesIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['profiles']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['profiles']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['profiles']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['profiles']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3AccountsAccountIdProjectsProjectIdProfilesIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        .projects(toValue(params2))
        .profiles.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v3.accounts>['projects']
                >['profiles']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['profiles']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['profiles']['post']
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
    getPostApiV3AccountsAccountIdProjectsProjectIdProfilesIndexMutationOptions<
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

export function getApiV3AccountsAccountIdProjectsProjectIdProfilesIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['profiles']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['profiles']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v3/accounts/{account_id}/projects/{project_id}/profiles/{id}/',
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getApiV3AccountsAccountIdProjectsProjectIdProfilesIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['profiles']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['profiles']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiV3AccountsAccountIdProjectsProjectIdProfilesIdIndexQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        .projects(toValue(params2))
        .profiles(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3AccountsAccountIdProjectsProjectIdProfilesIdIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['profiles']
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['profiles']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          TError,
          TData,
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
          ReturnType<typeof getApiV3AccountsAccountIdProjectsProjectIdProfilesIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['profiles']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV3AccountsAccountIdProjectsProjectIdProfilesIdIndexQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3
          .accounts(toValue(params))
          .projects(toValue(params2))
          .profiles(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteApiV3AccountsAccountIdProjectsProjectIdProfilesIdIndexMutationKey() {
  return [
    'api',
    '/api/v3/accounts/{account_id}/projects/{project_id}/profiles/{id}/',
    'DELETE',
  ] as const
}

export function getDeleteApiV3AccountsAccountIdProjectsProjectIdProfilesIdIndexMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['profiles']>[0]
  >,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV3AccountsAccountIdProjectsProjectIdProfilesIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        .projects(toValue(params2))
        .profiles(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['profiles']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getDeleteApiV3AccountsAccountIdProjectsProjectIdProfilesIdIndexMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchApiV3AccountsAccountIdProjectsProjectIdProfilesIdIndexMutationKey() {
  return [
    'api',
    '/api/v3/accounts/{account_id}/projects/{project_id}/profiles/{id}/',
    'PATCH',
  ] as const
}

export function getPatchApiV3AccountsAccountIdProjectsProjectIdProfilesIdIndexMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['profiles']>[0]
  >,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiV3AccountsAccountIdProjectsProjectIdProfilesIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        .projects(toValue(params2))
        .profiles(toValue(params3))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['profiles']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getPatchApiV3AccountsAccountIdProjectsProjectIdProfilesIdIndexMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV3AccountsAccountIdProjectsProjectIdRepositoriesIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['repositories']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v3/accounts/{account_id}/projects/{project_id}/repositories/',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getApiV3AccountsAccountIdProjectsProjectIdRepositoriesIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['repositories']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiV3AccountsAccountIdProjectsProjectIdRepositoriesIndexQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        .projects(toValue(params2))
        .repositories.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3AccountsAccountIdProjectsProjectIdRepositoriesIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['repositories']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['repositories']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v3.accounts>['projects']
                >['repositories']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v3.accounts>['projects']
                >['repositories']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3AccountsAccountIdProjectsProjectIdRepositoriesIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['repositories']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV3AccountsAccountIdProjectsProjectIdRepositoriesIndexQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3
          .accounts(toValue(params))
          .projects(toValue(params2))
          .repositories.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV3AccountsAccountIdProjectsProjectIdRepositoriesIndexMutationKey() {
  return [
    'api',
    '/api/v3/accounts/{account_id}/projects/{project_id}/repositories/',
    'POST',
  ] as const
}

export function getPostApiV3AccountsAccountIdProjectsProjectIdRepositoriesIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['repositories']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['repositories']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['repositories']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['repositories']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3AccountsAccountIdProjectsProjectIdRepositoriesIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        .projects(toValue(params2))
        .repositories.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
          {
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
    getPostApiV3AccountsAccountIdProjectsProjectIdRepositoriesIndexMutationOptions<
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

export function getApiV3AccountsAccountIdProjectsProjectIdRepositoriesIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['repositories']>[0]
  >,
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
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getApiV3AccountsAccountIdProjectsProjectIdRepositoriesIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['repositories']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['repositories']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiV3AccountsAccountIdProjectsProjectIdRepositoriesIdIndexQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        .projects(toValue(params2))
        .repositories(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3AccountsAccountIdProjectsProjectIdRepositoriesIdIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['repositories']
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['repositories']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          TError,
          TData,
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
          ReturnType<typeof getApiV3AccountsAccountIdProjectsProjectIdRepositoriesIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['repositories']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV3AccountsAccountIdProjectsProjectIdRepositoriesIdIndexQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3
          .accounts(toValue(params))
          .projects(toValue(params2))
          .repositories(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV3AccountsAccountIdProjectsProjectIdRepositoriesIdIndexMutationKey() {
  return [
    'api',
    '/api/v3/accounts/{account_id}/projects/{project_id}/repositories/{id}/',
    'POST',
  ] as const
}

export function getPostApiV3AccountsAccountIdProjectsProjectIdRepositoriesIdIndexMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['repositories']>[0]
  >,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3AccountsAccountIdProjectsProjectIdRepositoriesIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        .projects(toValue(params2))
        .repositories(toValue(params3))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['repositories']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getPostApiV3AccountsAccountIdProjectsProjectIdRepositoriesIdIndexMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV3AccountsAccountIdProjectsProjectIdRepositoriesIdIndexMutationKey() {
  return [
    'api',
    '/api/v3/accounts/{account_id}/projects/{project_id}/repositories/{id}/',
    'DELETE',
  ] as const
}

export function getDeleteApiV3AccountsAccountIdProjectsProjectIdRepositoriesIdIndexMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['repositories']>[0]
  >,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV3AccountsAccountIdProjectsProjectIdRepositoriesIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        .projects(toValue(params2))
        .repositories(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['projects']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.v3.accounts>['projects']>['repositories']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getDeleteApiV3AccountsAccountIdProjectsProjectIdRepositoriesIdIndexMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV3AccountsAccountIdScimConfigIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v3.accounts>['scim-config']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/accounts/{account_id}/scim-config/', toValue(params), keyArgs] as const
}

export function getApiV3AccountsAccountIdScimConfigIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v3.accounts>['scim-config']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV3AccountsAccountIdScimConfigIndexQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        ['scim-config'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3AccountsAccountIdScimConfigIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['scim-config']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['scim-config']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['scim-config']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['scim-config']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3AccountsAccountIdScimConfigIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.accounts>['scim-config']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV3AccountsAccountIdScimConfigIndexQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3
          .accounts(toValue(params))
          ['scim-config'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV3AccountsAccountIdScimConfigIndexMutationKey() {
  return ['api', '/api/v3/accounts/{account_id}/scim-config/', 'POST'] as const
}

export function getPostApiV3AccountsAccountIdScimConfigIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['scim-config']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['scim-config']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v3.accounts>['scim-config']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.accounts>['scim-config']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3AccountsAccountIdScimConfigIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        ['scim-config'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3AccountsAccountIdScimConfigIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['scim-config']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['scim-config']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v3.accounts>['scim-config']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v3.accounts>['scim-config']['post']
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
  const mutationDefaults = getPostApiV3AccountsAccountIdScimConfigIndexMutationOptions<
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

export function getApiV3AccountsAccountIdScimConfigTokensIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  options?: Parameters<
    ReturnType<typeof client.api.v3.accounts>['scim-config']['tokens']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v3/accounts/{account_id}/scim-config/tokens/',
    toValue(params),
    keyArgs,
  ] as const
}

export function getApiV3AccountsAccountIdScimConfigTokensIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  options?: Parameters<
    ReturnType<typeof client.api.v3.accounts>['scim-config']['tokens']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiV3AccountsAccountIdScimConfigTokensIndexQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        ['scim-config'].tokens.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3AccountsAccountIdScimConfigTokensIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['scim-config']['tokens']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['scim-config']['tokens']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['scim-config']['tokens']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['scim-config']['tokens']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3AccountsAccountIdScimConfigTokensIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.api.v3.accounts>['scim-config']['tokens']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV3AccountsAccountIdScimConfigTokensIndexQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3
          .accounts(toValue(params))
          ['scim-config'].tokens.get({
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

export function getPostApiV3AccountsAccountIdScimConfigTokensIndexMutationKey() {
  return ['api', '/api/v3/accounts/{account_id}/scim-config/tokens/', 'POST'] as const
}

export function getPostApiV3AccountsAccountIdScimConfigTokensIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['scim-config']['tokens']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['scim-config']['tokens']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.api.v3.accounts>['scim-config']['tokens']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.api.v3.accounts>['scim-config']['tokens']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3AccountsAccountIdScimConfigTokensIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        ['scim-config'].tokens.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3AccountsAccountIdScimConfigTokensIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['scim-config']['tokens']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['scim-config']['tokens']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.v3.accounts>['scim-config']['tokens']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v3.accounts>['scim-config']['tokens']['post']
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
  const mutationDefaults = getPostApiV3AccountsAccountIdScimConfigTokensIndexMutationOptions<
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

export function getApiV3AccountsAccountIdScimConfigTokensIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['scim-config']['tokens']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['scim-config']['tokens']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v3/accounts/{account_id}/scim-config/tokens/{id}/',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getApiV3AccountsAccountIdScimConfigTokensIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['scim-config']['tokens']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['scim-config']['tokens']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiV3AccountsAccountIdScimConfigTokensIdIndexQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        ['scim-config'].tokens(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3AccountsAccountIdScimConfigTokensIdIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['scim-config']['tokens']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['scim-config']['tokens']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['scim-config']['tokens']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v3.accounts>['scim-config']['tokens']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v3.accounts>['scim-config']['tokens']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3AccountsAccountIdScimConfigTokensIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['scim-config']['tokens']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV3AccountsAccountIdScimConfigTokensIdIndexQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3
          .accounts(toValue(params))
          ['scim-config'].tokens(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteApiV3AccountsAccountIdScimConfigTokensIdIndexMutationKey() {
  return ['api', '/api/v3/accounts/{account_id}/scim-config/tokens/{id}/', 'DELETE'] as const
}

export function getDeleteApiV3AccountsAccountIdScimConfigTokensIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['scim-config']['tokens']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['scim-config']['tokens']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['scim-config']['tokens']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['scim-config']['tokens']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['scim-config']['tokens']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV3AccountsAccountIdScimConfigTokensIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        ['scim-config'].tokens(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['scim-config']['tokens']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v3.accounts>['scim-config']['tokens']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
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
  const mutationDefaults = getDeleteApiV3AccountsAccountIdScimConfigTokensIdIndexMutationOptions<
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

export function getApiV3AccountsAccountIdScimV2GroupsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Groups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/accounts/{account_id}/scim/v2/Groups', toValue(params), keyArgs] as const
}

export function getApiV3AccountsAccountIdScimV2GroupsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Groups']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV3AccountsAccountIdScimV2GroupsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        .scim.v2.Groups.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3AccountsAccountIdScimV2Groups<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Groups']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Groups']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Groups']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3AccountsAccountIdScimV2GroupsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Groups']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV3AccountsAccountIdScimV2GroupsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3
          .accounts(toValue(params))
          .scim.v2.Groups.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV3AccountsAccountIdScimV2GroupsMutationKey() {
  return ['api', '/api/v3/accounts/{account_id}/scim/v2/Groups', 'POST'] as const
}

export function getPostApiV3AccountsAccountIdScimV2GroupsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Groups']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Groups']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Groups']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Groups']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3AccountsAccountIdScimV2GroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        .scim.v2.Groups.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3AccountsAccountIdScimV2Groups<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Groups']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Groups']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Groups']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Groups']['post']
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
  const mutationDefaults = getPostApiV3AccountsAccountIdScimV2GroupsMutationOptions<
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

export function getApiV3AccountsAccountIdScimV2GroupsGroupIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Groups']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Groups']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v3/accounts/{account_id}/scim/v2/Groups/{group_id}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getApiV3AccountsAccountIdScimV2GroupsGroupIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Groups']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Groups']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiV3AccountsAccountIdScimV2GroupsGroupIdQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        .scim.v2.Groups(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3AccountsAccountIdScimV2GroupsGroupId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Groups']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Groups']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Groups']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Groups']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Groups']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3AccountsAccountIdScimV2GroupsGroupIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Groups']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV3AccountsAccountIdScimV2GroupsGroupIdQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3
          .accounts(toValue(params))
          .scim.v2.Groups(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV3AccountsAccountIdScimV2GroupsGroupIdMutationKey() {
  return ['api', '/api/v3/accounts/{account_id}/scim/v2/Groups/{group_id}', 'PUT'] as const
}

export function getPutApiV3AccountsAccountIdScimV2GroupsGroupIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Groups']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Groups']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Groups']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Groups']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Groups']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV3AccountsAccountIdScimV2GroupsGroupIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        .scim.v2.Groups(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Groups']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Groups']>['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Groups']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Groups']>['put']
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
  const mutationDefaults = getPutApiV3AccountsAccountIdScimV2GroupsGroupIdMutationOptions<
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

export function getDeleteApiV3AccountsAccountIdScimV2GroupsGroupIdMutationKey() {
  return ['api', '/api/v3/accounts/{account_id}/scim/v2/Groups/{group_id}', 'DELETE'] as const
}

export function getDeleteApiV3AccountsAccountIdScimV2GroupsGroupIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Groups']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Groups']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Groups']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Groups']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Groups']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV3AccountsAccountIdScimV2GroupsGroupIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        .scim.v2.Groups(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Groups']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Groups']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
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
  const mutationDefaults = getDeleteApiV3AccountsAccountIdScimV2GroupsGroupIdMutationOptions<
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

export function getPatchApiV3AccountsAccountIdScimV2GroupsGroupIdMutationKey() {
  return ['api', '/api/v3/accounts/{account_id}/scim/v2/Groups/{group_id}', 'PATCH'] as const
}

export function getPatchApiV3AccountsAccountIdScimV2GroupsGroupIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Groups']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Groups']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Groups']>['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Groups']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Groups']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiV3AccountsAccountIdScimV2GroupsGroupIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        .scim.v2.Groups(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Groups']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Groups']
                >['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Groups']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Groups']>['patch']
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
  const mutationDefaults = getPatchApiV3AccountsAccountIdScimV2GroupsGroupIdMutationOptions<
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

export function getApiV3AccountsAccountIdScimV2ResourceTypesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  options?: Parameters<
    ReturnType<typeof client.api.v3.accounts>['scim']['v2']['ResourceTypes']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v3/accounts/{account_id}/scim/v2/ResourceTypes',
    toValue(params),
    keyArgs,
  ] as const
}

export function getApiV3AccountsAccountIdScimV2ResourceTypesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  options?: Parameters<
    ReturnType<typeof client.api.v3.accounts>['scim']['v2']['ResourceTypes']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApiV3AccountsAccountIdScimV2ResourceTypesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        .scim.v2.ResourceTypes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3AccountsAccountIdScimV2ResourceTypes<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['ResourceTypes']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['ResourceTypes']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.v3.accounts>['scim']['v2']['ResourceTypes']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.v3.accounts>['scim']['v2']['ResourceTypes']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3AccountsAccountIdScimV2ResourceTypesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.api.v3.accounts>['scim']['v2']['ResourceTypes']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV3AccountsAccountIdScimV2ResourceTypesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3
          .accounts(toValue(params))
          .scim.v2.ResourceTypes.get({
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

export function getApiV3AccountsAccountIdScimV2ResourceTypesResourceTypeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['ResourceTypes']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['ResourceTypes']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v3/accounts/{account_id}/scim/v2/ResourceTypes/{resource_type}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getApiV3AccountsAccountIdScimV2ResourceTypesResourceTypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['ResourceTypes']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['ResourceTypes']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiV3AccountsAccountIdScimV2ResourceTypesResourceTypeQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        .scim.v2.ResourceTypes(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3AccountsAccountIdScimV2ResourceTypesResourceType<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['ResourceTypes']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['ResourceTypes']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['ResourceTypes']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          TError,
          TData,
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
          ReturnType<typeof getApiV3AccountsAccountIdScimV2ResourceTypesResourceTypeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['ResourceTypes']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV3AccountsAccountIdScimV2ResourceTypesResourceTypeQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3
          .accounts(toValue(params))
          .scim.v2.ResourceTypes(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV3AccountsAccountIdScimV2SchemasQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  options?: Parameters<
    ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Schemas']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/accounts/{account_id}/scim/v2/Schemas', toValue(params), keyArgs] as const
}

export function getApiV3AccountsAccountIdScimV2SchemasQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  options?: Parameters<
    ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Schemas']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApiV3AccountsAccountIdScimV2SchemasQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        .scim.v2.Schemas.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3AccountsAccountIdScimV2Schemas<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Schemas']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Schemas']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Schemas']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Schemas']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3AccountsAccountIdScimV2SchemasQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Schemas']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV3AccountsAccountIdScimV2SchemasQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3
          .accounts(toValue(params))
          .scim.v2.Schemas.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV3AccountsAccountIdScimV2SchemasSchemaUriQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Schemas']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Schemas']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v3/accounts/{account_id}/scim/v2/Schemas/{schema_uri}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getApiV3AccountsAccountIdScimV2SchemasSchemaUriQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Schemas']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Schemas']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiV3AccountsAccountIdScimV2SchemasSchemaUriQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        .scim.v2.Schemas(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3AccountsAccountIdScimV2SchemasSchemaUri<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Schemas']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Schemas']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Schemas']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Schemas']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Schemas']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3AccountsAccountIdScimV2SchemasSchemaUriQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Schemas']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV3AccountsAccountIdScimV2SchemasSchemaUriQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3
          .accounts(toValue(params))
          .scim.v2.Schemas(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV3AccountsAccountIdScimV2ServiceProviderConfigQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  options?: Parameters<
    ReturnType<typeof client.api.v3.accounts>['scim']['v2']['ServiceProviderConfig']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v3/accounts/{account_id}/scim/v2/ServiceProviderConfig',
    toValue(params),
    keyArgs,
  ] as const
}

export function getApiV3AccountsAccountIdScimV2ServiceProviderConfigQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  options?: Parameters<
    ReturnType<typeof client.api.v3.accounts>['scim']['v2']['ServiceProviderConfig']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiV3AccountsAccountIdScimV2ServiceProviderConfigQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        .scim.v2.ServiceProviderConfig.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3AccountsAccountIdScimV2ServiceProviderConfig<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.v3.accounts>['scim']['v2']['ServiceProviderConfig']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.v3.accounts>['scim']['v2']['ServiceProviderConfig']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.api.v3.accounts
                >['scim']['v2']['ServiceProviderConfig']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.api.v3.accounts
                >['scim']['v2']['ServiceProviderConfig']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3AccountsAccountIdScimV2ServiceProviderConfigQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.api.v3.accounts>['scim']['v2']['ServiceProviderConfig']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV3AccountsAccountIdScimV2ServiceProviderConfigQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3
          .accounts(toValue(params))
          .scim.v2.ServiceProviderConfig.get({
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

export function getApiV3AccountsAccountIdScimV2UsersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Users']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/accounts/{account_id}/scim/v2/Users', toValue(params), keyArgs] as const
}

export function getApiV3AccountsAccountIdScimV2UsersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Users']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV3AccountsAccountIdScimV2UsersQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        .scim.v2.Users.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3AccountsAccountIdScimV2Users<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Users']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Users']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Users']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3AccountsAccountIdScimV2UsersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Users']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV3AccountsAccountIdScimV2UsersQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3
          .accounts(toValue(params))
          .scim.v2.Users.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV3AccountsAccountIdScimV2UsersMutationKey() {
  return ['api', '/api/v3/accounts/{account_id}/scim/v2/Users', 'POST'] as const
}

export function getPostApiV3AccountsAccountIdScimV2UsersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Users']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Users']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Users']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Users']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3AccountsAccountIdScimV2UsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        .scim.v2.Users.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3AccountsAccountIdScimV2Users<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Users']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Users']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Users']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Users']['post']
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
  const mutationDefaults = getPostApiV3AccountsAccountIdScimV2UsersMutationOptions<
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

export function getApiV3AccountsAccountIdScimV2UsersUserIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Users']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Users']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v3/accounts/{account_id}/scim/v2/Users/{user_id}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getApiV3AccountsAccountIdScimV2UsersUserIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Users']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Users']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiV3AccountsAccountIdScimV2UsersUserIdQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        .scim.v2.Users(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3AccountsAccountIdScimV2UsersUserId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Users']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Users']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Users']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Users']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Users']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3AccountsAccountIdScimV2UsersUserIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Users']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV3AccountsAccountIdScimV2UsersUserIdQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3
          .accounts(toValue(params))
          .scim.v2.Users(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV3AccountsAccountIdScimV2UsersUserIdMutationKey() {
  return ['api', '/api/v3/accounts/{account_id}/scim/v2/Users/{user_id}', 'PUT'] as const
}

export function getPutApiV3AccountsAccountIdScimV2UsersUserIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Users']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Users']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Users']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Users']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Users']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV3AccountsAccountIdScimV2UsersUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        .scim.v2.Users(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Users']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Users']>['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Users']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Users']>['put']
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
  const mutationDefaults = getPutApiV3AccountsAccountIdScimV2UsersUserIdMutationOptions<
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

export function getDeleteApiV3AccountsAccountIdScimV2UsersUserIdMutationKey() {
  return ['api', '/api/v3/accounts/{account_id}/scim/v2/Users/{user_id}', 'DELETE'] as const
}

export function getDeleteApiV3AccountsAccountIdScimV2UsersUserIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Users']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Users']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Users']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Users']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Users']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV3AccountsAccountIdScimV2UsersUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        .scim.v2.Users(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Users']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Users']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Users']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Users']>['delete']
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
  const mutationDefaults = getDeleteApiV3AccountsAccountIdScimV2UsersUserIdMutationOptions<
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

export function getPatchApiV3AccountsAccountIdScimV2UsersUserIdMutationKey() {
  return ['api', '/api/v3/accounts/{account_id}/scim/v2/Users/{user_id}', 'PATCH'] as const
}

export function getPatchApiV3AccountsAccountIdScimV2UsersUserIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Users']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Users']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Users']>['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Users']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Users']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiV3AccountsAccountIdScimV2UsersUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        .scim.v2.Users(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Users']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Users']
                >['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Users']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['scim']['v2']['Users']>['patch']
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
  const mutationDefaults = getPatchApiV3AccountsAccountIdScimV2UsersUserIdMutationOptions<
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

export function getApiV3AccountsAccountIdSemanticLayerCredentialsIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  options?: Parameters<
    ReturnType<typeof client.api.v3.accounts>['semantic-layer-credentials']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v3/accounts/{account_id}/semantic-layer-credentials/',
    toValue(params),
    keyArgs,
  ] as const
}

export function getApiV3AccountsAccountIdSemanticLayerCredentialsIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  options?: Parameters<
    ReturnType<typeof client.api.v3.accounts>['semantic-layer-credentials']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiV3AccountsAccountIdSemanticLayerCredentialsIndexQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        ['semantic-layer-credentials'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3AccountsAccountIdSemanticLayerCredentialsIndex<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['semantic-layer-credentials']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['semantic-layer-credentials']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.v3.accounts>['semantic-layer-credentials']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.v3.accounts>['semantic-layer-credentials']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3AccountsAccountIdSemanticLayerCredentialsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.api.v3.accounts>['semantic-layer-credentials']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV3AccountsAccountIdSemanticLayerCredentialsIndexQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3
          .accounts(toValue(params))
          ['semantic-layer-credentials'].get({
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

export function getApiV3AccountsAccountIdServiceTokensIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v3.accounts>['service-tokens']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/accounts/{account_id}/service-tokens/', toValue(params), keyArgs] as const
}

export function getApiV3AccountsAccountIdServiceTokensIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v3.accounts>['service-tokens']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV3AccountsAccountIdServiceTokensIndexQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        ['service-tokens'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3AccountsAccountIdServiceTokensIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['service-tokens']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['service-tokens']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['service-tokens']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['service-tokens']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3AccountsAccountIdServiceTokensIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.accounts>['service-tokens']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV3AccountsAccountIdServiceTokensIndexQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3
          .accounts(toValue(params))
          ['service-tokens'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV3AccountsAccountIdServiceTokensIndexMutationKey() {
  return ['api', '/api/v3/accounts/{account_id}/service-tokens/', 'POST'] as const
}

export function getPostApiV3AccountsAccountIdServiceTokensIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['service-tokens']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['service-tokens']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v3.accounts>['service-tokens']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.accounts>['service-tokens']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3AccountsAccountIdServiceTokensIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        ['service-tokens'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3AccountsAccountIdServiceTokensIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['service-tokens']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['service-tokens']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v3.accounts>['service-tokens']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v3.accounts>['service-tokens']['post']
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
  const mutationDefaults = getPostApiV3AccountsAccountIdServiceTokensIndexMutationOptions<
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

export function getApiV3AccountsAccountIdServiceTokensIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['service-tokens']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['service-tokens']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v3/accounts/{account_id}/service-tokens/{id}/',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getApiV3AccountsAccountIdServiceTokensIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['service-tokens']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['service-tokens']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiV3AccountsAccountIdServiceTokensIdIndexQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        ['service-tokens'](toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3AccountsAccountIdServiceTokensIdIndex<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['service-tokens']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['service-tokens']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['service-tokens']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v3.accounts>['service-tokens']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v3.accounts>['service-tokens']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3AccountsAccountIdServiceTokensIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['service-tokens']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV3AccountsAccountIdServiceTokensIdIndexQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3
          .accounts(toValue(params))
          ['service-tokens'](toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV3AccountsAccountIdServiceTokensIdIndexMutationKey() {
  return ['api', '/api/v3/accounts/{account_id}/service-tokens/{id}/', 'PUT'] as const
}

export function getPutApiV3AccountsAccountIdServiceTokensIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['service-tokens']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['service-tokens']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['service-tokens']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['service-tokens']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['service-tokens']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV3AccountsAccountIdServiceTokensIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        ['service-tokens'](toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV3AccountsAccountIdServiceTokensIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['service-tokens']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['service-tokens']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v3.accounts>['service-tokens']>['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['service-tokens']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['service-tokens']>['put']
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
  const mutationDefaults = getPutApiV3AccountsAccountIdServiceTokensIdIndexMutationOptions<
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

export function getDeleteApiV3AccountsAccountIdServiceTokensIdIndexMutationKey() {
  return ['api', '/api/v3/accounts/{account_id}/service-tokens/{id}/', 'DELETE'] as const
}

export function getDeleteApiV3AccountsAccountIdServiceTokensIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['service-tokens']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['service-tokens']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['service-tokens']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['service-tokens']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['service-tokens']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV3AccountsAccountIdServiceTokensIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        ['service-tokens'](toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV3AccountsAccountIdServiceTokensIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['service-tokens']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['service-tokens']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v3.accounts>['service-tokens']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['service-tokens']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v3.accounts>['service-tokens']>['delete']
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
  const mutationDefaults = getDeleteApiV3AccountsAccountIdServiceTokensIdIndexMutationOptions<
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

export function getApiV3AccountsAccountIdServiceTokensServiceTokenIdPermissionsIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['service-tokens']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['service-tokens']>['permissions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v3/accounts/{account_id}/service-tokens/{service_token_id}/permissions/',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getApiV3AccountsAccountIdServiceTokensServiceTokenIdPermissionsIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['service-tokens']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['service-tokens']>['permissions']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiV3AccountsAccountIdServiceTokensServiceTokenIdPermissionsIndexQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        ['service-tokens'](toValue(params2))
        .permissions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3AccountsAccountIdServiceTokensServiceTokenIdPermissionsIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v3.accounts>['service-tokens']
        >['permissions']['get']
      >
    >,
    { error: null }
  >['data'],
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['service-tokens']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          TError,
          TData,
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
          ReturnType<
            typeof getApiV3AccountsAccountIdServiceTokensServiceTokenIdPermissionsIndexQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['service-tokens']>['permissions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV3AccountsAccountIdServiceTokensServiceTokenIdPermissionsIndexQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3
          .accounts(toValue(params))
          ['service-tokens'](toValue(params2))
          .permissions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV3AccountsAccountIdUsersIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v3.accounts>['users']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/accounts/{account_id}/users/', toValue(params), keyArgs] as const
}

export function getApiV3AccountsAccountIdUsersIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v3.accounts>['users']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV3AccountsAccountIdUsersIndexQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        .users.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3AccountsAccountIdUsersIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['users']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['users']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.accounts>['users']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3AccountsAccountIdUsersIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.accounts>['users']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV3AccountsAccountIdUsersIndexQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3
          .accounts(toValue(params))
          .users.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV3AccountsAccountIdUsersIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['users']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.api.v3.accounts>['users']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v3/accounts/{account_id}/users/{id}/',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getApiV3AccountsAccountIdUsersIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['users']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.api.v3.accounts>['users']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getApiV3AccountsAccountIdUsersIdIndexQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        .users(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3AccountsAccountIdUsersIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['users']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['users']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['users']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['users']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['users']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3AccountsAccountIdUsersIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v3.accounts>['users']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV3AccountsAccountIdUsersIdIndexQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3
          .accounts(toValue(params))
          .users(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV3AccountsAccountIdUsersUserIdAccountApikeysIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['users']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['users']>['account-apikeys']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v3/accounts/{account_id}/users/{user_id}/account-apikeys/',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getApiV3AccountsAccountIdUsersUserIdAccountApikeysIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['users']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['users']>['account-apikeys']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiV3AccountsAccountIdUsersUserIdAccountApikeysIndexQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        .users(toValue(params2))
        ['account-apikeys'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3AccountsAccountIdUsersUserIdAccountApikeysIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['users']>['account-apikeys']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['users']>['account-apikeys']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['users']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v3.accounts>['users']
                >['account-apikeys']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v3.accounts>['users']
                >['account-apikeys']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3AccountsAccountIdUsersUserIdAccountApikeysIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['users']>['account-apikeys']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV3AccountsAccountIdUsersUserIdAccountApikeysIndexQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3
          .accounts(toValue(params))
          .users(toValue(params2))
          ['account-apikeys'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV3AccountsAccountIdUsersUserIdAccountApikeysIndexMutationKey() {
  return ['api', '/api/v3/accounts/{account_id}/users/{user_id}/account-apikeys/', 'POST'] as const
}

export function getPostApiV3AccountsAccountIdUsersUserIdAccountApikeysIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['users']>['account-apikeys']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['users']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['users']>['account-apikeys']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['users']>['account-apikeys']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['users']>['account-apikeys']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3AccountsAccountIdUsersUserIdAccountApikeysIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        .users(toValue(params2))
        ['account-apikeys'].post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['users']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
          {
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
    getPostApiV3AccountsAccountIdUsersUserIdAccountApikeysIndexMutationOptions<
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

export function getApiV3AccountsAccountIdUsersUserIdAccountApikeysIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['users']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.v3.accounts>['users']>['account-apikeys']>[0]
  >,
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
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getApiV3AccountsAccountIdUsersUserIdAccountApikeysIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['users']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.v3.accounts>['users']>['account-apikeys']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['users']>['account-apikeys']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiV3AccountsAccountIdUsersUserIdAccountApikeysIdIndexQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        .users(toValue(params2))
        ['account-apikeys'](toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3AccountsAccountIdUsersUserIdAccountApikeysIdIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['users']>['account-apikeys']
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['users']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.v3.accounts>['users']>['account-apikeys']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          TError,
          TData,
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
          ReturnType<typeof getApiV3AccountsAccountIdUsersUserIdAccountApikeysIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['users']>['account-apikeys']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV3AccountsAccountIdUsersUserIdAccountApikeysIdIndexQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3
          .accounts(toValue(params))
          .users(toValue(params2))
          ['account-apikeys'](toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV3AccountsAccountIdUsersUserIdAccountApikeysIdIndexMutationKey() {
  return [
    'api',
    '/api/v3/accounts/{account_id}/users/{user_id}/account-apikeys/{id}/',
    'POST',
  ] as const
}

export function getPostApiV3AccountsAccountIdUsersUserIdAccountApikeysIdIndexMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['users']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.v3.accounts>['users']>['account-apikeys']>[0]
  >,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3AccountsAccountIdUsersUserIdAccountApikeysIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        .users(toValue(params2))
        ['account-apikeys'](toValue(params3))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['users']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.v3.accounts>['users']>['account-apikeys']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getPostApiV3AccountsAccountIdUsersUserIdAccountApikeysIdIndexMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV3AccountsAccountIdUsersUserIdAccountApikeysIdIndexMutationKey() {
  return [
    'api',
    '/api/v3/accounts/{account_id}/users/{user_id}/account-apikeys/{id}/',
    'DELETE',
  ] as const
}

export function getDeleteApiV3AccountsAccountIdUsersUserIdAccountApikeysIdIndexMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['users']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.v3.accounts>['users']>['account-apikeys']>[0]
  >,
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV3AccountsAccountIdUsersUserIdAccountApikeysIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        .users(toValue(params2))
        ['account-apikeys'](toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.accounts>['users']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.v3.accounts>['users']>['account-apikeys']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getDeleteApiV3AccountsAccountIdUsersUserIdAccountApikeysIdIndexMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV3AccountsAccountIdWebhooksEventEventIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['webhooks']['event']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['webhooks']['event']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v3/accounts/{account_id}/webhooks/event/{event_id}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getApiV3AccountsAccountIdWebhooksEventEventIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['webhooks']['event']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['webhooks']['event']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiV3AccountsAccountIdWebhooksEventEventIdQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        .webhooks.event(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3AccountsAccountIdWebhooksEventEventId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['webhooks']['event']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v3.accounts>['webhooks']['event']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['webhooks']['event']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v3.accounts>['webhooks']['event']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v3.accounts>['webhooks']['event']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3AccountsAccountIdWebhooksEventEventIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['webhooks']['event']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV3AccountsAccountIdWebhooksEventEventIdQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3
          .accounts(toValue(params))
          .webhooks.event(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV3AccountsAccountIdWebhooksEventEventIdReceiptsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['webhooks']['event']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['webhooks']['event']>['receipts']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v3/accounts/{account_id}/webhooks/event/{event_id}/receipts',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getApiV3AccountsAccountIdWebhooksEventEventIdReceiptsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['webhooks']['event']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['webhooks']['event']>['receipts']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiV3AccountsAccountIdWebhooksEventEventIdReceiptsQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        .webhooks.event(toValue(params2))
        .receipts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3AccountsAccountIdWebhooksEventEventIdReceipts<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v3.accounts>['webhooks']['event']
        >['receipts']['get']
      >
    >,
    { error: null }
  >['data'],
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['webhooks']['event']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          TError,
          TData,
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
          ReturnType<typeof getApiV3AccountsAccountIdWebhooksEventEventIdReceiptsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['webhooks']['event']>['receipts']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV3AccountsAccountIdWebhooksEventEventIdReceiptsQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3
          .accounts(toValue(params))
          .webhooks.event(toValue(params2))
          .receipts.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV3AccountsAccountIdWebhooksReceiptReceiptIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['webhooks']['receipt']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['webhooks']['receipt']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v3/accounts/{account_id}/webhooks/receipt/{receipt_id}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getApiV3AccountsAccountIdWebhooksReceiptReceiptIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['webhooks']['receipt']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['webhooks']['receipt']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiV3AccountsAccountIdWebhooksReceiptReceiptIdQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        .webhooks.receipt(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3AccountsAccountIdWebhooksReceiptReceiptId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['webhooks']['receipt']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['webhooks']['receipt']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['webhooks']['receipt']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v3.accounts>['webhooks']['receipt']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v3.accounts>['webhooks']['receipt']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3AccountsAccountIdWebhooksReceiptReceiptIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['webhooks']['receipt']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV3AccountsAccountIdWebhooksReceiptReceiptIdQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3
          .accounts(toValue(params))
          .webhooks.receipt(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV3AccountsAccountIdWebhooksSubscriptionSubscriptionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['webhooks']['subscription']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['webhooks']['subscription']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v3/accounts/{account_id}/webhooks/subscription/{subscription_id}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getApiV3AccountsAccountIdWebhooksSubscriptionSubscriptionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['webhooks']['subscription']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['webhooks']['subscription']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiV3AccountsAccountIdWebhooksSubscriptionSubscriptionIdQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        .webhooks.subscription(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3AccountsAccountIdWebhooksSubscriptionSubscriptionId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['webhooks']['subscription']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['webhooks']['subscription']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['webhooks']['subscription']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v3.accounts>['webhooks']['subscription']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v3.accounts>['webhooks']['subscription']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3AccountsAccountIdWebhooksSubscriptionSubscriptionIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['webhooks']['subscription']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV3AccountsAccountIdWebhooksSubscriptionSubscriptionIdQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3
          .accounts(toValue(params))
          .webhooks.subscription(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV3AccountsAccountIdWebhooksSubscriptionSubscriptionIdMutationKey() {
  return [
    'api',
    '/api/v3/accounts/{account_id}/webhooks/subscription/{subscription_id}',
    'PUT',
  ] as const
}

export function getPutApiV3AccountsAccountIdWebhooksSubscriptionSubscriptionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['webhooks']['subscription']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['webhooks']['subscription']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['webhooks']['subscription']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['webhooks']['subscription']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['webhooks']['subscription']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV3AccountsAccountIdWebhooksSubscriptionSubscriptionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        .webhooks.subscription(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['webhooks']['subscription']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v3.accounts>['webhooks']['subscription']
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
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
    getPutApiV3AccountsAccountIdWebhooksSubscriptionSubscriptionIdMutationOptions<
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

export function getDeleteApiV3AccountsAccountIdWebhooksSubscriptionSubscriptionIdMutationKey() {
  return [
    'api',
    '/api/v3/accounts/{account_id}/webhooks/subscription/{subscription_id}',
    'DELETE',
  ] as const
}

export function getDeleteApiV3AccountsAccountIdWebhooksSubscriptionSubscriptionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['webhooks']['subscription']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['webhooks']['subscription']>[0]
  >,
) {
  return mutationOptions<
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
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['webhooks']['subscription']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['webhooks']['subscription']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV3AccountsAccountIdWebhooksSubscriptionSubscriptionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        .webhooks.subscription(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['webhooks']['subscription']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getDeleteApiV3AccountsAccountIdWebhooksSubscriptionSubscriptionIdMutationOptions<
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

export function getApiV3AccountsAccountIdWebhooksSubscriptionSubscriptionIdEventEventIdReceiptQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['webhooks']['subscription']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['webhooks']['subscription']>['event']
    >[0]
  >,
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
    toValue(params),
    toValue(params2),
    toValue(params3),
    keyArgs,
  ] as const
}

export function getApiV3AccountsAccountIdWebhooksSubscriptionSubscriptionIdEventEventIdReceiptQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['webhooks']['subscription']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['webhooks']['subscription']>['event']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['webhooks']['subscription']>['event']
    >['receipt']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiV3AccountsAccountIdWebhooksSubscriptionSubscriptionIdEventEventIdReceiptQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        .webhooks.subscription(toValue(params2))
        .event(toValue(params3))
        .receipt.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3AccountsAccountIdWebhooksSubscriptionSubscriptionIdEventEventIdReceipt<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v3.accounts>['webhooks']['subscription']>['event']
        >['receipt']['get']
      >
    >,
    { error: null }
  >['data'],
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['webhooks']['subscription']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['webhooks']['subscription']>['event']
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          TError,
          TData,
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
          ReturnType<
            typeof getApiV3AccountsAccountIdWebhooksSubscriptionSubscriptionIdEventEventIdReceiptQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['webhooks']['subscription']>['event']
      >['receipt']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV3AccountsAccountIdWebhooksSubscriptionSubscriptionIdEventEventIdReceiptQueryKey(
          params,
          params2,
          params3,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3
          .accounts(toValue(params))
          .webhooks.subscription(toValue(params2))
          .event(toValue(params3))
          .receipt.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV3AccountsAccountIdWebhooksSubscriptionSubscriptionIdEventsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['webhooks']['subscription']>[0]
  >,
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
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getApiV3AccountsAccountIdWebhooksSubscriptionSubscriptionIdEventsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['webhooks']['subscription']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.api.v3.accounts>['webhooks']['subscription']
    >['events']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiV3AccountsAccountIdWebhooksSubscriptionSubscriptionIdEventsQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        .webhooks.subscription(toValue(params2))
        .events.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3AccountsAccountIdWebhooksSubscriptionSubscriptionIdEvents<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v3.accounts>['webhooks']['subscription']
        >['events']['get']
      >
    >,
    { error: null }
  >['data'],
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['webhooks']['subscription']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          TError,
          TData,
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
          ReturnType<
            typeof getApiV3AccountsAccountIdWebhooksSubscriptionSubscriptionIdEventsQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.api.v3.accounts>['webhooks']['subscription']
      >['events']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV3AccountsAccountIdWebhooksSubscriptionSubscriptionIdEventsQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3
          .accounts(toValue(params))
          .webhooks.subscription(toValue(params2))
          .events.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV3AccountsAccountIdWebhooksSubscriptionSubscriptionIdTestQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['webhooks']['subscription']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['webhooks']['subscription']>['test']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v3/accounts/{account_id}/webhooks/subscription/{subscription_id}/test',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getApiV3AccountsAccountIdWebhooksSubscriptionSubscriptionIdTestQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['webhooks']['subscription']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v3.accounts>['webhooks']['subscription']>['test']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiV3AccountsAccountIdWebhooksSubscriptionSubscriptionIdTestQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        .webhooks.subscription(toValue(params2))
        .test.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3AccountsAccountIdWebhooksSubscriptionSubscriptionIdTest<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v3.accounts>['webhooks']['subscription']
        >['test']['get']
      >
    >,
    { error: null }
  >['data'],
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.v3.accounts>['webhooks']['subscription']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          TError,
          TData,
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
          ReturnType<typeof getApiV3AccountsAccountIdWebhooksSubscriptionSubscriptionIdTestQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.api.v3.accounts>['webhooks']['subscription']
      >['test']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV3AccountsAccountIdWebhooksSubscriptionSubscriptionIdTestQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3
          .accounts(toValue(params))
          .webhooks.subscription(toValue(params2))
          .test.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV3AccountsAccountIdWebhooksSubscriptionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  options?: Parameters<
    ReturnType<typeof client.api.v3.accounts>['webhooks']['subscriptions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v3/accounts/{account_id}/webhooks/subscriptions',
    toValue(params),
    keyArgs,
  ] as const
}

export function getApiV3AccountsAccountIdWebhooksSubscriptionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  options?: Parameters<
    ReturnType<typeof client.api.v3.accounts>['webhooks']['subscriptions']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiV3AccountsAccountIdWebhooksSubscriptionsQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        .webhooks.subscriptions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3AccountsAccountIdWebhooksSubscriptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['webhooks']['subscriptions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['webhooks']['subscriptions']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.v3.accounts>['webhooks']['subscriptions']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.v3.accounts>['webhooks']['subscriptions']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3AccountsAccountIdWebhooksSubscriptionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.api.v3.accounts>['webhooks']['subscriptions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV3AccountsAccountIdWebhooksSubscriptionsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3
          .accounts(toValue(params))
          .webhooks.subscriptions.get({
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

export function getPostApiV3AccountsAccountIdWebhooksSubscriptionsMutationKey() {
  return ['api', '/api/v3/accounts/{account_id}/webhooks/subscriptions', 'POST'] as const
}

export function getPostApiV3AccountsAccountIdWebhooksSubscriptionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['webhooks']['subscriptions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.v3.accounts>['webhooks']['subscriptions']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.api.v3.accounts>['webhooks']['subscriptions']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.api.v3.accounts>['webhooks']['subscriptions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3AccountsAccountIdWebhooksSubscriptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3
        .accounts(toValue(params))
        .webhooks.subscriptions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3AccountsAccountIdWebhooksSubscriptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v3.accounts>['webhooks']['subscriptions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.v3.accounts>['webhooks']['subscriptions']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.v3.accounts>['webhooks']['subscriptions']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v3.accounts>['webhooks']['subscriptions']['post']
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
  const mutationDefaults = getPostApiV3AccountsAccountIdWebhooksSubscriptionsMutationOptions<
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

export function getApiV3AdapterSchemaIndexQueryKey(
  options: Parameters<(typeof client.api.v3)['adapter-schema']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/adapter-schema/', keyArgs] as const
}

export function getApiV3AdapterSchemaIndexQueryOptions(
  options: Parameters<(typeof client.api.v3)['adapter-schema']['get']>[0],
) {
  return {
    queryKey: getApiV3AdapterSchemaIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3['adapter-schema'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3AdapterSchemaIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v3)['adapter-schema']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v3)['adapter-schema']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v3)['adapter-schema']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v3)['adapter-schema']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3AdapterSchemaIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v3)['adapter-schema']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV3AdapterSchemaIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3['adapter-schema'].get({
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

export function getApiV3UsersUserIdCredentialsIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.users>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v3.users>['credentials']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v3/users/{user_id}/credentials/', toValue(params), keyArgs] as const
}

export function getApiV3UsersUserIdCredentialsIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.users>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v3.users>['credentials']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV3UsersUserIdCredentialsIndexQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3
        .users(toValue(params))
        .credentials.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3UsersUserIdCredentialsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.users>['credentials']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.users>['credentials']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.users>['credentials']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.users>['credentials']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3UsersUserIdCredentialsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v3.users>['credentials']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV3UsersUserIdCredentialsIndexQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3
          .users(toValue(params))
          .credentials.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV3UsersUserIdCredentialsIndexMutationKey() {
  return ['api', '/api/v3/users/{user_id}/credentials/', 'POST'] as const
}

export function getPostApiV3UsersUserIdCredentialsIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.users>['credentials']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v3.users>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v3.users>['credentials']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v3.users>['credentials']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v3.users>['credentials']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3UsersUserIdCredentialsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3
        .users(toValue(params))
        .credentials.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3UsersUserIdCredentialsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v3.users>['credentials']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v3.users>['credentials']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v3.users>['credentials']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v3.users>['credentials']['post']>[1]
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
  const mutationDefaults = getPostApiV3UsersUserIdCredentialsIndexMutationOptions<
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

export function getApiV3UsersUserIdCredentialsIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.users>['credentials']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.api.v3.users>['credentials']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v3/users/{user_id}/credentials/{id}/',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getApiV3UsersUserIdCredentialsIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.users>['credentials']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.api.v3.users>['credentials']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getApiV3UsersUserIdCredentialsIdIndexQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v3
        .users(toValue(params))
        .credentials(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV3UsersUserIdCredentialsIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v3.users>['credentials']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v3.users>['credentials']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.users>['credentials']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.v3.users>['credentials']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.v3.users>['credentials']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV3UsersUserIdCredentialsIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v3.users>['credentials']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV3UsersUserIdCredentialsIdIndexQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v3
          .users(toValue(params))
          .credentials(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV3UsersUserIdCredentialsIdIndexMutationKey() {
  return ['api', '/api/v3/users/{user_id}/credentials/{id}/', 'POST'] as const
}

export function getPostApiV3UsersUserIdCredentialsIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v3.users>['credentials']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.users>['credentials']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v3.users>['credentials']>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.api.v3.users>['credentials']>['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v3.users>['credentials']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV3UsersUserIdCredentialsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3
        .users(toValue(params))
        .credentials(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV3UsersUserIdCredentialsIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v3.users>['credentials']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.users>['credentials']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.v3.users>['credentials']>['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.v3.users>['credentials']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v3.users>['credentials']>['post']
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
  const mutationDefaults = getPostApiV3UsersUserIdCredentialsIdIndexMutationOptions<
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

export function getDeleteApiV3UsersUserIdCredentialsIdIndexMutationKey() {
  return ['api', '/api/v3/users/{user_id}/credentials/{id}/', 'DELETE'] as const
}

export function getDeleteApiV3UsersUserIdCredentialsIdIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v3.users>['credentials']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.users>['credentials']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v3.users>['credentials']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.v3.users>['credentials']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v3.users>['credentials']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV3UsersUserIdCredentialsIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v3
        .users(toValue(params))
        .credentials(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV3UsersUserIdCredentialsIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v3.users>['credentials']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v3.users>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v3.users>['credentials']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v3.users>['credentials']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.api.v3.users>['credentials']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v3.users>['credentials']>['delete']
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
  const mutationDefaults = getDeleteApiV3UsersUserIdCredentialsIdIndexMutationOptions<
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
