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

export function getDynamicOffersKey() {
  return ['dynamicOffers'] as const
}

export function getGrantAccountsKey() {
  return ['grantAccounts'] as const
}

export function getGrantOffersKey() {
  return ['grantOffers'] as const
}

export function getGrantsKey() {
  return ['grants'] as const
}

export function getDynamicOffersQueryKey(options: Parameters<typeof client.dynamicOffers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dynamicOffers', '/dynamicOffers', keyArgs] as const
}

export function getDynamicOffersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.dynamicOffers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dynamicOffers.get>>['error'], null>,
>(options: Parameters<typeof client.dynamicOffers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.dynamicOffers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDynamicOffersQueryKey>
  >({
    queryKey: getDynamicOffersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.dynamicOffers.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDynamicOffers<
  TData = Extract<Awaited<ReturnType<typeof client.dynamicOffers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dynamicOffers.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.dynamicOffers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDynamicOffersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.dynamicOffers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getDynamicOffersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDynamicOffers<
  TData = Extract<Awaited<ReturnType<typeof client.dynamicOffers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dynamicOffers.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.dynamicOffers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDynamicOffersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.dynamicOffers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getDynamicOffersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostDynamicOffersIdCalculateMutationKey() {
  return ['dynamicOffers', '/dynamicOffers/{id}/calculate', 'POST'] as const
}

export function getPostDynamicOffersIdCalculateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dynamicOffers>['calculate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.dynamicOffers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.dynamicOffers>['calculate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.dynamicOffers>['calculate']['post']>[0]
      options?: Parameters<ReturnType<typeof client.dynamicOffers>['calculate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDynamicOffersIdCalculateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dynamicOffers(params).calculate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDynamicOffersIdCalculate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dynamicOffers>['calculate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dynamicOffers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dynamicOffers>['calculate']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.dynamicOffers>['calculate']['post']>[0]
          options?: Parameters<ReturnType<typeof client.dynamicOffers>['calculate']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDynamicOffersIdCalculateMutationOptions<TError, TOnMutateResult>(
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

export function getPostDynamicOffersIdGrantOfferMutationKey() {
  return ['dynamicOffers', '/dynamicOffers/{id}/grantOffer', 'POST'] as const
}

export function getPostDynamicOffersIdGrantOfferMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dynamicOffers>['grantOffer']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.dynamicOffers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.dynamicOffers>['grantOffer']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.dynamicOffers>['grantOffer']['post']>[0]
      options?: Parameters<ReturnType<typeof client.dynamicOffers>['grantOffer']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDynamicOffersIdGrantOfferMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dynamicOffers(params).grantOffer.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDynamicOffersIdGrantOffer<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dynamicOffers>['grantOffer']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.dynamicOffers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.dynamicOffers>['grantOffer']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.dynamicOffers>['grantOffer']['post']>[0]
          options?: Parameters<ReturnType<typeof client.dynamicOffers>['grantOffer']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDynamicOffersIdGrantOfferMutationOptions<TError, TOnMutateResult>(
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

export function getGrantAccountsIdQueryKey(params: Parameters<typeof client.grantAccounts>[0]) {
  return ['grantAccounts', '/grantAccounts/{id}', params] as const
}

export function getGrantAccountsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.grantAccounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.grantAccounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.grantAccounts>[0],
  options?: Parameters<ReturnType<typeof client.grantAccounts>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.grantAccounts>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGrantAccountsIdQueryKey>
  >({
    queryKey: getGrantAccountsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .grantAccounts(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useGrantAccountsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.grantAccounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.grantAccounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.grantAccounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.grantAccounts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGrantAccountsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.grantAccounts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getGrantAccountsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGrantAccountsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.grantAccounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.grantAccounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.grantAccounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.grantAccounts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGrantAccountsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.grantAccounts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getGrantAccountsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getGrantOffersQueryKey(options: Parameters<typeof client.grantOffers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['grantOffers', '/grantOffers', keyArgs] as const
}

export function getGrantOffersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.grantOffers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.grantOffers.get>>['error'], null>,
>(options: Parameters<typeof client.grantOffers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.grantOffers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGrantOffersQueryKey>
  >({
    queryKey: getGrantOffersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.grantOffers.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useGrantOffers<
  TData = Extract<Awaited<ReturnType<typeof client.grantOffers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.grantOffers.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.grantOffers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGrantOffersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.grantOffers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getGrantOffersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGrantOffers<
  TData = Extract<Awaited<ReturnType<typeof client.grantOffers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.grantOffers.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.grantOffers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGrantOffersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.grantOffers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getGrantOffersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getGrantOffersIdQueryKey(params: Parameters<typeof client.grantOffers>[0]) {
  return ['grantOffers', '/grantOffers/{id}', params] as const
}

export function getGrantOffersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.grantOffers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.grantOffers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.grantOffers>[0],
  options?: Parameters<ReturnType<typeof client.grantOffers>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.grantOffers>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGrantOffersIdQueryKey>
  >({
    queryKey: getGrantOffersIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .grantOffers(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useGrantOffersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.grantOffers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.grantOffers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.grantOffers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.grantOffers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGrantOffersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.grantOffers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getGrantOffersIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGrantOffersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.grantOffers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.grantOffers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.grantOffers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.grantOffers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGrantOffersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.grantOffers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getGrantOffersIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getGrantsQueryKey(options: Parameters<typeof client.grants.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['grants', '/grants', keyArgs] as const
}

export function getGrantsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.grants.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.grants.get>>['error'], null>,
>(options: Parameters<typeof client.grants.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.grants.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGrantsQueryKey>
  >({
    queryKey: getGrantsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.grants.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useGrants<
  TData = Extract<Awaited<ReturnType<typeof client.grants.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.grants.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.grants.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGrantsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.grants.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getGrantsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGrants<
  TData = Extract<Awaited<ReturnType<typeof client.grants.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.grants.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.grants.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGrantsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.grants.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getGrantsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostGrantsMutationKey() {
  return ['grants', '/grants', 'POST'] as const
}

export function getPostGrantsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.grants.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.grants.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.grants.post>[0]
      options?: Parameters<typeof client.grants.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGrantsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.grants.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGrants<
  TError = Exclude<Awaited<ReturnType<typeof client.grants.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.grants.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.grants.post>[0]
          options?: Parameters<typeof client.grants.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostGrantsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getGrantsGrantIdQueryKey(params: Parameters<typeof client.grants>[0]) {
  return ['grants', '/grants/{grantId}', params] as const
}

export function getGrantsGrantIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.grants>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.grants>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.grants>[0],
  options?: Parameters<ReturnType<typeof client.grants>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.grants>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGrantsGrantIdQueryKey>
  >({
    queryKey: getGrantsGrantIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .grants(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useGrantsGrantId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.grants>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.grants>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.grants>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.grants>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGrantsGrantIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.grants>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getGrantsGrantIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGrantsGrantId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.grants>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.grants>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.grants>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.grants>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGrantsGrantIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.grants>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getGrantsGrantIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getGrantsGrantIdDisbursementsQueryKey(params: Parameters<typeof client.grants>[0]) {
  return ['grants', '/grants/{grantId}/disbursements', params] as const
}

export function getGrantsGrantIdDisbursementsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.grants>['disbursements']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.grants>['disbursements']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.grants>[0],
  options?: Parameters<ReturnType<typeof client.grants>['disbursements']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.grants>['disbursements']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGrantsGrantIdDisbursementsQueryKey>
  >({
    queryKey: getGrantsGrantIdDisbursementsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .grants(params)
        .disbursements.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useGrantsGrantIdDisbursements<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.grants>['disbursements']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.grants>['disbursements']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.grants>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.grants>['disbursements']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGrantsGrantIdDisbursementsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.grants>['disbursements']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getGrantsGrantIdDisbursementsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGrantsGrantIdDisbursements<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.grants>['disbursements']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.grants>['disbursements']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.grants>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.grants>['disbursements']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGrantsGrantIdDisbursementsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.grants>['disbursements']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getGrantsGrantIdDisbursementsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getGrantsGrantIdDisbursementsDisbursementIdQueryKey(
  params: Parameters<typeof client.grants>[0],
  params2: Parameters<ReturnType<typeof client.grants>['disbursements']>[0],
) {
  return ['grants', '/grants/{grantId}/disbursements/{disbursementId}', params, params2] as const
}

export function getGrantsGrantIdDisbursementsDisbursementIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.grants>['disbursements']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.grants>['disbursements']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.grants>[0],
  params2: Parameters<ReturnType<typeof client.grants>['disbursements']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.grants>['disbursements']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.grants>['disbursements']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGrantsGrantIdDisbursementsDisbursementIdQueryKey>
  >({
    queryKey: getGrantsGrantIdDisbursementsDisbursementIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .grants(params)
        .disbursements(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useGrantsGrantIdDisbursementsDisbursementId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.grants>['disbursements']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.grants>['disbursements']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.grants>[0],
  params2: Parameters<ReturnType<typeof client.grants>['disbursements']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.grants>['disbursements']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGrantsGrantIdDisbursementsDisbursementIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.grants>['disbursements']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getGrantsGrantIdDisbursementsDisbursementIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseGrantsGrantIdDisbursementsDisbursementId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.grants>['disbursements']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.grants>['disbursements']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.grants>[0],
  params2: Parameters<ReturnType<typeof client.grants>['disbursements']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.grants>['disbursements']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGrantsGrantIdDisbursementsDisbursementIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.grants>['disbursements']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getGrantsGrantIdDisbursementsDisbursementIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchGrantsGrantIdDisbursementsDisbursementIdMutationKey() {
  return ['grants', '/grants/{grantId}/disbursements/{disbursementId}', 'PATCH'] as const
}

export function getPatchGrantsGrantIdDisbursementsDisbursementIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.grants>['disbursements']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.grants>[0],
  params2: Parameters<ReturnType<typeof client.grants>['disbursements']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.grants>['disbursements']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.grants>['disbursements']>['patch']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.grants>['disbursements']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchGrantsGrantIdDisbursementsDisbursementIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .grants(params)
        .disbursements(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchGrantsGrantIdDisbursementsDisbursementId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.grants>['disbursements']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.grants>[0],
  params2: Parameters<ReturnType<typeof client.grants>['disbursements']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.grants>['disbursements']>['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.grants>['disbursements']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.grants>['disbursements']>['patch']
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
  const mutationDefaults = getPatchGrantsGrantIdDisbursementsDisbursementIdMutationOptions<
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
