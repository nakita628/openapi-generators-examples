import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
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

export function createV0CustomersCustomerIdCustomColumns<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v0.customers>['customColumns']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v0.customers>['customColumns']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v0.customers>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v0.customers>['customColumns']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV0CustomersCustomerIdCustomColumnsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v0.customers>['customColumns']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV0CustomersCustomerIdCustomColumnsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostV0CustomersCustomerIdSearchAds360Search<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v0.customers>['searchAds360:search']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v0.customers>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v0.customers>['searchAds360:search']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v0.customers>['searchAds360:search']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v0.customers>['searchAds360:search']['post']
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
    const mutationDefaults = getPostV0CustomersCustomerIdSearchAds360SearchMutationOptions<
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

export function createPostV0CustomersCustomerIdSearchAds360SearchStream<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v0.customers>['searchAds360:searchStream']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v0.customers>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v0.customers>['searchAds360:searchStream']['post']
              >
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV0CustomersCustomerIdSearchAds360SearchStreamMutationOptions<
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

export function createPostV0SearchAds360FieldsSearch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v0)['searchAds360Fields:search']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV0SearchAds360FieldsSearchMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createV0ResourceName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v0>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v0>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.v0>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v0>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV0ResourceNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v0>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV0ResourceNameQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}
