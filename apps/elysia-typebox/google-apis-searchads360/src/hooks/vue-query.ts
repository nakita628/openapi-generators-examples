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

export function getV0Key() {
  return ['v0'] as const
}

export function getV0CustomersCustomerIdCustomColumnsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v0.customers>[0]>,
) {
  return ['v0', '/v0/customers/{customerId}/customColumns', toValue(params)] as const
}

export function getV0CustomersCustomerIdCustomColumnsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v0.customers>[0]>,
  options?: Parameters<ReturnType<typeof client.v0.customers>['customColumns']['get']>[0],
) {
  return {
    queryKey: computed(() => getV0CustomersCustomerIdCustomColumnsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v0
        .customers(toValue(params))
        .customColumns.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v0.customers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v0.customers>['customColumns']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v0.customers>['customColumns']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV0CustomersCustomerIdCustomColumnsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV0CustomersCustomerIdCustomColumnsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v0
          .customers(toValue(params))
          .customColumns.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v0.customers>[0]>) {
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
        .customers(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v0.customers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v0.customers>[0]>) {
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
        .customers(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v0.customers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getV0ResourceNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v0>[0]>,
) {
  return ['v0', '/v0/{resourceName}', toValue(params)] as const
}

export function getV0ResourceNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v0>[0]>,
  options?: Parameters<ReturnType<typeof client.v0>['get']>[0],
) {
  return {
    queryKey: computed(() => getV0ResourceNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v0(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV0ResourceName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v0>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v0>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v0>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v0>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v0>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV0ResourceNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v0>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV0ResourceNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v0(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
