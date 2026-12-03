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

export function getV1Key() {
  return ['v1'] as const
}

export function getV2Key() {
  return ['v2'] as const
}

export function getV1DomainsQueryKey(options?: Parameters<typeof client.v1.domains.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/domains', keyArgs] as const
}

export function getV1DomainsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.domains.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.domains.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.domains.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.domains.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1DomainsQueryKey>
  >({
    queryKey: getV1DomainsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.domains.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1Domains<
  TData = Extract<Awaited<ReturnType<typeof client.v1.domains.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.domains.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.domains.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1DomainsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.domains.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1DomainsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Domains<
  TData = Extract<Awaited<ReturnType<typeof client.v1.domains.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.domains.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.domains.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1DomainsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.domains.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1DomainsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1DomainsAgreementsQueryKey(
  options: Parameters<typeof client.v1.domains.agreements.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/domains/agreements', keyArgs] as const
}

export function getV1DomainsAgreementsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.domains.agreements.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.domains.agreements.get>>['error'], null>,
>(options: Parameters<typeof client.v1.domains.agreements.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.domains.agreements.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1DomainsAgreementsQueryKey>
  >({
    queryKey: getV1DomainsAgreementsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.domains.agreements.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1DomainsAgreements<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.domains.agreements.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.domains.agreements.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.domains.agreements.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1DomainsAgreementsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.domains.agreements.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV1DomainsAgreementsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1DomainsAgreements<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.domains.agreements.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.domains.agreements.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.domains.agreements.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1DomainsAgreementsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.domains.agreements.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV1DomainsAgreementsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1DomainsAvailableQueryKey(
  options: Parameters<typeof client.v1.domains.available.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/domains/available', keyArgs] as const
}

export function getV1DomainsAvailableQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.domains.available.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.domains.available.get>>['error'], null>,
>(options: Parameters<typeof client.v1.domains.available.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.domains.available.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1DomainsAvailableQueryKey>
  >({
    queryKey: getV1DomainsAvailableQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.domains.available.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1DomainsAvailable<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.domains.available.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.domains.available.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.domains.available.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1DomainsAvailableQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.domains.available.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV1DomainsAvailableQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1DomainsAvailable<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.domains.available.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.domains.available.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.domains.available.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1DomainsAvailableQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.domains.available.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV1DomainsAvailableQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1DomainsAvailableMutationKey() {
  return ['v1', '/v1/domains/available', 'POST'] as const
}

export function getPostV1DomainsAvailableMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.domains.available.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.domains.available.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.domains.available.post>[0]
      options?: Parameters<typeof client.v1.domains.available.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1DomainsAvailableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.domains.available.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1DomainsAvailable<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.domains.available.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.domains.available.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.domains.available.post>[0]
          options?: Parameters<typeof client.v1.domains.available.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1DomainsAvailableMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1DomainsContactsValidateMutationKey() {
  return ['v1', '/v1/domains/contacts/validate', 'POST'] as const
}

export function getPostV1DomainsContactsValidateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.domains.contacts.validate.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.domains.contacts.validate.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.domains.contacts.validate.post>[0]
      options?: Parameters<typeof client.v1.domains.contacts.validate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1DomainsContactsValidateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.domains.contacts.validate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1DomainsContactsValidate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.domains.contacts.validate.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.domains.contacts.validate.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.domains.contacts.validate.post>[0]
          options?: Parameters<typeof client.v1.domains.contacts.validate.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1DomainsContactsValidateMutationOptions<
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

export function getPostV1DomainsPurchaseMutationKey() {
  return ['v1', '/v1/domains/purchase', 'POST'] as const
}

export function getPostV1DomainsPurchaseMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.domains.purchase.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.domains.purchase.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.domains.purchase.post>[0]
      options?: Parameters<typeof client.v1.domains.purchase.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1DomainsPurchaseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.domains.purchase.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1DomainsPurchase<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.domains.purchase.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.domains.purchase.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.domains.purchase.post>[0]
          options?: Parameters<typeof client.v1.domains.purchase.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1DomainsPurchaseMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1DomainsPurchaseSchemaTldQueryKey(
  params: Parameters<typeof client.v1.domains.purchase.schema>[0],
) {
  return ['v1', '/v1/domains/purchase/schema/{tld}', params] as const
}

export function getV1DomainsPurchaseSchemaTldQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.domains.purchase.schema>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.domains.purchase.schema>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.domains.purchase.schema>[0],
  options?: Parameters<ReturnType<typeof client.v1.domains.purchase.schema>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.domains.purchase.schema>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1DomainsPurchaseSchemaTldQueryKey>
  >({
    queryKey: getV1DomainsPurchaseSchemaTldQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.domains.purchase
        .schema(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1DomainsPurchaseSchemaTld<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.domains.purchase.schema>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.domains.purchase.schema>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.domains.purchase.schema>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.domains.purchase.schema>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1DomainsPurchaseSchemaTldQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.domains.purchase.schema>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1DomainsPurchaseSchemaTldQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1DomainsPurchaseSchemaTld<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.domains.purchase.schema>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.domains.purchase.schema>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.domains.purchase.schema>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.domains.purchase.schema>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1DomainsPurchaseSchemaTldQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.domains.purchase.schema>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1DomainsPurchaseSchemaTldQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1DomainsPurchaseValidateMutationKey() {
  return ['v1', '/v1/domains/purchase/validate', 'POST'] as const
}

export function getPostV1DomainsPurchaseValidateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.domains.purchase.validate.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.domains.purchase.validate.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.domains.purchase.validate.post>[0]
      options?: Parameters<typeof client.v1.domains.purchase.validate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1DomainsPurchaseValidateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.domains.purchase.validate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1DomainsPurchaseValidate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.domains.purchase.validate.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.domains.purchase.validate.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.domains.purchase.validate.post>[0]
          options?: Parameters<typeof client.v1.domains.purchase.validate.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1DomainsPurchaseValidateMutationOptions<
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

export function getV1DomainsSuggestQueryKey(
  options?: Parameters<typeof client.v1.domains.suggest.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/domains/suggest', keyArgs] as const
}

export function getV1DomainsSuggestQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.domains.suggest.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.domains.suggest.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.domains.suggest.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.domains.suggest.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1DomainsSuggestQueryKey>
  >({
    queryKey: getV1DomainsSuggestQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.domains.suggest.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1DomainsSuggest<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.domains.suggest.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.domains.suggest.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.domains.suggest.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1DomainsSuggestQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.domains.suggest.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1DomainsSuggestQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1DomainsSuggest<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.domains.suggest.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.domains.suggest.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.domains.suggest.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1DomainsSuggestQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.domains.suggest.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1DomainsSuggestQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1DomainsTldsQueryKey() {
  return ['v1', '/v1/domains/tlds'] as const
}

export function getV1DomainsTldsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.domains.tlds.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.domains.tlds.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.domains.tlds.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.domains.tlds.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1DomainsTldsQueryKey>
  >({
    queryKey: getV1DomainsTldsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.domains.tlds.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1DomainsTlds<
  TData = Extract<Awaited<ReturnType<typeof client.v1.domains.tlds.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.domains.tlds.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.domains.tlds.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1DomainsTldsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.domains.tlds.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1DomainsTldsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1DomainsTlds<
  TData = Extract<Awaited<ReturnType<typeof client.v1.domains.tlds.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.domains.tlds.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.domains.tlds.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1DomainsTldsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.domains.tlds.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1DomainsTldsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1DomainsDomainQueryKey(params: Parameters<typeof client.v1.domains>[0]) {
  return ['v1', '/v1/domains/{domain}', params] as const
}

export function getV1DomainsDomainQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.domains>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.domains>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.domains>[0],
  options?: Parameters<ReturnType<typeof client.v1.domains>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.domains>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1DomainsDomainQueryKey>
  >({
    queryKey: getV1DomainsDomainQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .domains(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1DomainsDomain<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.domains>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.domains>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.domains>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.domains>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1DomainsDomainQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.domains>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1DomainsDomainQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1DomainsDomain<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.domains>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.domains>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.domains>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.domains>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1DomainsDomainQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.domains>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1DomainsDomainQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteV1DomainsDomainMutationKey() {
  return ['v1', '/v1/domains/{domain}', 'DELETE'] as const
}

export function getDeleteV1DomainsDomainMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.domains>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.domains>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.domains>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.domains>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.domains>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1DomainsDomainMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.domains(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1DomainsDomain<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.domains>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.domains>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.domains>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.domains>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.domains>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1DomainsDomainMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchV1DomainsDomainMutationKey() {
  return ['v1', '/v1/domains/{domain}', 'PATCH'] as const
}

export function getPatchV1DomainsDomainMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.domains>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.domains>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.domains>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.domains>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.domains>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1DomainsDomainMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.domains(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1DomainsDomain<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.domains>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.domains>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.domains>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.domains>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.v1.domains>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV1DomainsDomainMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchV1DomainsDomainContactsMutationKey() {
  return ['v1', '/v1/domains/{domain}/contacts', 'PATCH'] as const
}

export function getPatchV1DomainsDomainContactsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.domains>['contacts']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.domains>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.domains>['contacts']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.domains>['contacts']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.domains>['contacts']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1DomainsDomainContactsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.domains(params).contacts.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1DomainsDomainContacts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.domains>['contacts']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.domains>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.domains>['contacts']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.domains>['contacts']['patch']>[0]
          options?: Parameters<ReturnType<typeof client.v1.domains>['contacts']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV1DomainsDomainContactsMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteV1DomainsDomainPrivacyMutationKey() {
  return ['v1', '/v1/domains/{domain}/privacy', 'DELETE'] as const
}

export function getDeleteV1DomainsDomainPrivacyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.domains>['privacy']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.domains>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.domains>['privacy']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.domains>['privacy']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.domains>['privacy']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1DomainsDomainPrivacyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.domains(params).privacy.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1DomainsDomainPrivacy<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.domains>['privacy']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.domains>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.domains>['privacy']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.domains>['privacy']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.domains>['privacy']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1DomainsDomainPrivacyMutationOptions<TError, TOnMutateResult>(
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

export function getPostV1DomainsDomainPrivacyPurchaseMutationKey() {
  return ['v1', '/v1/domains/{domain}/privacy/purchase', 'POST'] as const
}

export function getPostV1DomainsDomainPrivacyPurchaseMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.domains>['privacy']['purchase']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.domains>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.domains>['privacy']['purchase']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.domains>['privacy']['purchase']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.domains>['privacy']['purchase']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1DomainsDomainPrivacyPurchaseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.domains(params).privacy.purchase.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1DomainsDomainPrivacyPurchase<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.domains>['privacy']['purchase']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.domains>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.domains>['privacy']['purchase']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.domains>['privacy']['purchase']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.v1.domains>['privacy']['purchase']['post']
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
  const mutationDefaults = getPostV1DomainsDomainPrivacyPurchaseMutationOptions<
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

export function getPutV1DomainsDomainRecordsMutationKey() {
  return ['v1', '/v1/domains/{domain}/records', 'PUT'] as const
}

export function getPutV1DomainsDomainRecordsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.domains>['records']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.domains>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.domains>['records']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.domains>['records']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.domains>['records']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1DomainsDomainRecordsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.domains(params).records.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1DomainsDomainRecords<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.domains>['records']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.domains>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.domains>['records']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.domains>['records']['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.domains>['records']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1DomainsDomainRecordsMutationOptions<TError, TOnMutateResult>(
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

export function getPatchV1DomainsDomainRecordsMutationKey() {
  return ['v1', '/v1/domains/{domain}/records', 'PATCH'] as const
}

export function getPatchV1DomainsDomainRecordsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.domains>['records']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.domains>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.domains>['records']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.domains>['records']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.domains>['records']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1DomainsDomainRecordsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.domains(params).records.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1DomainsDomainRecords<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.domains>['records']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.domains>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.domains>['records']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.domains>['records']['patch']>[0]
          options?: Parameters<ReturnType<typeof client.v1.domains>['records']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV1DomainsDomainRecordsMutationOptions<TError, TOnMutateResult>(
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

export function getPutV1DomainsDomainRecordsTypeMutationKey() {
  return ['v1', '/v1/domains/{domain}/records/{type}', 'PUT'] as const
}

export function getPutV1DomainsDomainRecordsTypeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.domains>['records']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.domains>[0],
  params2: Parameters<ReturnType<typeof client.v1.domains>['records']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.domains>['records']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.v1.domains>['records']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v1.domains>['records']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1DomainsDomainRecordsTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.domains(params).records(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1DomainsDomainRecordsType<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.domains>['records']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.domains>[0],
  params2: Parameters<ReturnType<typeof client.v1.domains>['records']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.domains>['records']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.v1.domains>['records']>['put']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v1.domains>['records']>['put']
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
  const mutationDefaults = getPutV1DomainsDomainRecordsTypeMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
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

export function getV1DomainsDomainRecordsTypeNameQueryKey(
  params: Parameters<typeof client.v1.domains>[0],
  params2: Parameters<ReturnType<typeof client.v1.domains>['records']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.domains>['records']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v1.domains>['records']>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/domains/{domain}/records/{type}/{name}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getV1DomainsDomainRecordsTypeNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1.domains>['records']>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1.domains>['records']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.domains>[0],
  params2: Parameters<ReturnType<typeof client.v1.domains>['records']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.domains>['records']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v1.domains>['records']>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1.domains>['records']>>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1DomainsDomainRecordsTypeNameQueryKey>
  >({
    queryKey: getV1DomainsDomainRecordsTypeNameQueryKey(params, params2, params3, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .domains(params)
        .records(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1DomainsDomainRecordsTypeName<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1.domains>['records']>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1.domains>['records']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.domains>[0],
  params2: Parameters<ReturnType<typeof client.v1.domains>['records']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.domains>['records']>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.v1.domains>['records']>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1DomainsDomainRecordsTypeNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1.domains>['records']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1DomainsDomainRecordsTypeNameQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1DomainsDomainRecordsTypeName<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1.domains>['records']>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1.domains>['records']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.domains>[0],
  params2: Parameters<ReturnType<typeof client.v1.domains>['records']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.domains>['records']>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.v1.domains>['records']>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1DomainsDomainRecordsTypeNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1.domains>['records']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1DomainsDomainRecordsTypeNameQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV1DomainsDomainRecordsTypeNameMutationKey() {
  return ['v1', '/v1/domains/{domain}/records/{type}/{name}', 'PUT'] as const
}

export function getPutV1DomainsDomainRecordsTypeNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1.domains>['records']>>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.domains>[0],
  params2: Parameters<ReturnType<typeof client.v1.domains>['records']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.domains>['records']>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1.domains>['records']>>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.v1.domains>['records']>>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.v1.domains>['records']>>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1DomainsDomainRecordsTypeNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .domains(params)
        .records(params2)(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1DomainsDomainRecordsTypeName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1.domains>['records']>>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.domains>[0],
  params2: Parameters<ReturnType<typeof client.v1.domains>['records']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.domains>['records']>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.v1.domains>['records']>>['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.v1.domains>['records']>>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.v1.domains>['records']>>['put']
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
  const mutationDefaults = getPutV1DomainsDomainRecordsTypeNameMutationOptions<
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

export function getDeleteV1DomainsDomainRecordsTypeNameMutationKey() {
  return ['v1', '/v1/domains/{domain}/records/{type}/{name}', 'DELETE'] as const
}

export function getDeleteV1DomainsDomainRecordsTypeNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1.domains>['records']>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.domains>[0],
  params2: Parameters<ReturnType<typeof client.v1.domains>['records']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.domains>['records']>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.v1.domains>['records']>>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.v1.domains>['records']>>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.v1.domains>['records']>>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1DomainsDomainRecordsTypeNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .domains(params)
        .records(params2)(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1DomainsDomainRecordsTypeName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1.domains>['records']>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.domains>[0],
  params2: Parameters<ReturnType<typeof client.v1.domains>['records']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.domains>['records']>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.v1.domains>['records']>>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.v1.domains>['records']>>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.v1.domains>['records']>>['delete']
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
  const mutationDefaults = getDeleteV1DomainsDomainRecordsTypeNameMutationOptions<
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

export function getPostV1DomainsDomainRenewMutationKey() {
  return ['v1', '/v1/domains/{domain}/renew', 'POST'] as const
}

export function getPostV1DomainsDomainRenewMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.domains>['renew']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.domains>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.domains>['renew']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.domains>['renew']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.domains>['renew']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1DomainsDomainRenewMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.domains(params).renew.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1DomainsDomainRenew<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.domains>['renew']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.domains>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.domains>['renew']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.domains>['renew']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.domains>['renew']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1DomainsDomainRenewMutationOptions<TError, TOnMutateResult>(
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

export function getPostV1DomainsDomainTransferMutationKey() {
  return ['v1', '/v1/domains/{domain}/transfer', 'POST'] as const
}

export function getPostV1DomainsDomainTransferMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.domains>['transfer']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.domains>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.domains>['transfer']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.domains>['transfer']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.domains>['transfer']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1DomainsDomainTransferMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.domains(params).transfer.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1DomainsDomainTransfer<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.domains>['transfer']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.domains>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.domains>['transfer']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.domains>['transfer']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.domains>['transfer']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1DomainsDomainTransferMutationOptions<TError, TOnMutateResult>(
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

export function getPostV1DomainsDomainVerifyRegistrantEmailMutationKey() {
  return ['v1', '/v1/domains/{domain}/verifyRegistrantEmail', 'POST'] as const
}

export function getPostV1DomainsDomainVerifyRegistrantEmailMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.domains>['verifyRegistrantEmail']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.domains>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.domains>['verifyRegistrantEmail']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.domains>['verifyRegistrantEmail']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.domains>['verifyRegistrantEmail']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1DomainsDomainVerifyRegistrantEmailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .domains(params)
        .verifyRegistrantEmail.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1DomainsDomainVerifyRegistrantEmail<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.domains>['verifyRegistrantEmail']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.domains>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.domains>['verifyRegistrantEmail']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.v1.domains>['verifyRegistrantEmail']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v1.domains>['verifyRegistrantEmail']['post']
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
  const mutationDefaults = getPostV1DomainsDomainVerifyRegistrantEmailMutationOptions<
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

export function getV2CustomersCustomerIdDomainsForwardsFqdnQueryKey(
  params: Parameters<typeof client.v2.customers>[0],
  params2: Parameters<ReturnType<typeof client.v2.customers>['domains']['forwards']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2.customers>['domains']['forwards']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/customers/{customerId}/domains/forwards/{fqdn}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getV2CustomersCustomerIdDomainsForwardsFqdnQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['domains']['forwards']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['domains']['forwards']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customers>[0],
  params2: Parameters<ReturnType<typeof client.v2.customers>['domains']['forwards']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2.customers>['domains']['forwards']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['domains']['forwards']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2CustomersCustomerIdDomainsForwardsFqdnQueryKey>
  >({
    queryKey: getV2CustomersCustomerIdDomainsForwardsFqdnQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .customers(params)
        .domains.forwards(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2CustomersCustomerIdDomainsForwardsFqdn<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['domains']['forwards']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['domains']['forwards']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customers>[0],
  params2: Parameters<ReturnType<typeof client.v2.customers>['domains']['forwards']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.customers>['domains']['forwards']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CustomersCustomerIdDomainsForwardsFqdnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.customers>['domains']['forwards']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2CustomersCustomerIdDomainsForwardsFqdnQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2CustomersCustomerIdDomainsForwardsFqdn<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['domains']['forwards']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['domains']['forwards']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customers>[0],
  params2: Parameters<ReturnType<typeof client.v2.customers>['domains']['forwards']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.customers>['domains']['forwards']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CustomersCustomerIdDomainsForwardsFqdnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.customers>['domains']['forwards']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2CustomersCustomerIdDomainsForwardsFqdnQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV2CustomersCustomerIdDomainsForwardsFqdnMutationKey() {
  return ['v2', '/v2/customers/{customerId}/domains/forwards/{fqdn}', 'PUT'] as const
}

export function getPutV2CustomersCustomerIdDomainsForwardsFqdnMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['domains']['forwards']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.customers>[0],
  params2: Parameters<ReturnType<typeof client.v2.customers>['domains']['forwards']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['domains']['forwards']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v2.customers>['domains']['forwards']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v2.customers>['domains']['forwards']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2CustomersCustomerIdDomainsForwardsFqdnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .customers(params)
        .domains.forwards(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2CustomersCustomerIdDomainsForwardsFqdn<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['domains']['forwards']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.customers>[0],
  params2: Parameters<ReturnType<typeof client.v2.customers>['domains']['forwards']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.customers>['domains']['forwards']>['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.v2.customers>['domains']['forwards']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v2.customers>['domains']['forwards']>['put']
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
  const mutationDefaults = getPutV2CustomersCustomerIdDomainsForwardsFqdnMutationOptions<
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

export function getPostV2CustomersCustomerIdDomainsForwardsFqdnMutationKey() {
  return ['v2', '/v2/customers/{customerId}/domains/forwards/{fqdn}', 'POST'] as const
}

export function getPostV2CustomersCustomerIdDomainsForwardsFqdnMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['domains']['forwards']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.customers>[0],
  params2: Parameters<ReturnType<typeof client.v2.customers>['domains']['forwards']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.customers>['domains']['forwards']>['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v2.customers>['domains']['forwards']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v2.customers>['domains']['forwards']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2CustomersCustomerIdDomainsForwardsFqdnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .customers(params)
        .domains.forwards(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2CustomersCustomerIdDomainsForwardsFqdn<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['domains']['forwards']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.customers>[0],
  params2: Parameters<ReturnType<typeof client.v2.customers>['domains']['forwards']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.customers>['domains']['forwards']>['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.v2.customers>['domains']['forwards']>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v2.customers>['domains']['forwards']>['post']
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
  const mutationDefaults = getPostV2CustomersCustomerIdDomainsForwardsFqdnMutationOptions<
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

export function getDeleteV2CustomersCustomerIdDomainsForwardsFqdnMutationKey() {
  return ['v2', '/v2/customers/{customerId}/domains/forwards/{fqdn}', 'DELETE'] as const
}

export function getDeleteV2CustomersCustomerIdDomainsForwardsFqdnMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.customers>['domains']['forwards']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.customers>[0],
  params2: Parameters<ReturnType<typeof client.v2.customers>['domains']['forwards']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.customers>['domains']['forwards']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v2.customers>['domains']['forwards']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v2.customers>['domains']['forwards']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2CustomersCustomerIdDomainsForwardsFqdnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .customers(params)
        .domains.forwards(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2CustomersCustomerIdDomainsForwardsFqdn<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.customers>['domains']['forwards']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.customers>[0],
  params2: Parameters<ReturnType<typeof client.v2.customers>['domains']['forwards']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.customers>['domains']['forwards']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.v2.customers>['domains']['forwards']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v2.customers>['domains']['forwards']>['delete']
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
  const mutationDefaults = getDeleteV2CustomersCustomerIdDomainsForwardsFqdnMutationOptions<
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

export function getV2CustomersCustomerIdDomainsNotificationsQueryKey(
  params: Parameters<typeof client.v2.customers>[0],
) {
  return ['v2', '/v2/customers/{customerId}/domains/notifications', params] as const
}

export function getV2CustomersCustomerIdDomainsNotificationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.customers>['domains']['notifications']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.customers>['domains']['notifications']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customers>[0],
  options?: Parameters<
    ReturnType<typeof client.v2.customers>['domains']['notifications']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v2.customers>['domains']['notifications']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2CustomersCustomerIdDomainsNotificationsQueryKey>
  >({
    queryKey: getV2CustomersCustomerIdDomainsNotificationsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .customers(params)
        .domains.notifications.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2CustomersCustomerIdDomainsNotifications<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.customers>['domains']['notifications']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.customers>['domains']['notifications']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.customers>['domains']['notifications']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CustomersCustomerIdDomainsNotificationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v2.customers>['domains']['notifications']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2CustomersCustomerIdDomainsNotificationsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2CustomersCustomerIdDomainsNotifications<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.customers>['domains']['notifications']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.customers>['domains']['notifications']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.customers>['domains']['notifications']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CustomersCustomerIdDomainsNotificationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v2.customers>['domains']['notifications']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2CustomersCustomerIdDomainsNotificationsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2CustomersCustomerIdDomainsNotificationsOptInQueryKey(
  params: Parameters<typeof client.v2.customers>[0],
) {
  return ['v2', '/v2/customers/{customerId}/domains/notifications/optIn', params] as const
}

export function getV2CustomersCustomerIdDomainsNotificationsOptInQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.customers>['domains']['notifications']['optIn']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.customers>['domains']['notifications']['optIn']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customers>[0],
  options?: Parameters<
    ReturnType<typeof client.v2.customers>['domains']['notifications']['optIn']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.v2.customers>['domains']['notifications']['optIn']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2CustomersCustomerIdDomainsNotificationsOptInQueryKey>
  >({
    queryKey: getV2CustomersCustomerIdDomainsNotificationsOptInQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .customers(params)
        .domains.notifications.optIn.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2CustomersCustomerIdDomainsNotificationsOptIn<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.customers>['domains']['notifications']['optIn']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.customers>['domains']['notifications']['optIn']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v2.customers>['domains']['notifications']['optIn']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CustomersCustomerIdDomainsNotificationsOptInQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v2.customers>['domains']['notifications']['optIn']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2CustomersCustomerIdDomainsNotificationsOptInQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2CustomersCustomerIdDomainsNotificationsOptIn<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.customers>['domains']['notifications']['optIn']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.customers>['domains']['notifications']['optIn']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v2.customers>['domains']['notifications']['optIn']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CustomersCustomerIdDomainsNotificationsOptInQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v2.customers>['domains']['notifications']['optIn']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2CustomersCustomerIdDomainsNotificationsOptInQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV2CustomersCustomerIdDomainsNotificationsOptInMutationKey() {
  return ['v2', '/v2/customers/{customerId}/domains/notifications/optIn', 'PUT'] as const
}

export function getPutV2CustomersCustomerIdDomainsNotificationsOptInMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.customers>['domains']['notifications']['optIn']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.customers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.v2.customers>['domains']['notifications']['optIn']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.v2.customers>['domains']['notifications']['optIn']['put']
      >[0]
      options: Parameters<
        ReturnType<typeof client.v2.customers>['domains']['notifications']['optIn']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2CustomersCustomerIdDomainsNotificationsOptInMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .customers(params)
        .domains.notifications.optIn.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2CustomersCustomerIdDomainsNotificationsOptIn<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.customers>['domains']['notifications']['optIn']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.customers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v2.customers>['domains']['notifications']['optIn']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.v2.customers>['domains']['notifications']['optIn']['put']
          >[0]
          options: Parameters<
            ReturnType<typeof client.v2.customers>['domains']['notifications']['optIn']['put']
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
  const mutationDefaults = getPutV2CustomersCustomerIdDomainsNotificationsOptInMutationOptions<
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

export function getV2CustomersCustomerIdDomainsNotificationsSchemasTypeQueryKey(
  params: Parameters<typeof client.v2.customers>[0],
  params2: Parameters<
    ReturnType<typeof client.v2.customers>['domains']['notifications']['schemas']
  >[0],
) {
  return [
    'v2',
    '/v2/customers/{customerId}/domains/notifications/schemas/{type}',
    params,
    params2,
  ] as const
}

export function getV2CustomersCustomerIdDomainsNotificationsSchemasTypeQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.customers>['domains']['notifications']['schemas']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.customers>['domains']['notifications']['schemas']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customers>[0],
  params2: Parameters<
    ReturnType<typeof client.v2.customers>['domains']['notifications']['schemas']
  >[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2.customers>['domains']['notifications']['schemas']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v2.customers>['domains']['notifications']['schemas']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2CustomersCustomerIdDomainsNotificationsSchemasTypeQueryKey>
  >({
    queryKey: getV2CustomersCustomerIdDomainsNotificationsSchemasTypeQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .customers(params)
        .domains.notifications.schemas(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2CustomersCustomerIdDomainsNotificationsSchemasType<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.customers>['domains']['notifications']['schemas']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.customers>['domains']['notifications']['schemas']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customers>[0],
  params2: Parameters<
    ReturnType<typeof client.v2.customers>['domains']['notifications']['schemas']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v2.customers>['domains']['notifications']['schemas']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CustomersCustomerIdDomainsNotificationsSchemasTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v2.customers>['domains']['notifications']['schemas']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2CustomersCustomerIdDomainsNotificationsSchemasTypeQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2CustomersCustomerIdDomainsNotificationsSchemasType<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.customers>['domains']['notifications']['schemas']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.customers>['domains']['notifications']['schemas']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customers>[0],
  params2: Parameters<
    ReturnType<typeof client.v2.customers>['domains']['notifications']['schemas']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v2.customers>['domains']['notifications']['schemas']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CustomersCustomerIdDomainsNotificationsSchemasTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v2.customers>['domains']['notifications']['schemas']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2CustomersCustomerIdDomainsNotificationsSchemasTypeQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2CustomersCustomerIdDomainsNotificationsNotificationIdAcknowledgeMutationKey() {
  return [
    'v2',
    '/v2/customers/{customerId}/domains/notifications/{notificationId}/acknowledge',
    'POST',
  ] as const
}

export function getPostV2CustomersCustomerIdDomainsNotificationsNotificationIdAcknowledgeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.customers>['domains']['notifications']
        >['acknowledge']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.customers>[0],
  params2: Parameters<ReturnType<typeof client.v2.customers>['domains']['notifications']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v2.customers>['domains']['notifications']
          >['acknowledge']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<typeof client.v2.customers>['domains']['notifications']
        >['acknowledge']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.v2.customers>['domains']['notifications']
        >['acknowledge']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostV2CustomersCustomerIdDomainsNotificationsNotificationIdAcknowledgeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .customers(params)
        .domains.notifications(params2)
        .acknowledge.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2CustomersCustomerIdDomainsNotificationsNotificationIdAcknowledge<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.customers>['domains']['notifications']
        >['acknowledge']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.customers>[0],
  params2: Parameters<ReturnType<typeof client.v2.customers>['domains']['notifications']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v2.customers>['domains']['notifications']
              >['acknowledge']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<typeof client.v2.customers>['domains']['notifications']
            >['acknowledge']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.v2.customers>['domains']['notifications']
            >['acknowledge']['post']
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
  const mutationDefaults =
    getPostV2CustomersCustomerIdDomainsNotificationsNotificationIdAcknowledgeMutationOptions<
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

export function getV2CustomersCustomerIdDomainsDomainQueryKey(
  params: Parameters<typeof client.v2.customers>[0],
  params2: Parameters<ReturnType<typeof client.v2.customers>['domains']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v2.customers>['domains']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/customers/{customerId}/domains/{domain}', params, params2, keyArgs] as const
}

export function getV2CustomersCustomerIdDomainsDomainQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['domains']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['domains']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customers>[0],
  params2: Parameters<ReturnType<typeof client.v2.customers>['domains']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v2.customers>['domains']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['domains']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2CustomersCustomerIdDomainsDomainQueryKey>
  >({
    queryKey: getV2CustomersCustomerIdDomainsDomainQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .customers(params)
        .domains(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2CustomersCustomerIdDomainsDomain<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['domains']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['domains']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customers>[0],
  params2: Parameters<ReturnType<typeof client.v2.customers>['domains']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['domains']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CustomersCustomerIdDomainsDomainQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v2.customers>['domains']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2CustomersCustomerIdDomainsDomainQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2CustomersCustomerIdDomainsDomain<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['domains']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['domains']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customers>[0],
  params2: Parameters<ReturnType<typeof client.v2.customers>['domains']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['domains']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CustomersCustomerIdDomainsDomainQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v2.customers>['domains']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2CustomersCustomerIdDomainsDomainQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2CustomersCustomerIdDomainsDomainActionsQueryKey(
  params: Parameters<typeof client.v2.customers>[0],
  params2: Parameters<ReturnType<typeof client.v2.customers>['domains']>[0],
) {
  return ['v2', '/v2/customers/{customerId}/domains/{domain}/actions', params, params2] as const
}

export function getV2CustomersCustomerIdDomainsDomainActionsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['domains']>['actions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['domains']>['actions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customers>[0],
  params2: Parameters<ReturnType<typeof client.v2.customers>['domains']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2.customers>['domains']>['actions']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['domains']>['actions']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2CustomersCustomerIdDomainsDomainActionsQueryKey>
  >({
    queryKey: getV2CustomersCustomerIdDomainsDomainActionsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .customers(params)
        .domains(params2)
        .actions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2CustomersCustomerIdDomainsDomainActions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['domains']>['actions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['domains']>['actions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customers>[0],
  params2: Parameters<ReturnType<typeof client.v2.customers>['domains']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.customers>['domains']>['actions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CustomersCustomerIdDomainsDomainActionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.customers>['domains']>['actions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2CustomersCustomerIdDomainsDomainActionsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2CustomersCustomerIdDomainsDomainActions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['domains']>['actions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['domains']>['actions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customers>[0],
  params2: Parameters<ReturnType<typeof client.v2.customers>['domains']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.customers>['domains']>['actions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CustomersCustomerIdDomainsDomainActionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.customers>['domains']>['actions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2CustomersCustomerIdDomainsDomainActionsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2CustomersCustomerIdDomainsDomainActionsTypeQueryKey(
  params: Parameters<typeof client.v2.customers>[0],
  params2: Parameters<ReturnType<typeof client.v2.customers>['domains']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v2.customers>['domains']>['actions']>[0],
) {
  return [
    'v2',
    '/v2/customers/{customerId}/domains/{domain}/actions/{type}',
    params,
    params2,
    params3,
  ] as const
}

export function getV2CustomersCustomerIdDomainsDomainActionsTypeQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['domains']>['actions']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['domains']>['actions']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customers>[0],
  params2: Parameters<ReturnType<typeof client.v2.customers>['domains']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v2.customers>['domains']>['actions']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['domains']>['actions']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.customers>['domains']>['actions']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2CustomersCustomerIdDomainsDomainActionsTypeQueryKey>
  >({
    queryKey: getV2CustomersCustomerIdDomainsDomainActionsTypeQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .customers(params)
        .domains(params2)
        .actions(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2CustomersCustomerIdDomainsDomainActionsType<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['domains']>['actions']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['domains']>['actions']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customers>[0],
  params2: Parameters<ReturnType<typeof client.v2.customers>['domains']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v2.customers>['domains']>['actions']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v2.customers>['domains']>['actions']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CustomersCustomerIdDomainsDomainActionsTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['domains']>['actions']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2CustomersCustomerIdDomainsDomainActionsTypeQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2CustomersCustomerIdDomainsDomainActionsType<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['domains']>['actions']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['domains']>['actions']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customers>[0],
  params2: Parameters<ReturnType<typeof client.v2.customers>['domains']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v2.customers>['domains']>['actions']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v2.customers>['domains']>['actions']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CustomersCustomerIdDomainsDomainActionsTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['domains']>['actions']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2CustomersCustomerIdDomainsDomainActionsTypeQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV2CustomersCustomerIdDomainsDomainActionsTypeMutationKey() {
  return ['v2', '/v2/customers/{customerId}/domains/{domain}/actions/{type}', 'DELETE'] as const
}

export function getDeleteV2CustomersCustomerIdDomainsDomainActionsTypeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.customers>['domains']>['actions']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.customers>[0],
  params2: Parameters<ReturnType<typeof client.v2.customers>['domains']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v2.customers>['domains']>['actions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.customers>['domains']>['actions']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.customers>['domains']>['actions']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.customers>['domains']>['actions']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2CustomersCustomerIdDomainsDomainActionsTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .customers(params)
        .domains(params2)
        .actions(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2CustomersCustomerIdDomainsDomainActionsType<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.customers>['domains']>['actions']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.customers>[0],
  params2: Parameters<ReturnType<typeof client.v2.customers>['domains']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v2.customers>['domains']>['actions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v2.customers>['domains']>['actions']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.customers>['domains']>['actions']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.customers>['domains']>['actions']
            >['delete']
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
  const mutationDefaults = getDeleteV2CustomersCustomerIdDomainsDomainActionsTypeMutationOptions<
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

export function getPostV2CustomersCustomerIdDomainsDomainRedeemMutationKey() {
  return ['v2', '/v2/customers/{customerId}/domains/{domain}/redeem', 'POST'] as const
}

export function getPostV2CustomersCustomerIdDomainsDomainRedeemMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['domains']>['redeem']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.customers>[0],
  params2: Parameters<ReturnType<typeof client.v2.customers>['domains']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['domains']>['redeem']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v2.customers>['domains']>['redeem']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v2.customers>['domains']>['redeem']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2CustomersCustomerIdDomainsDomainRedeemMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .customers(params)
        .domains(params2)
        .redeem.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2CustomersCustomerIdDomainsDomainRedeem<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['domains']>['redeem']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.customers>[0],
  params2: Parameters<ReturnType<typeof client.v2.customers>['domains']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.customers>['domains']>['redeem']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.v2.customers>['domains']>['redeem']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v2.customers>['domains']>['redeem']['post']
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
  const mutationDefaults = getPostV2CustomersCustomerIdDomainsDomainRedeemMutationOptions<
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

export function getPostV2CustomersCustomerIdDomainsDomainTransferOutMutationKey() {
  return ['v2', '/v2/customers/{customerId}/domains/{domain}/transferOut', 'POST'] as const
}

export function getPostV2CustomersCustomerIdDomainsDomainTransferOutMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.customers>['domains']>['transferOut']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.customers>[0],
  params2: Parameters<ReturnType<typeof client.v2.customers>['domains']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.customers>['domains']>['transferOut']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v2.customers>['domains']>['transferOut']['post']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.v2.customers>['domains']>['transferOut']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2CustomersCustomerIdDomainsDomainTransferOutMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .customers(params)
        .domains(params2)
        .transferOut.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2CustomersCustomerIdDomainsDomainTransferOut<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.customers>['domains']>['transferOut']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.customers>[0],
  params2: Parameters<ReturnType<typeof client.v2.customers>['domains']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.customers>['domains']>['transferOut']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.v2.customers>['domains']>['transferOut']['post']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client.v2.customers>['domains']>['transferOut']['post']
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
  const mutationDefaults = getPostV2CustomersCustomerIdDomainsDomainTransferOutMutationOptions<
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

export function getV2DomainsMaintenancesQueryKey(
  options?: Parameters<typeof client.v2.domains.maintenances.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/domains/maintenances', keyArgs] as const
}

export function getV2DomainsMaintenancesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.domains.maintenances.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.domains.maintenances.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.domains.maintenances.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.domains.maintenances.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2DomainsMaintenancesQueryKey>
  >({
    queryKey: getV2DomainsMaintenancesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.domains.maintenances.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2DomainsMaintenances<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.domains.maintenances.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.domains.maintenances.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.domains.maintenances.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2DomainsMaintenancesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.domains.maintenances.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2DomainsMaintenancesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2DomainsMaintenances<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.domains.maintenances.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.domains.maintenances.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.domains.maintenances.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2DomainsMaintenancesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.domains.maintenances.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2DomainsMaintenancesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2DomainsMaintenancesMaintenanceIdQueryKey(
  params: Parameters<typeof client.v2.domains.maintenances>[0],
) {
  return ['v2', '/v2/domains/maintenances/{maintenanceId}', params] as const
}

export function getV2DomainsMaintenancesMaintenanceIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.domains.maintenances>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.domains.maintenances>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.domains.maintenances>[0],
  options?: Parameters<ReturnType<typeof client.v2.domains.maintenances>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.domains.maintenances>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2DomainsMaintenancesMaintenanceIdQueryKey>
  >({
    queryKey: getV2DomainsMaintenancesMaintenanceIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.domains
        .maintenances(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2DomainsMaintenancesMaintenanceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.domains.maintenances>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.domains.maintenances>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.domains.maintenances>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.domains.maintenances>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2DomainsMaintenancesMaintenanceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.domains.maintenances>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2DomainsMaintenancesMaintenanceIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2DomainsMaintenancesMaintenanceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.domains.maintenances>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.domains.maintenances>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.domains.maintenances>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.domains.maintenances>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2DomainsMaintenancesMaintenanceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.domains.maintenances>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2DomainsMaintenancesMaintenanceIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}
