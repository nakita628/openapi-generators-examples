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

export function getV0Key() {
  return ['v0'] as const
}

export function getV0CustomersCustomerIdCustomColumnsQueryKey(
  params: Parameters<typeof client.v0.customers>[0],
) {
  return ['v0', '/v0/customers/{customerId}/customColumns', params] as const
}

export function getV0CustomersCustomerIdCustomColumnsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v0.customers>['customColumns']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v0.customers>['customColumns']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v0.customers>[0],
  options?: Parameters<ReturnType<typeof client.v0.customers>['customColumns']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v0.customers>['customColumns']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV0CustomersCustomerIdCustomColumnsQueryKey>
  >({
    queryKey: getV0CustomersCustomerIdCustomColumnsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v0
        .customers(params)
        .customColumns.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV0CustomersCustomerIdCustomColumns<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v0.customers>['customColumns']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v0.customers>['customColumns']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v0.customers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v0.customers>['customColumns']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV0CustomersCustomerIdCustomColumnsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v0.customers>['customColumns']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV0CustomersCustomerIdCustomColumnsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV0CustomersCustomerIdCustomColumns<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v0.customers>['customColumns']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v0.customers>['customColumns']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v0.customers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v0.customers>['customColumns']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV0CustomersCustomerIdCustomColumnsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v0.customers>['customColumns']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV0CustomersCustomerIdCustomColumnsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV0CustomersCustomerIdSearchAds360SearchMutationKey() {
  return ['v0', '/v0/customers/{customerId}/searchAds360:search', 'POST'] as const
}

export function getPostV0CustomersCustomerIdSearchAds360SearchMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v0.customers>['searchAds360:search']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v0.customers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v0.customers>['searchAds360:search']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v0.customers>['searchAds360:search']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v0.customers>['searchAds360:search']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV0CustomersCustomerIdSearchAds360SearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v0
        .customers(params)
        ['searchAds360:search'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV0CustomersCustomerIdSearchAds360Search<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v0.customers>['searchAds360:search']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v0.customers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v0.customers>['searchAds360:search']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v0.customers>['searchAds360:search']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.v0.customers>['searchAds360:search']['post']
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
  const mutationDefaults = getPostV0CustomersCustomerIdSearchAds360SearchMutationOptions<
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

export function getPostV0CustomersCustomerIdSearchAds360SearchStreamMutationKey() {
  return ['v0', '/v0/customers/{customerId}/searchAds360:searchStream', 'POST'] as const
}

export function getPostV0CustomersCustomerIdSearchAds360SearchStreamMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v0.customers>['searchAds360:searchStream']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v0.customers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v0.customers>['searchAds360:searchStream']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v0.customers>['searchAds360:searchStream']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v0.customers>['searchAds360:searchStream']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV0CustomersCustomerIdSearchAds360SearchStreamMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v0
        .customers(params)
        ['searchAds360:searchStream'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV0CustomersCustomerIdSearchAds360SearchStream<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v0.customers>['searchAds360:searchStream']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v0.customers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v0.customers>['searchAds360:searchStream']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.v0.customers>['searchAds360:searchStream']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v0.customers>['searchAds360:searchStream']['post']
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
  const mutationDefaults = getPostV0CustomersCustomerIdSearchAds360SearchStreamMutationOptions<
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

export function getPostV0SearchAds360FieldsSearchMutationKey() {
  return ['v0', '/v0/searchAds360Fields:search', 'POST'] as const
}

export function getPostV0SearchAds360FieldsSearchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v0)['searchAds360Fields:search']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v0)['searchAds360Fields:search']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v0)['searchAds360Fields:search']['post']>[0]
      options?: Parameters<(typeof client.v0)['searchAds360Fields:search']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV0SearchAds360FieldsSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v0['searchAds360Fields:search'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV0SearchAds360FieldsSearch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v0)['searchAds360Fields:search']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v0)['searchAds360Fields:search']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v0)['searchAds360Fields:search']['post']>[0]
          options?: Parameters<(typeof client.v0)['searchAds360Fields:search']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV0SearchAds360FieldsSearchMutationOptions<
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

export function getV0ResourceNameQueryKey(params: Parameters<typeof client.v0>[0]) {
  return ['v0', '/v0/{resourceName}', params] as const
}

export function getV0ResourceNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v0>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v0>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v0>[0],
  options?: Parameters<ReturnType<typeof client.v0>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v0>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV0ResourceNameQueryKey>
  >({
    queryKey: getV0ResourceNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v0(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV0ResourceName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v0>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v0>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v0>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<ReturnType<typeof client.v0>['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV0ResourceNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v0>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV0ResourceNameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV0ResourceName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v0>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v0>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v0>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<ReturnType<typeof client.v0>['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV0ResourceNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v0>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV0ResourceNameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}
