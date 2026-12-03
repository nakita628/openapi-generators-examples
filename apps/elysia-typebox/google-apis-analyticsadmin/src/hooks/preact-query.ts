import {
  useQuery,
  useSuspenseQuery,
  useMutation,
  queryOptions,
  mutationOptions,
} from '@tanstack/preact-query'
import type {
  UseQueryOptions,
  UseSuspenseQueryOptions,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/preact-query'
import { client } from '../lib'

export function getV1betaKey() {
  return ['v1beta'] as const
}

export function getV1betaAccountSummariesQueryKey(
  options?: Parameters<typeof client.v1beta.accountSummaries.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta', '/v1beta/accountSummaries', keyArgs] as const
}

export function getV1betaAccountSummariesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1beta.accountSummaries.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1beta.accountSummaries.get>>['error'], null>,
>(options?: Parameters<typeof client.v1beta.accountSummaries.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1beta.accountSummaries.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1betaAccountSummariesQueryKey>
  >({
    queryKey: getV1betaAccountSummariesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1beta.accountSummaries.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1betaAccountSummaries<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1beta.accountSummaries.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1beta.accountSummaries.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1beta.accountSummaries.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1betaAccountSummariesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1beta.accountSummaries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1betaAccountSummariesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1betaAccountSummaries<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1beta.accountSummaries.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1beta.accountSummaries.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1beta.accountSummaries.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1betaAccountSummariesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1beta.accountSummaries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1betaAccountSummariesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1betaAccountsQueryKey(
  options?: Parameters<typeof client.v1beta.accounts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta', '/v1beta/accounts', keyArgs] as const
}

export function getV1betaAccountsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1beta.accounts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1beta.accounts.get>>['error'], null>,
>(options?: Parameters<typeof client.v1beta.accounts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1beta.accounts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1betaAccountsQueryKey>
  >({
    queryKey: getV1betaAccountsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1beta.accounts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1betaAccounts<
  TData = Extract<Awaited<ReturnType<typeof client.v1beta.accounts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1beta.accounts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1beta.accounts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1betaAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1beta.accounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1betaAccountsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1betaAccounts<
  TData = Extract<Awaited<ReturnType<typeof client.v1beta.accounts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1beta.accounts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1beta.accounts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1betaAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1beta.accounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1betaAccountsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1betaAccountsProvisionAccountTicketMutationKey() {
  return ['v1beta', '/v1beta/accounts:provisionAccountTicket', 'POST'] as const
}

export function getPostV1betaAccountsProvisionAccountTicketMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1beta)['accounts:provisionAccountTicket']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1beta)['accounts:provisionAccountTicket']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1beta)['accounts:provisionAccountTicket']['post']>[0]
      options?: Parameters<(typeof client.v1beta)['accounts:provisionAccountTicket']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1betaAccountsProvisionAccountTicketMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta['accounts:provisionAccountTicket'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV1betaAccountsProvisionAccountTicket<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1beta)['accounts:provisionAccountTicket']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1beta)['accounts:provisionAccountTicket']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v1beta)['accounts:provisionAccountTicket']['post']>[0]
          options?: Parameters<(typeof client.v1beta)['accounts:provisionAccountTicket']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1betaAccountsProvisionAccountTicketMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1betaPropertiesQueryKey(
  options?: Parameters<typeof client.v1beta.properties.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta', '/v1beta/properties', keyArgs] as const
}

export function getV1betaPropertiesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1beta.properties.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1beta.properties.get>>['error'], null>,
>(options?: Parameters<typeof client.v1beta.properties.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1beta.properties.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1betaPropertiesQueryKey>
  >({
    queryKey: getV1betaPropertiesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1beta.properties.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1betaProperties<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1beta.properties.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1beta.properties.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1beta.properties.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1betaPropertiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1beta.properties.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1betaPropertiesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1betaProperties<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1beta.properties.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1beta.properties.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1beta.properties.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1betaPropertiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1beta.properties.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1betaPropertiesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1betaPropertiesMutationKey() {
  return ['v1beta', '/v1beta/properties', 'POST'] as const
}

export function getPostV1betaPropertiesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1beta.properties.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1beta.properties.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1beta.properties.post>[0]
      options?: Parameters<typeof client.v1beta.properties.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1betaPropertiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta.properties.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1betaProperties<
  TError = Exclude<Awaited<ReturnType<typeof client.v1beta.properties.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1beta.properties.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1beta.properties.post>[0]
          options?: Parameters<typeof client.v1beta.properties.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1betaPropertiesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1betaNameQueryKey(params: Parameters<typeof client.v1beta>[0]) {
  return ['v1beta', '/v1beta/{name}', params] as const
}

export function getV1betaNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1beta>[0],
  options?: Parameters<ReturnType<typeof client.v1beta>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v1beta>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1betaNameQueryKey>
  >({
    queryKey: getV1betaNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1beta(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1betaName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1beta>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1betaNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1betaNameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1betaName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1beta>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1betaNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1betaNameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteV1betaNameMutationKey() {
  return ['v1beta', '/v1beta/{name}', 'DELETE'] as const
}

export function getDeleteV1betaNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1beta>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1beta>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1beta>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1betaNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1betaName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1beta>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1beta>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1beta>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1betaNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchV1betaNameMutationKey() {
  return ['v1beta', '/v1beta/{name}', 'PATCH'] as const
}

export function getPatchV1betaNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1beta>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1beta>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1beta>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1betaNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1betaName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1beta>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1beta>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.v1beta>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV1betaNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1betaParentConversionEventsQueryKey(
  params: Parameters<typeof client.v1beta>[0],
  options?: Parameters<ReturnType<typeof client.v1beta>['conversionEvents']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta', '/v1beta/{parent}/conversionEvents', params, keyArgs] as const
}

export function getV1betaParentConversionEventsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['conversionEvents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['conversionEvents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta>[0],
  options?: Parameters<ReturnType<typeof client.v1beta>['conversionEvents']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta>['conversionEvents']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1betaParentConversionEventsQueryKey>
  >({
    queryKey: getV1betaParentConversionEventsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1beta(params)
        .conversionEvents.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1betaParentConversionEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['conversionEvents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['conversionEvents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta>['conversionEvents']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1betaParentConversionEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta>['conversionEvents']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1betaParentConversionEventsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1betaParentConversionEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['conversionEvents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['conversionEvents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta>['conversionEvents']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1betaParentConversionEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta>['conversionEvents']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1betaParentConversionEventsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1betaParentConversionEventsMutationKey() {
  return ['v1beta', '/v1beta/{parent}/conversionEvents', 'POST'] as const
}

export function getPostV1betaParentConversionEventsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['conversionEvents']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1beta>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta>['conversionEvents']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1beta>['conversionEvents']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1beta>['conversionEvents']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1betaParentConversionEventsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta(params).conversionEvents.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1betaParentConversionEvents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['conversionEvents']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1beta>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta>['conversionEvents']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1beta>['conversionEvents']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1beta>['conversionEvents']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1betaParentConversionEventsMutationOptions<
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

export function getV1betaParentCustomDimensionsQueryKey(
  params: Parameters<typeof client.v1beta>[0],
  options?: Parameters<ReturnType<typeof client.v1beta>['customDimensions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta', '/v1beta/{parent}/customDimensions', params, keyArgs] as const
}

export function getV1betaParentCustomDimensionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['customDimensions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['customDimensions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta>[0],
  options?: Parameters<ReturnType<typeof client.v1beta>['customDimensions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta>['customDimensions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1betaParentCustomDimensionsQueryKey>
  >({
    queryKey: getV1betaParentCustomDimensionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1beta(params)
        .customDimensions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1betaParentCustomDimensions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['customDimensions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['customDimensions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta>['customDimensions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1betaParentCustomDimensionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta>['customDimensions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1betaParentCustomDimensionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1betaParentCustomDimensions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['customDimensions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['customDimensions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta>['customDimensions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1betaParentCustomDimensionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta>['customDimensions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1betaParentCustomDimensionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1betaParentCustomDimensionsMutationKey() {
  return ['v1beta', '/v1beta/{parent}/customDimensions', 'POST'] as const
}

export function getPostV1betaParentCustomDimensionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['customDimensions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1beta>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta>['customDimensions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1beta>['customDimensions']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1beta>['customDimensions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1betaParentCustomDimensionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta(params).customDimensions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1betaParentCustomDimensions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['customDimensions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1beta>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta>['customDimensions']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1beta>['customDimensions']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1beta>['customDimensions']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1betaParentCustomDimensionsMutationOptions<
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

export function getV1betaParentCustomMetricsQueryKey(
  params: Parameters<typeof client.v1beta>[0],
  options?: Parameters<ReturnType<typeof client.v1beta>['customMetrics']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta', '/v1beta/{parent}/customMetrics', params, keyArgs] as const
}

export function getV1betaParentCustomMetricsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['customMetrics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['customMetrics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta>[0],
  options?: Parameters<ReturnType<typeof client.v1beta>['customMetrics']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta>['customMetrics']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1betaParentCustomMetricsQueryKey>
  >({
    queryKey: getV1betaParentCustomMetricsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1beta(params)
        .customMetrics.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1betaParentCustomMetrics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['customMetrics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['customMetrics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta>['customMetrics']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1betaParentCustomMetricsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta>['customMetrics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1betaParentCustomMetricsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1betaParentCustomMetrics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['customMetrics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['customMetrics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta>['customMetrics']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1betaParentCustomMetricsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta>['customMetrics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1betaParentCustomMetricsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1betaParentCustomMetricsMutationKey() {
  return ['v1beta', '/v1beta/{parent}/customMetrics', 'POST'] as const
}

export function getPostV1betaParentCustomMetricsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['customMetrics']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1beta>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta>['customMetrics']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1beta>['customMetrics']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1beta>['customMetrics']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1betaParentCustomMetricsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta(params).customMetrics.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1betaParentCustomMetrics<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['customMetrics']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1beta>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta>['customMetrics']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1beta>['customMetrics']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1beta>['customMetrics']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1betaParentCustomMetricsMutationOptions<TError, TOnMutateResult>(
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

export function getV1betaParentDataStreamsQueryKey(
  params: Parameters<typeof client.v1beta>[0],
  options?: Parameters<ReturnType<typeof client.v1beta>['dataStreams']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta', '/v1beta/{parent}/dataStreams', params, keyArgs] as const
}

export function getV1betaParentDataStreamsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['dataStreams']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['dataStreams']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta>[0],
  options?: Parameters<ReturnType<typeof client.v1beta>['dataStreams']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta>['dataStreams']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1betaParentDataStreamsQueryKey>
  >({
    queryKey: getV1betaParentDataStreamsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1beta(params)
        .dataStreams.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1betaParentDataStreams<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['dataStreams']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['dataStreams']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta>['dataStreams']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1betaParentDataStreamsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta>['dataStreams']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1betaParentDataStreamsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1betaParentDataStreams<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['dataStreams']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['dataStreams']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta>['dataStreams']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1betaParentDataStreamsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta>['dataStreams']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1betaParentDataStreamsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1betaParentDataStreamsMutationKey() {
  return ['v1beta', '/v1beta/{parent}/dataStreams', 'POST'] as const
}

export function getPostV1betaParentDataStreamsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['dataStreams']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1beta>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta>['dataStreams']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1beta>['dataStreams']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1beta>['dataStreams']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1betaParentDataStreamsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta(params).dataStreams.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1betaParentDataStreams<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['dataStreams']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1beta>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta>['dataStreams']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1beta>['dataStreams']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1beta>['dataStreams']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1betaParentDataStreamsMutationOptions<TError, TOnMutateResult>(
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

export function getV1betaParentFirebaseLinksQueryKey(
  params: Parameters<typeof client.v1beta>[0],
  options?: Parameters<ReturnType<typeof client.v1beta>['firebaseLinks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta', '/v1beta/{parent}/firebaseLinks', params, keyArgs] as const
}

export function getV1betaParentFirebaseLinksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['firebaseLinks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['firebaseLinks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta>[0],
  options?: Parameters<ReturnType<typeof client.v1beta>['firebaseLinks']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta>['firebaseLinks']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1betaParentFirebaseLinksQueryKey>
  >({
    queryKey: getV1betaParentFirebaseLinksQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1beta(params)
        .firebaseLinks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1betaParentFirebaseLinks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['firebaseLinks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['firebaseLinks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta>['firebaseLinks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1betaParentFirebaseLinksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta>['firebaseLinks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1betaParentFirebaseLinksQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1betaParentFirebaseLinks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['firebaseLinks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['firebaseLinks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta>['firebaseLinks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1betaParentFirebaseLinksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta>['firebaseLinks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1betaParentFirebaseLinksQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1betaParentFirebaseLinksMutationKey() {
  return ['v1beta', '/v1beta/{parent}/firebaseLinks', 'POST'] as const
}

export function getPostV1betaParentFirebaseLinksMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['firebaseLinks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1beta>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta>['firebaseLinks']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1beta>['firebaseLinks']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1beta>['firebaseLinks']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1betaParentFirebaseLinksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta(params).firebaseLinks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1betaParentFirebaseLinks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['firebaseLinks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1beta>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta>['firebaseLinks']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1beta>['firebaseLinks']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1beta>['firebaseLinks']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1betaParentFirebaseLinksMutationOptions<TError, TOnMutateResult>(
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

export function getV1betaParentGoogleAdsLinksQueryKey(
  params: Parameters<typeof client.v1beta>[0],
  options?: Parameters<ReturnType<typeof client.v1beta>['googleAdsLinks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta', '/v1beta/{parent}/googleAdsLinks', params, keyArgs] as const
}

export function getV1betaParentGoogleAdsLinksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['googleAdsLinks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['googleAdsLinks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta>[0],
  options?: Parameters<ReturnType<typeof client.v1beta>['googleAdsLinks']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta>['googleAdsLinks']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1betaParentGoogleAdsLinksQueryKey>
  >({
    queryKey: getV1betaParentGoogleAdsLinksQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1beta(params)
        .googleAdsLinks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1betaParentGoogleAdsLinks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['googleAdsLinks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['googleAdsLinks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta>['googleAdsLinks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1betaParentGoogleAdsLinksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta>['googleAdsLinks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1betaParentGoogleAdsLinksQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1betaParentGoogleAdsLinks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['googleAdsLinks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['googleAdsLinks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta>['googleAdsLinks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1betaParentGoogleAdsLinksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta>['googleAdsLinks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1betaParentGoogleAdsLinksQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1betaParentGoogleAdsLinksMutationKey() {
  return ['v1beta', '/v1beta/{parent}/googleAdsLinks', 'POST'] as const
}

export function getPostV1betaParentGoogleAdsLinksMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['googleAdsLinks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1beta>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta>['googleAdsLinks']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1beta>['googleAdsLinks']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1beta>['googleAdsLinks']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1betaParentGoogleAdsLinksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta(params).googleAdsLinks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1betaParentGoogleAdsLinks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['googleAdsLinks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1beta>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1beta>['googleAdsLinks']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1beta>['googleAdsLinks']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1beta>['googleAdsLinks']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1betaParentGoogleAdsLinksMutationOptions<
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

export function getV1betaParentMeasurementProtocolSecretsQueryKey(
  params: Parameters<typeof client.v1beta>[0],
  options?: Parameters<ReturnType<typeof client.v1beta>['measurementProtocolSecrets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta', '/v1beta/{parent}/measurementProtocolSecrets', params, keyArgs] as const
}

export function getV1betaParentMeasurementProtocolSecretsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['measurementProtocolSecrets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1beta>['measurementProtocolSecrets']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta>[0],
  options?: Parameters<ReturnType<typeof client.v1beta>['measurementProtocolSecrets']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta>['measurementProtocolSecrets']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1betaParentMeasurementProtocolSecretsQueryKey>
  >({
    queryKey: getV1betaParentMeasurementProtocolSecretsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1beta(params)
        .measurementProtocolSecrets.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1betaParentMeasurementProtocolSecrets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['measurementProtocolSecrets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1beta>['measurementProtocolSecrets']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1beta>['measurementProtocolSecrets']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1betaParentMeasurementProtocolSecretsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta>['measurementProtocolSecrets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1betaParentMeasurementProtocolSecretsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1betaParentMeasurementProtocolSecrets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta>['measurementProtocolSecrets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1beta>['measurementProtocolSecrets']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1beta>['measurementProtocolSecrets']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1betaParentMeasurementProtocolSecretsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta>['measurementProtocolSecrets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1betaParentMeasurementProtocolSecretsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1betaParentMeasurementProtocolSecretsMutationKey() {
  return ['v1beta', '/v1beta/{parent}/measurementProtocolSecrets', 'POST'] as const
}

export function getPostV1betaParentMeasurementProtocolSecretsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1beta>['measurementProtocolSecrets']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1beta>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta>['measurementProtocolSecrets']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1beta>['measurementProtocolSecrets']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.v1beta>['measurementProtocolSecrets']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1betaParentMeasurementProtocolSecretsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .v1beta(params)
        .measurementProtocolSecrets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1betaParentMeasurementProtocolSecrets<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1beta>['measurementProtocolSecrets']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1beta>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1beta>['measurementProtocolSecrets']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.v1beta>['measurementProtocolSecrets']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v1beta>['measurementProtocolSecrets']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1betaParentMeasurementProtocolSecretsMutationOptions<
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
