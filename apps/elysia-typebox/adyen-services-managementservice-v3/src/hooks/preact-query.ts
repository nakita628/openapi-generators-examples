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

export function getCompaniesKey() {
  return ['companies'] as const
}

export function getMeKey() {
  return ['me'] as const
}

export function getMerchantsKey() {
  return ['merchants'] as const
}

export function getStoresKey() {
  return ['stores'] as const
}

export function getTerminalsKey() {
  return ['terminals'] as const
}

export function getCompaniesQueryKey(options?: Parameters<typeof client.companies.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['companies', '/companies', keyArgs] as const
}

export function getCompaniesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.companies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.companies.get>>['error'], null>,
>(options?: Parameters<typeof client.companies.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.companies.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCompaniesQueryKey>
  >({
    queryKey: getCompaniesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.companies.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCompanies<
  TData = Extract<Awaited<ReturnType<typeof client.companies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.companies.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.companies.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCompaniesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.companies.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCompaniesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCompanies<
  TData = Extract<Awaited<ReturnType<typeof client.companies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.companies.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.companies.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCompaniesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.companies.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCompaniesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCompaniesCompanyIdQueryKey(params: Parameters<typeof client.companies>[0]) {
  return ['companies', '/companies/{companyId}', params] as const
}

export function getCompaniesCompanyIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.companies>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.companies>[0],
  options?: Parameters<ReturnType<typeof client.companies>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.companies>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCompaniesCompanyIdQueryKey>
  >({
    queryKey: getCompaniesCompanyIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCompaniesCompanyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.companies>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.companies>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCompaniesCompanyIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.companies>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCompaniesCompanyIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCompaniesCompanyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.companies>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.companies>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCompaniesCompanyIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.companies>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCompaniesCompanyIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCompaniesCompanyIdAndroidAppsQueryKey(
  params: Parameters<typeof client.companies>[0],
  options?: Parameters<ReturnType<typeof client.companies>['androidApps']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['companies', '/companies/{companyId}/androidApps', params, keyArgs] as const
}

export function getCompaniesCompanyIdAndroidAppsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['androidApps']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['androidApps']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: Parameters<ReturnType<typeof client.companies>['androidApps']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.companies>['androidApps']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCompaniesCompanyIdAndroidAppsQueryKey>
  >({
    queryKey: getCompaniesCompanyIdAndroidAppsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .androidApps.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCompaniesCompanyIdAndroidApps<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['androidApps']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['androidApps']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.companies>['androidApps']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCompaniesCompanyIdAndroidAppsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.companies>['androidApps']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCompaniesCompanyIdAndroidAppsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCompaniesCompanyIdAndroidApps<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['androidApps']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['androidApps']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.companies>['androidApps']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCompaniesCompanyIdAndroidAppsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.companies>['androidApps']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCompaniesCompanyIdAndroidAppsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostCompaniesCompanyIdAndroidAppsMutationKey() {
  return ['companies', '/companies/{companyId}/androidApps', 'POST'] as const
}

export function getPostCompaniesCompanyIdAndroidAppsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['androidApps']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.companies>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.companies>['androidApps']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.companies>['androidApps']['post']>[0]
      options?: Parameters<ReturnType<typeof client.companies>['androidApps']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCompaniesCompanyIdAndroidAppsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.companies(params).androidApps.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCompaniesCompanyIdAndroidApps<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['androidApps']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.companies>['androidApps']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.companies>['androidApps']['post']>[0]
          options?: Parameters<ReturnType<typeof client.companies>['androidApps']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCompaniesCompanyIdAndroidAppsMutationOptions<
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

export function getCompaniesCompanyIdAndroidAppsIdQueryKey(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['androidApps']>[0],
) {
  return ['companies', '/companies/{companyId}/androidApps/{id}', params, params2] as const
}

export function getCompaniesCompanyIdAndroidAppsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.companies>['androidApps']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.companies>['androidApps']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['androidApps']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.companies>['androidApps']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.companies>['androidApps']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCompaniesCompanyIdAndroidAppsIdQueryKey>
  >({
    queryKey: getCompaniesCompanyIdAndroidAppsIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .androidApps(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCompaniesCompanyIdAndroidAppsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.companies>['androidApps']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.companies>['androidApps']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['androidApps']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.companies>['androidApps']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCompaniesCompanyIdAndroidAppsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.companies>['androidApps']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCompaniesCompanyIdAndroidAppsIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCompaniesCompanyIdAndroidAppsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.companies>['androidApps']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.companies>['androidApps']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['androidApps']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.companies>['androidApps']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCompaniesCompanyIdAndroidAppsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.companies>['androidApps']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCompaniesCompanyIdAndroidAppsIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchCompaniesCompanyIdAndroidAppsIdMutationKey() {
  return ['companies', '/companies/{companyId}/androidApps/{id}', 'PATCH'] as const
}

export function getPatchCompaniesCompanyIdAndroidAppsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.companies>['androidApps']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['androidApps']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.companies>['androidApps']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.companies>['androidApps']>['patch']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.companies>['androidApps']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchCompaniesCompanyIdAndroidAppsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .companies(params)
        .androidApps(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchCompaniesCompanyIdAndroidAppsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.companies>['androidApps']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['androidApps']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.companies>['androidApps']>['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.companies>['androidApps']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.companies>['androidApps']>['patch']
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
  const mutationDefaults = getPatchCompaniesCompanyIdAndroidAppsIdMutationOptions<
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

export function getCompaniesCompanyIdAndroidCertificatesQueryKey(
  params: Parameters<typeof client.companies>[0],
  options?: Parameters<ReturnType<typeof client.companies>['androidCertificates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['companies', '/companies/{companyId}/androidCertificates', params, keyArgs] as const
}

export function getCompaniesCompanyIdAndroidCertificatesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['androidCertificates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['androidCertificates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: Parameters<ReturnType<typeof client.companies>['androidCertificates']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.companies>['androidCertificates']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCompaniesCompanyIdAndroidCertificatesQueryKey>
  >({
    queryKey: getCompaniesCompanyIdAndroidCertificatesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .androidCertificates.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCompaniesCompanyIdAndroidCertificates<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['androidCertificates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['androidCertificates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.companies>['androidCertificates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCompaniesCompanyIdAndroidCertificatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.companies>['androidCertificates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCompaniesCompanyIdAndroidCertificatesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCompaniesCompanyIdAndroidCertificates<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['androidCertificates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['androidCertificates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.companies>['androidCertificates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCompaniesCompanyIdAndroidCertificatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.companies>['androidCertificates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCompaniesCompanyIdAndroidCertificatesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostCompaniesCompanyIdAndroidCertificatesMutationKey() {
  return ['companies', '/companies/{companyId}/androidCertificates', 'POST'] as const
}

export function getPostCompaniesCompanyIdAndroidCertificatesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.companies>['androidCertificates']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.companies>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.companies>['androidCertificates']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.companies>['androidCertificates']['post']>[0]
      options?: Parameters<ReturnType<typeof client.companies>['androidCertificates']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCompaniesCompanyIdAndroidCertificatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.companies(params).androidCertificates.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCompaniesCompanyIdAndroidCertificates<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.companies>['androidCertificates']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.companies>['androidCertificates']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.companies>['androidCertificates']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.companies>['androidCertificates']['post']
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
  const mutationDefaults = getPostCompaniesCompanyIdAndroidCertificatesMutationOptions<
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

export function getCompaniesCompanyIdApiCredentialsQueryKey(
  params: Parameters<typeof client.companies>[0],
  options?: Parameters<ReturnType<typeof client.companies>['apiCredentials']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['companies', '/companies/{companyId}/apiCredentials', params, keyArgs] as const
}

export function getCompaniesCompanyIdApiCredentialsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['apiCredentials']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['apiCredentials']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: Parameters<ReturnType<typeof client.companies>['apiCredentials']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.companies>['apiCredentials']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCompaniesCompanyIdApiCredentialsQueryKey>
  >({
    queryKey: getCompaniesCompanyIdApiCredentialsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .apiCredentials.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCompaniesCompanyIdApiCredentials<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['apiCredentials']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['apiCredentials']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.companies>['apiCredentials']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCompaniesCompanyIdApiCredentialsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.companies>['apiCredentials']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCompaniesCompanyIdApiCredentialsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCompaniesCompanyIdApiCredentials<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['apiCredentials']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['apiCredentials']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.companies>['apiCredentials']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCompaniesCompanyIdApiCredentialsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.companies>['apiCredentials']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCompaniesCompanyIdApiCredentialsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostCompaniesCompanyIdApiCredentialsMutationKey() {
  return ['companies', '/companies/{companyId}/apiCredentials', 'POST'] as const
}

export function getPostCompaniesCompanyIdApiCredentialsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['apiCredentials']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.companies>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.companies>['apiCredentials']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.companies>['apiCredentials']['post']>[0]
      options?: Parameters<ReturnType<typeof client.companies>['apiCredentials']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCompaniesCompanyIdApiCredentialsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.companies(params).apiCredentials.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCompaniesCompanyIdApiCredentials<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['apiCredentials']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.companies>['apiCredentials']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.companies>['apiCredentials']['post']>[0]
          options?: Parameters<ReturnType<typeof client.companies>['apiCredentials']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCompaniesCompanyIdApiCredentialsMutationOptions<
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

export function getCompaniesCompanyIdApiCredentialsApiCredentialIdQueryKey(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['apiCredentials']>[0],
) {
  return [
    'companies',
    '/companies/{companyId}/apiCredentials/{apiCredentialId}',
    params,
    params2,
  ] as const
}

export function getCompaniesCompanyIdApiCredentialsApiCredentialIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['apiCredentials']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCompaniesCompanyIdApiCredentialsApiCredentialIdQueryKey>
  >({
    queryKey: getCompaniesCompanyIdApiCredentialsApiCredentialIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .apiCredentials(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCompaniesCompanyIdApiCredentialsApiCredentialId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['apiCredentials']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCompaniesCompanyIdApiCredentialsApiCredentialIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCompaniesCompanyIdApiCredentialsApiCredentialIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCompaniesCompanyIdApiCredentialsApiCredentialId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['apiCredentials']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCompaniesCompanyIdApiCredentialsApiCredentialIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCompaniesCompanyIdApiCredentialsApiCredentialIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchCompaniesCompanyIdApiCredentialsApiCredentialIdMutationKey() {
  return ['companies', '/companies/{companyId}/apiCredentials/{apiCredentialId}', 'PATCH'] as const
}

export function getPatchCompaniesCompanyIdApiCredentialsApiCredentialIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['apiCredentials']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchCompaniesCompanyIdApiCredentialsApiCredentialIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .companies(params)
        .apiCredentials(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchCompaniesCompanyIdApiCredentialsApiCredentialId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['apiCredentials']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['patch']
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
  const mutationDefaults = getPatchCompaniesCompanyIdApiCredentialsApiCredentialIdMutationOptions<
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

export function getCompaniesCompanyIdApiCredentialsApiCredentialIdAllowedOriginsQueryKey(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['apiCredentials']>[0],
) {
  return [
    'companies',
    '/companies/{companyId}/apiCredentials/{apiCredentialId}/allowedOrigins',
    params,
    params2,
  ] as const
}

export function getCompaniesCompanyIdApiCredentialsApiCredentialIdAllowedOriginsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['allowedOrigins']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['allowedOrigins']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['apiCredentials']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['allowedOrigins']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['allowedOrigins']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCompaniesCompanyIdApiCredentialsApiCredentialIdAllowedOriginsQueryKey>
  >({
    queryKey: getCompaniesCompanyIdApiCredentialsApiCredentialIdAllowedOriginsQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .apiCredentials(params2)
        .allowedOrigins.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCompaniesCompanyIdApiCredentialsApiCredentialIdAllowedOrigins<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['allowedOrigins']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['allowedOrigins']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['apiCredentials']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.companies>['apiCredentials']
              >['allowedOrigins']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCompaniesCompanyIdApiCredentialsApiCredentialIdAllowedOriginsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['allowedOrigins']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCompaniesCompanyIdApiCredentialsApiCredentialIdAllowedOriginsQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCompaniesCompanyIdApiCredentialsApiCredentialIdAllowedOrigins<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['allowedOrigins']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['allowedOrigins']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['apiCredentials']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.companies>['apiCredentials']
              >['allowedOrigins']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCompaniesCompanyIdApiCredentialsApiCredentialIdAllowedOriginsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['allowedOrigins']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCompaniesCompanyIdApiCredentialsApiCredentialIdAllowedOriginsQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostCompaniesCompanyIdApiCredentialsApiCredentialIdAllowedOriginsMutationKey() {
  return [
    'companies',
    '/companies/{companyId}/apiCredentials/{apiCredentialId}/allowedOrigins',
    'POST',
  ] as const
}

export function getPostCompaniesCompanyIdApiCredentialsApiCredentialIdAllowedOriginsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['allowedOrigins']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['apiCredentials']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.companies>['apiCredentials']
          >['allowedOrigins']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['allowedOrigins']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['allowedOrigins']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCompaniesCompanyIdApiCredentialsApiCredentialIdAllowedOriginsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .companies(params)
        .apiCredentials(params2)
        .allowedOrigins.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCompaniesCompanyIdApiCredentialsApiCredentialIdAllowedOrigins<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['allowedOrigins']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['apiCredentials']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.companies>['apiCredentials']
              >['allowedOrigins']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.companies>['apiCredentials']
            >['allowedOrigins']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.companies>['apiCredentials']
            >['allowedOrigins']['post']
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
    getPostCompaniesCompanyIdApiCredentialsApiCredentialIdAllowedOriginsMutationOptions<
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

export function getCompaniesCompanyIdApiCredentialsApiCredentialIdAllowedOriginsOriginIdQueryKey(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['apiCredentials']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['allowedOrigins']
  >[0],
) {
  return [
    'companies',
    '/companies/{companyId}/apiCredentials/{apiCredentialId}/allowedOrigins/{originId}',
    params,
    params2,
    params3,
  ] as const
}

export function getCompaniesCompanyIdApiCredentialsApiCredentialIdAllowedOriginsOriginIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['allowedOrigins']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['allowedOrigins']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['apiCredentials']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['allowedOrigins']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['allowedOrigins']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['allowedOrigins']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getCompaniesCompanyIdApiCredentialsApiCredentialIdAllowedOriginsOriginIdQueryKey
    >
  >({
    queryKey: getCompaniesCompanyIdApiCredentialsApiCredentialIdAllowedOriginsOriginIdQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .apiCredentials(params2)
        .allowedOrigins(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCompaniesCompanyIdApiCredentialsApiCredentialIdAllowedOriginsOriginId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['allowedOrigins']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['allowedOrigins']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['apiCredentials']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['allowedOrigins']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['allowedOrigins']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getCompaniesCompanyIdApiCredentialsApiCredentialIdAllowedOriginsOriginIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['allowedOrigins']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCompaniesCompanyIdApiCredentialsApiCredentialIdAllowedOriginsOriginIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCompaniesCompanyIdApiCredentialsApiCredentialIdAllowedOriginsOriginId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['allowedOrigins']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['allowedOrigins']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['apiCredentials']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['allowedOrigins']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['allowedOrigins']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getCompaniesCompanyIdApiCredentialsApiCredentialIdAllowedOriginsOriginIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['allowedOrigins']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCompaniesCompanyIdApiCredentialsApiCredentialIdAllowedOriginsOriginIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteCompaniesCompanyIdApiCredentialsApiCredentialIdAllowedOriginsOriginIdMutationKey() {
  return [
    'companies',
    '/companies/{companyId}/apiCredentials/{apiCredentialId}/allowedOrigins/{originId}',
    'DELETE',
  ] as const
}

export function getDeleteCompaniesCompanyIdApiCredentialsApiCredentialIdAllowedOriginsOriginIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['allowedOrigins']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['apiCredentials']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['allowedOrigins']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['allowedOrigins']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['allowedOrigins']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['allowedOrigins']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteCompaniesCompanyIdApiCredentialsApiCredentialIdAllowedOriginsOriginIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .companies(params)
        .apiCredentials(params2)
        .allowedOrigins(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCompaniesCompanyIdApiCredentialsApiCredentialIdAllowedOriginsOriginId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['allowedOrigins']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['apiCredentials']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['allowedOrigins']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['allowedOrigins']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['allowedOrigins']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['allowedOrigins']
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
  const mutationDefaults =
    getDeleteCompaniesCompanyIdApiCredentialsApiCredentialIdAllowedOriginsOriginIdMutationOptions<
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

export function getPostCompaniesCompanyIdApiCredentialsApiCredentialIdGenerateApiKeyMutationKey() {
  return [
    'companies',
    '/companies/{companyId}/apiCredentials/{apiCredentialId}/generateApiKey',
    'POST',
  ] as const
}

export function getPostCompaniesCompanyIdApiCredentialsApiCredentialIdGenerateApiKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['generateApiKey']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['apiCredentials']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.companies>['apiCredentials']
          >['generateApiKey']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['generateApiKey']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['generateApiKey']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCompaniesCompanyIdApiCredentialsApiCredentialIdGenerateApiKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .companies(params)
        .apiCredentials(params2)
        .generateApiKey.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCompaniesCompanyIdApiCredentialsApiCredentialIdGenerateApiKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['generateApiKey']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['apiCredentials']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.companies>['apiCredentials']
              >['generateApiKey']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<typeof client.companies>['apiCredentials']
            >['generateApiKey']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.companies>['apiCredentials']
            >['generateApiKey']['post']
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
    getPostCompaniesCompanyIdApiCredentialsApiCredentialIdGenerateApiKeyMutationOptions<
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

export function getPostCompaniesCompanyIdApiCredentialsApiCredentialIdGenerateClientKeyMutationKey() {
  return [
    'companies',
    '/companies/{companyId}/apiCredentials/{apiCredentialId}/generateClientKey',
    'POST',
  ] as const
}

export function getPostCompaniesCompanyIdApiCredentialsApiCredentialIdGenerateClientKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.companies>['apiCredentials']
        >['generateClientKey']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['apiCredentials']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.companies>['apiCredentials']
          >['generateClientKey']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<typeof client.companies>['apiCredentials']
        >['generateClientKey']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.companies>['apiCredentials']
        >['generateClientKey']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostCompaniesCompanyIdApiCredentialsApiCredentialIdGenerateClientKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .companies(params)
        .apiCredentials(params2)
        .generateClientKey.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCompaniesCompanyIdApiCredentialsApiCredentialIdGenerateClientKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.companies>['apiCredentials']
        >['generateClientKey']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['apiCredentials']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.companies>['apiCredentials']
              >['generateClientKey']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<typeof client.companies>['apiCredentials']
            >['generateClientKey']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.companies>['apiCredentials']
            >['generateClientKey']['post']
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
    getPostCompaniesCompanyIdApiCredentialsApiCredentialIdGenerateClientKeyMutationOptions<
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

export function getCompaniesCompanyIdBillingEntitiesQueryKey(
  params: Parameters<typeof client.companies>[0],
  options?: Parameters<ReturnType<typeof client.companies>['billingEntities']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['companies', '/companies/{companyId}/billingEntities', params, keyArgs] as const
}

export function getCompaniesCompanyIdBillingEntitiesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['billingEntities']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['billingEntities']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: Parameters<ReturnType<typeof client.companies>['billingEntities']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.companies>['billingEntities']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCompaniesCompanyIdBillingEntitiesQueryKey>
  >({
    queryKey: getCompaniesCompanyIdBillingEntitiesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .billingEntities.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCompaniesCompanyIdBillingEntities<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['billingEntities']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['billingEntities']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.companies>['billingEntities']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCompaniesCompanyIdBillingEntitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.companies>['billingEntities']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCompaniesCompanyIdBillingEntitiesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCompaniesCompanyIdBillingEntities<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['billingEntities']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['billingEntities']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.companies>['billingEntities']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCompaniesCompanyIdBillingEntitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.companies>['billingEntities']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCompaniesCompanyIdBillingEntitiesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCompaniesCompanyIdMerchantsQueryKey(
  params: Parameters<typeof client.companies>[0],
  options?: Parameters<ReturnType<typeof client.companies>['merchants']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['companies', '/companies/{companyId}/merchants', params, keyArgs] as const
}

export function getCompaniesCompanyIdMerchantsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['merchants']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['merchants']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: Parameters<ReturnType<typeof client.companies>['merchants']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.companies>['merchants']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCompaniesCompanyIdMerchantsQueryKey>
  >({
    queryKey: getCompaniesCompanyIdMerchantsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .merchants.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCompaniesCompanyIdMerchants<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['merchants']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['merchants']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.companies>['merchants']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCompaniesCompanyIdMerchantsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.companies>['merchants']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCompaniesCompanyIdMerchantsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCompaniesCompanyIdMerchants<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['merchants']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['merchants']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.companies>['merchants']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCompaniesCompanyIdMerchantsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.companies>['merchants']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCompaniesCompanyIdMerchantsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCompaniesCompanyIdShippingLocationsQueryKey(
  params: Parameters<typeof client.companies>[0],
  options?: Parameters<ReturnType<typeof client.companies>['shippingLocations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['companies', '/companies/{companyId}/shippingLocations', params, keyArgs] as const
}

export function getCompaniesCompanyIdShippingLocationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['shippingLocations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['shippingLocations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: Parameters<ReturnType<typeof client.companies>['shippingLocations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.companies>['shippingLocations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCompaniesCompanyIdShippingLocationsQueryKey>
  >({
    queryKey: getCompaniesCompanyIdShippingLocationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .shippingLocations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCompaniesCompanyIdShippingLocations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['shippingLocations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['shippingLocations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.companies>['shippingLocations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCompaniesCompanyIdShippingLocationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.companies>['shippingLocations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCompaniesCompanyIdShippingLocationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCompaniesCompanyIdShippingLocations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['shippingLocations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['shippingLocations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.companies>['shippingLocations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCompaniesCompanyIdShippingLocationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.companies>['shippingLocations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCompaniesCompanyIdShippingLocationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostCompaniesCompanyIdShippingLocationsMutationKey() {
  return ['companies', '/companies/{companyId}/shippingLocations', 'POST'] as const
}

export function getPostCompaniesCompanyIdShippingLocationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['shippingLocations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.companies>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.companies>['shippingLocations']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.companies>['shippingLocations']['post']>[0]
      options?: Parameters<ReturnType<typeof client.companies>['shippingLocations']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCompaniesCompanyIdShippingLocationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.companies(params).shippingLocations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCompaniesCompanyIdShippingLocations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['shippingLocations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.companies>['shippingLocations']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.companies>['shippingLocations']['post']>[0]
          options?: Parameters<ReturnType<typeof client.companies>['shippingLocations']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCompaniesCompanyIdShippingLocationsMutationOptions<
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

export function getCompaniesCompanyIdTerminalActionsQueryKey(
  params: Parameters<typeof client.companies>[0],
  options?: Parameters<ReturnType<typeof client.companies>['terminalActions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['companies', '/companies/{companyId}/terminalActions', params, keyArgs] as const
}

export function getCompaniesCompanyIdTerminalActionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['terminalActions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['terminalActions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: Parameters<ReturnType<typeof client.companies>['terminalActions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.companies>['terminalActions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCompaniesCompanyIdTerminalActionsQueryKey>
  >({
    queryKey: getCompaniesCompanyIdTerminalActionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .terminalActions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCompaniesCompanyIdTerminalActions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['terminalActions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['terminalActions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.companies>['terminalActions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCompaniesCompanyIdTerminalActionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.companies>['terminalActions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCompaniesCompanyIdTerminalActionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCompaniesCompanyIdTerminalActions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['terminalActions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['terminalActions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.companies>['terminalActions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCompaniesCompanyIdTerminalActionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.companies>['terminalActions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCompaniesCompanyIdTerminalActionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCompaniesCompanyIdTerminalActionsActionIdQueryKey(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['terminalActions']>[0],
) {
  return [
    'companies',
    '/companies/{companyId}/terminalActions/{actionId}',
    params,
    params2,
  ] as const
}

export function getCompaniesCompanyIdTerminalActionsActionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.companies>['terminalActions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.companies>['terminalActions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['terminalActions']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.companies>['terminalActions']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.companies>['terminalActions']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCompaniesCompanyIdTerminalActionsActionIdQueryKey>
  >({
    queryKey: getCompaniesCompanyIdTerminalActionsActionIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .terminalActions(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCompaniesCompanyIdTerminalActionsActionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.companies>['terminalActions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.companies>['terminalActions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['terminalActions']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.companies>['terminalActions']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCompaniesCompanyIdTerminalActionsActionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.companies>['terminalActions']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCompaniesCompanyIdTerminalActionsActionIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCompaniesCompanyIdTerminalActionsActionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.companies>['terminalActions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.companies>['terminalActions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['terminalActions']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.companies>['terminalActions']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCompaniesCompanyIdTerminalActionsActionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.companies>['terminalActions']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCompaniesCompanyIdTerminalActionsActionIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCompaniesCompanyIdTerminalLogosQueryKey(
  params: Parameters<typeof client.companies>[0],
  options: Parameters<ReturnType<typeof client.companies>['terminalLogos']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['companies', '/companies/{companyId}/terminalLogos', params, keyArgs] as const
}

export function getCompaniesCompanyIdTerminalLogosQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['terminalLogos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['terminalLogos']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options: Parameters<ReturnType<typeof client.companies>['terminalLogos']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.companies>['terminalLogos']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCompaniesCompanyIdTerminalLogosQueryKey>
  >({
    queryKey: getCompaniesCompanyIdTerminalLogosQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .terminalLogos.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCompaniesCompanyIdTerminalLogos<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['terminalLogos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['terminalLogos']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.companies>['terminalLogos']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCompaniesCompanyIdTerminalLogosQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.companies>['terminalLogos']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getCompaniesCompanyIdTerminalLogosQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCompaniesCompanyIdTerminalLogos<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['terminalLogos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['terminalLogos']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.companies>['terminalLogos']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCompaniesCompanyIdTerminalLogosQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.companies>['terminalLogos']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getCompaniesCompanyIdTerminalLogosQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchCompaniesCompanyIdTerminalLogosMutationKey() {
  return ['companies', '/companies/{companyId}/terminalLogos', 'PATCH'] as const
}

export function getPatchCompaniesCompanyIdTerminalLogosMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['terminalLogos']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.companies>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.companies>['terminalLogos']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.companies>['terminalLogos']['patch']>[0]
      options: Parameters<ReturnType<typeof client.companies>['terminalLogos']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchCompaniesCompanyIdTerminalLogosMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.companies(params).terminalLogos.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchCompaniesCompanyIdTerminalLogos<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['terminalLogos']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.companies>['terminalLogos']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.companies>['terminalLogos']['patch']>[0]
          options: Parameters<ReturnType<typeof client.companies>['terminalLogos']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchCompaniesCompanyIdTerminalLogosMutationOptions<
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

export function getCompaniesCompanyIdTerminalModelsQueryKey(
  params: Parameters<typeof client.companies>[0],
) {
  return ['companies', '/companies/{companyId}/terminalModels', params] as const
}

export function getCompaniesCompanyIdTerminalModelsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['terminalModels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['terminalModels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: Parameters<ReturnType<typeof client.companies>['terminalModels']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.companies>['terminalModels']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCompaniesCompanyIdTerminalModelsQueryKey>
  >({
    queryKey: getCompaniesCompanyIdTerminalModelsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .terminalModels.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCompaniesCompanyIdTerminalModels<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['terminalModels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['terminalModels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.companies>['terminalModels']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCompaniesCompanyIdTerminalModelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.companies>['terminalModels']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCompaniesCompanyIdTerminalModelsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCompaniesCompanyIdTerminalModels<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['terminalModels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['terminalModels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.companies>['terminalModels']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCompaniesCompanyIdTerminalModelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.companies>['terminalModels']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCompaniesCompanyIdTerminalModelsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCompaniesCompanyIdTerminalOrdersQueryKey(
  params: Parameters<typeof client.companies>[0],
  options?: Parameters<ReturnType<typeof client.companies>['terminalOrders']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['companies', '/companies/{companyId}/terminalOrders', params, keyArgs] as const
}

export function getCompaniesCompanyIdTerminalOrdersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['terminalOrders']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['terminalOrders']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: Parameters<ReturnType<typeof client.companies>['terminalOrders']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.companies>['terminalOrders']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCompaniesCompanyIdTerminalOrdersQueryKey>
  >({
    queryKey: getCompaniesCompanyIdTerminalOrdersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .terminalOrders.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCompaniesCompanyIdTerminalOrders<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['terminalOrders']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['terminalOrders']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.companies>['terminalOrders']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCompaniesCompanyIdTerminalOrdersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.companies>['terminalOrders']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCompaniesCompanyIdTerminalOrdersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCompaniesCompanyIdTerminalOrders<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['terminalOrders']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['terminalOrders']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.companies>['terminalOrders']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCompaniesCompanyIdTerminalOrdersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.companies>['terminalOrders']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCompaniesCompanyIdTerminalOrdersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostCompaniesCompanyIdTerminalOrdersMutationKey() {
  return ['companies', '/companies/{companyId}/terminalOrders', 'POST'] as const
}

export function getPostCompaniesCompanyIdTerminalOrdersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['terminalOrders']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.companies>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.companies>['terminalOrders']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.companies>['terminalOrders']['post']>[0]
      options?: Parameters<ReturnType<typeof client.companies>['terminalOrders']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCompaniesCompanyIdTerminalOrdersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.companies(params).terminalOrders.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCompaniesCompanyIdTerminalOrders<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['terminalOrders']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.companies>['terminalOrders']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.companies>['terminalOrders']['post']>[0]
          options?: Parameters<ReturnType<typeof client.companies>['terminalOrders']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCompaniesCompanyIdTerminalOrdersMutationOptions<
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

export function getCompaniesCompanyIdTerminalOrdersOrderIdQueryKey(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['terminalOrders']>[0],
) {
  return ['companies', '/companies/{companyId}/terminalOrders/{orderId}', params, params2] as const
}

export function getCompaniesCompanyIdTerminalOrdersOrderIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.companies>['terminalOrders']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.companies>['terminalOrders']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['terminalOrders']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.companies>['terminalOrders']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.companies>['terminalOrders']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCompaniesCompanyIdTerminalOrdersOrderIdQueryKey>
  >({
    queryKey: getCompaniesCompanyIdTerminalOrdersOrderIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .terminalOrders(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCompaniesCompanyIdTerminalOrdersOrderId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.companies>['terminalOrders']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.companies>['terminalOrders']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['terminalOrders']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.companies>['terminalOrders']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCompaniesCompanyIdTerminalOrdersOrderIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.companies>['terminalOrders']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCompaniesCompanyIdTerminalOrdersOrderIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCompaniesCompanyIdTerminalOrdersOrderId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.companies>['terminalOrders']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.companies>['terminalOrders']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['terminalOrders']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.companies>['terminalOrders']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCompaniesCompanyIdTerminalOrdersOrderIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.companies>['terminalOrders']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCompaniesCompanyIdTerminalOrdersOrderIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchCompaniesCompanyIdTerminalOrdersOrderIdMutationKey() {
  return ['companies', '/companies/{companyId}/terminalOrders/{orderId}', 'PATCH'] as const
}

export function getPatchCompaniesCompanyIdTerminalOrdersOrderIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.companies>['terminalOrders']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['terminalOrders']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.companies>['terminalOrders']>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.companies>['terminalOrders']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.companies>['terminalOrders']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchCompaniesCompanyIdTerminalOrdersOrderIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .companies(params)
        .terminalOrders(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchCompaniesCompanyIdTerminalOrdersOrderId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.companies>['terminalOrders']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['terminalOrders']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.companies>['terminalOrders']>['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.companies>['terminalOrders']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.companies>['terminalOrders']>['patch']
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
  const mutationDefaults = getPatchCompaniesCompanyIdTerminalOrdersOrderIdMutationOptions<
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

export function getPostCompaniesCompanyIdTerminalOrdersOrderIdCancelMutationKey() {
  return ['companies', '/companies/{companyId}/terminalOrders/{orderId}/cancel', 'POST'] as const
}

export function getPostCompaniesCompanyIdTerminalOrdersOrderIdCancelMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['terminalOrders']>['cancel']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['terminalOrders']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['terminalOrders']>['cancel']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.companies>['terminalOrders']>['cancel']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.companies>['terminalOrders']>['cancel']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCompaniesCompanyIdTerminalOrdersOrderIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .companies(params)
        .terminalOrders(params2)
        .cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCompaniesCompanyIdTerminalOrdersOrderIdCancel<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['terminalOrders']>['cancel']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['terminalOrders']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.companies>['terminalOrders']>['cancel']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.companies>['terminalOrders']>['cancel']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.companies>['terminalOrders']>['cancel']['post']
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
  const mutationDefaults = getPostCompaniesCompanyIdTerminalOrdersOrderIdCancelMutationOptions<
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

export function getCompaniesCompanyIdTerminalProductsQueryKey(
  params: Parameters<typeof client.companies>[0],
  options: Parameters<ReturnType<typeof client.companies>['terminalProducts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['companies', '/companies/{companyId}/terminalProducts', params, keyArgs] as const
}

export function getCompaniesCompanyIdTerminalProductsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['terminalProducts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['terminalProducts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options: Parameters<ReturnType<typeof client.companies>['terminalProducts']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.companies>['terminalProducts']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCompaniesCompanyIdTerminalProductsQueryKey>
  >({
    queryKey: getCompaniesCompanyIdTerminalProductsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .terminalProducts.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCompaniesCompanyIdTerminalProducts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['terminalProducts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['terminalProducts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.companies>['terminalProducts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCompaniesCompanyIdTerminalProductsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.companies>['terminalProducts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getCompaniesCompanyIdTerminalProductsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCompaniesCompanyIdTerminalProducts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['terminalProducts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['terminalProducts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.companies>['terminalProducts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCompaniesCompanyIdTerminalProductsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.companies>['terminalProducts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getCompaniesCompanyIdTerminalProductsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCompaniesCompanyIdTerminalSettingsQueryKey(
  params: Parameters<typeof client.companies>[0],
) {
  return ['companies', '/companies/{companyId}/terminalSettings', params] as const
}

export function getCompaniesCompanyIdTerminalSettingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['terminalSettings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['terminalSettings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: Parameters<ReturnType<typeof client.companies>['terminalSettings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.companies>['terminalSettings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCompaniesCompanyIdTerminalSettingsQueryKey>
  >({
    queryKey: getCompaniesCompanyIdTerminalSettingsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .terminalSettings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCompaniesCompanyIdTerminalSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['terminalSettings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['terminalSettings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.companies>['terminalSettings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCompaniesCompanyIdTerminalSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.companies>['terminalSettings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCompaniesCompanyIdTerminalSettingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCompaniesCompanyIdTerminalSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['terminalSettings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['terminalSettings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.companies>['terminalSettings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCompaniesCompanyIdTerminalSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.companies>['terminalSettings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCompaniesCompanyIdTerminalSettingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchCompaniesCompanyIdTerminalSettingsMutationKey() {
  return ['companies', '/companies/{companyId}/terminalSettings', 'PATCH'] as const
}

export function getPatchCompaniesCompanyIdTerminalSettingsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['terminalSettings']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.companies>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.companies>['terminalSettings']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.companies>['terminalSettings']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.companies>['terminalSettings']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchCompaniesCompanyIdTerminalSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.companies(params).terminalSettings.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchCompaniesCompanyIdTerminalSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['terminalSettings']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.companies>['terminalSettings']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.companies>['terminalSettings']['patch']>[0]
          options?: Parameters<ReturnType<typeof client.companies>['terminalSettings']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchCompaniesCompanyIdTerminalSettingsMutationOptions<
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

export function getCompaniesCompanyIdUsersQueryKey(
  params: Parameters<typeof client.companies>[0],
  options?: Parameters<ReturnType<typeof client.companies>['users']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['companies', '/companies/{companyId}/users', params, keyArgs] as const
}

export function getCompaniesCompanyIdUsersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: Parameters<ReturnType<typeof client.companies>['users']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.companies>['users']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCompaniesCompanyIdUsersQueryKey>
  >({
    queryKey: getCompaniesCompanyIdUsersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .users.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCompaniesCompanyIdUsers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.companies>['users']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCompaniesCompanyIdUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.companies>['users']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCompaniesCompanyIdUsersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCompaniesCompanyIdUsers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.companies>['users']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCompaniesCompanyIdUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.companies>['users']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCompaniesCompanyIdUsersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostCompaniesCompanyIdUsersMutationKey() {
  return ['companies', '/companies/{companyId}/users', 'POST'] as const
}

export function getPostCompaniesCompanyIdUsersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['users']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.companies>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.companies>['users']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.companies>['users']['post']>[0]
      options?: Parameters<ReturnType<typeof client.companies>['users']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCompaniesCompanyIdUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.companies(params).users.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCompaniesCompanyIdUsers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['users']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.companies>['users']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.companies>['users']['post']>[0]
          options?: Parameters<ReturnType<typeof client.companies>['users']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCompaniesCompanyIdUsersMutationOptions<TError, TOnMutateResult>(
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

export function getCompaniesCompanyIdUsersUserIdQueryKey(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['users']>[0],
) {
  return ['companies', '/companies/{companyId}/users/{userId}', params, params2] as const
}

export function getCompaniesCompanyIdUsersUserIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.companies>['users']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.companies>['users']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['users']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.companies>['users']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.companies>['users']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCompaniesCompanyIdUsersUserIdQueryKey>
  >({
    queryKey: getCompaniesCompanyIdUsersUserIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .users(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCompaniesCompanyIdUsersUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.companies>['users']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.companies>['users']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['users']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.companies>['users']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCompaniesCompanyIdUsersUserIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.companies>['users']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCompaniesCompanyIdUsersUserIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCompaniesCompanyIdUsersUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.companies>['users']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.companies>['users']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['users']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.companies>['users']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCompaniesCompanyIdUsersUserIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.companies>['users']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCompaniesCompanyIdUsersUserIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchCompaniesCompanyIdUsersUserIdMutationKey() {
  return ['companies', '/companies/{companyId}/users/{userId}', 'PATCH'] as const
}

export function getPatchCompaniesCompanyIdUsersUserIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.companies>['users']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['users']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.companies>['users']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.companies>['users']>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.companies>['users']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchCompaniesCompanyIdUsersUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.companies(params).users(params2).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchCompaniesCompanyIdUsersUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.companies>['users']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['users']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.companies>['users']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.companies>['users']>['patch']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.companies>['users']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchCompaniesCompanyIdUsersUserIdMutationOptions<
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

export function getCompaniesCompanyIdWebhooksQueryKey(
  params: Parameters<typeof client.companies>[0],
  options?: Parameters<ReturnType<typeof client.companies>['webhooks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['companies', '/companies/{companyId}/webhooks', params, keyArgs] as const
}

export function getCompaniesCompanyIdWebhooksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['webhooks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['webhooks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: Parameters<ReturnType<typeof client.companies>['webhooks']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.companies>['webhooks']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCompaniesCompanyIdWebhooksQueryKey>
  >({
    queryKey: getCompaniesCompanyIdWebhooksQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .webhooks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCompaniesCompanyIdWebhooks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['webhooks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['webhooks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.companies>['webhooks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCompaniesCompanyIdWebhooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.companies>['webhooks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCompaniesCompanyIdWebhooksQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCompaniesCompanyIdWebhooks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['webhooks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['webhooks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.companies>['webhooks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCompaniesCompanyIdWebhooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.companies>['webhooks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCompaniesCompanyIdWebhooksQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostCompaniesCompanyIdWebhooksMutationKey() {
  return ['companies', '/companies/{companyId}/webhooks', 'POST'] as const
}

export function getPostCompaniesCompanyIdWebhooksMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['webhooks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.companies>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.companies>['webhooks']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.companies>['webhooks']['post']>[0]
      options?: Parameters<ReturnType<typeof client.companies>['webhooks']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCompaniesCompanyIdWebhooksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.companies(params).webhooks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCompaniesCompanyIdWebhooks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['webhooks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.companies>['webhooks']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.companies>['webhooks']['post']>[0]
          options?: Parameters<ReturnType<typeof client.companies>['webhooks']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCompaniesCompanyIdWebhooksMutationOptions<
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

export function getCompaniesCompanyIdWebhooksWebhookIdQueryKey(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['webhooks']>[0],
) {
  return ['companies', '/companies/{companyId}/webhooks/{webhookId}', params, params2] as const
}

export function getCompaniesCompanyIdWebhooksWebhookIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.companies>['webhooks']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.companies>['webhooks']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['webhooks']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.companies>['webhooks']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.companies>['webhooks']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCompaniesCompanyIdWebhooksWebhookIdQueryKey>
  >({
    queryKey: getCompaniesCompanyIdWebhooksWebhookIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .webhooks(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCompaniesCompanyIdWebhooksWebhookId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.companies>['webhooks']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.companies>['webhooks']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['webhooks']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.companies>['webhooks']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCompaniesCompanyIdWebhooksWebhookIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.companies>['webhooks']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCompaniesCompanyIdWebhooksWebhookIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCompaniesCompanyIdWebhooksWebhookId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.companies>['webhooks']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.companies>['webhooks']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['webhooks']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.companies>['webhooks']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCompaniesCompanyIdWebhooksWebhookIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.companies>['webhooks']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCompaniesCompanyIdWebhooksWebhookIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteCompaniesCompanyIdWebhooksWebhookIdMutationKey() {
  return ['companies', '/companies/{companyId}/webhooks/{webhookId}', 'DELETE'] as const
}

export function getDeleteCompaniesCompanyIdWebhooksWebhookIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.companies>['webhooks']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['webhooks']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.companies>['webhooks']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.companies>['webhooks']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.companies>['webhooks']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCompaniesCompanyIdWebhooksWebhookIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.companies(params).webhooks(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCompaniesCompanyIdWebhooksWebhookId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.companies>['webhooks']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['webhooks']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.companies>['webhooks']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.companies>['webhooks']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.companies>['webhooks']>['delete']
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
  const mutationDefaults = getDeleteCompaniesCompanyIdWebhooksWebhookIdMutationOptions<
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

export function getPatchCompaniesCompanyIdWebhooksWebhookIdMutationKey() {
  return ['companies', '/companies/{companyId}/webhooks/{webhookId}', 'PATCH'] as const
}

export function getPatchCompaniesCompanyIdWebhooksWebhookIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.companies>['webhooks']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['webhooks']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.companies>['webhooks']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.companies>['webhooks']>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.companies>['webhooks']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchCompaniesCompanyIdWebhooksWebhookIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.companies(params).webhooks(params2).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchCompaniesCompanyIdWebhooksWebhookId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.companies>['webhooks']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['webhooks']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.companies>['webhooks']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.companies>['webhooks']>['patch']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.companies>['webhooks']>['patch']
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
  const mutationDefaults = getPatchCompaniesCompanyIdWebhooksWebhookIdMutationOptions<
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

export function getPostCompaniesCompanyIdWebhooksWebhookIdGenerateHmacMutationKey() {
  return ['companies', '/companies/{companyId}/webhooks/{webhookId}/generateHmac', 'POST'] as const
}

export function getPostCompaniesCompanyIdWebhooksWebhookIdGenerateHmacMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['webhooks']>['generateHmac']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['webhooks']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['webhooks']>['generateHmac']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.companies>['webhooks']>['generateHmac']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.companies>['webhooks']>['generateHmac']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCompaniesCompanyIdWebhooksWebhookIdGenerateHmacMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .companies(params)
        .webhooks(params2)
        .generateHmac.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCompaniesCompanyIdWebhooksWebhookIdGenerateHmac<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['webhooks']>['generateHmac']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['webhooks']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.companies>['webhooks']>['generateHmac']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.companies>['webhooks']>['generateHmac']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.companies>['webhooks']>['generateHmac']['post']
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
  const mutationDefaults = getPostCompaniesCompanyIdWebhooksWebhookIdGenerateHmacMutationOptions<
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

export function getPostCompaniesCompanyIdWebhooksWebhookIdTestMutationKey() {
  return ['companies', '/companies/{companyId}/webhooks/{webhookId}/test', 'POST'] as const
}

export function getPostCompaniesCompanyIdWebhooksWebhookIdTestMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.companies>['webhooks']>['test']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['webhooks']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.companies>['webhooks']>['test']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.companies>['webhooks']>['test']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.companies>['webhooks']>['test']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCompaniesCompanyIdWebhooksWebhookIdTestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .companies(params)
        .webhooks(params2)
        .test.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCompaniesCompanyIdWebhooksWebhookIdTest<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.companies>['webhooks']>['test']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['webhooks']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.companies>['webhooks']>['test']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.companies>['webhooks']>['test']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.companies>['webhooks']>['test']['post']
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
  const mutationDefaults = getPostCompaniesCompanyIdWebhooksWebhookIdTestMutationOptions<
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

export function getMeQueryKey() {
  return ['me', '/me'] as const
}

export function getMeQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.get>>['error'], null>,
>(options?: Parameters<typeof client.me.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMeQueryKey>
  >({
    queryKey: getMeQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.me.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMe<
  TData = Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMe<
  TData = Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getMeAllowedOriginsQueryKey() {
  return ['me', '/me/allowedOrigins'] as const
}

export function getMeAllowedOriginsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.me.allowedOrigins.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.allowedOrigins.get>>['error'], null>,
>(options?: Parameters<typeof client.me.allowedOrigins.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.me.allowedOrigins.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMeAllowedOriginsQueryKey>
  >({
    queryKey: getMeAllowedOriginsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.me.allowedOrigins.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMeAllowedOrigins<
  TData = Extract<
    Awaited<ReturnType<typeof client.me.allowedOrigins.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.allowedOrigins.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.me.allowedOrigins.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMeAllowedOriginsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.me.allowedOrigins.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMeAllowedOriginsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMeAllowedOrigins<
  TData = Extract<
    Awaited<ReturnType<typeof client.me.allowedOrigins.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.allowedOrigins.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.me.allowedOrigins.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMeAllowedOriginsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.me.allowedOrigins.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMeAllowedOriginsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostMeAllowedOriginsMutationKey() {
  return ['me', '/me/allowedOrigins', 'POST'] as const
}

export function getPostMeAllowedOriginsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.me.allowedOrigins.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.me.allowedOrigins.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.me.allowedOrigins.post>[0]
      options?: Parameters<typeof client.me.allowedOrigins.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMeAllowedOriginsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.me.allowedOrigins.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMeAllowedOrigins<
  TError = Exclude<Awaited<ReturnType<typeof client.me.allowedOrigins.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.me.allowedOrigins.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.me.allowedOrigins.post>[0]
          options?: Parameters<typeof client.me.allowedOrigins.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMeAllowedOriginsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMeAllowedOriginsOriginIdQueryKey(
  params: Parameters<typeof client.me.allowedOrigins>[0],
) {
  return ['me', '/me/allowedOrigins/{originId}', params] as const
}

export function getMeAllowedOriginsOriginIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.me.allowedOrigins>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.me.allowedOrigins>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.me.allowedOrigins>[0],
  options?: Parameters<ReturnType<typeof client.me.allowedOrigins>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.me.allowedOrigins>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMeAllowedOriginsOriginIdQueryKey>
  >({
    queryKey: getMeAllowedOriginsOriginIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.me
        .allowedOrigins(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMeAllowedOriginsOriginId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.me.allowedOrigins>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.me.allowedOrigins>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.me.allowedOrigins>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.me.allowedOrigins>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMeAllowedOriginsOriginIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.me.allowedOrigins>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMeAllowedOriginsOriginIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMeAllowedOriginsOriginId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.me.allowedOrigins>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.me.allowedOrigins>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.me.allowedOrigins>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.me.allowedOrigins>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMeAllowedOriginsOriginIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.me.allowedOrigins>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMeAllowedOriginsOriginIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteMeAllowedOriginsOriginIdMutationKey() {
  return ['me', '/me/allowedOrigins/{originId}', 'DELETE'] as const
}

export function getDeleteMeAllowedOriginsOriginIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.me.allowedOrigins>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.me.allowedOrigins>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.me.allowedOrigins>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.me.allowedOrigins>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.me.allowedOrigins>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMeAllowedOriginsOriginIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.me.allowedOrigins(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMeAllowedOriginsOriginId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.me.allowedOrigins>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.me.allowedOrigins>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.me.allowedOrigins>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.me.allowedOrigins>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.me.allowedOrigins>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteMeAllowedOriginsOriginIdMutationOptions<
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

export function getPostMeGenerateClientKeyMutationKey() {
  return ['me', '/me/generateClientKey', 'POST'] as const
}

export function getPostMeGenerateClientKeyMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.me.generateClientKey.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.me.generateClientKey.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.me.generateClientKey.post>[0]
      options?: Parameters<typeof client.me.generateClientKey.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMeGenerateClientKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.me.generateClientKey.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMeGenerateClientKey<
  TError = Exclude<Awaited<ReturnType<typeof client.me.generateClientKey.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.me.generateClientKey.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.me.generateClientKey.post>[0]
          options?: Parameters<typeof client.me.generateClientKey.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMeGenerateClientKeyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMerchantsQueryKey(options?: Parameters<typeof client.merchants.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['merchants', '/merchants', keyArgs] as const
}

export function getMerchantsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.merchants.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.merchants.get>>['error'], null>,
>(options?: Parameters<typeof client.merchants.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.merchants.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMerchantsQueryKey>
  >({
    queryKey: getMerchantsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.merchants.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMerchants<
  TData = Extract<Awaited<ReturnType<typeof client.merchants.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.merchants.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.merchants.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.merchants.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMerchantsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMerchants<
  TData = Extract<Awaited<ReturnType<typeof client.merchants.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.merchants.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.merchants.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.merchants.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMerchantsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostMerchantsMutationKey() {
  return ['merchants', '/merchants', 'POST'] as const
}

export function getPostMerchantsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.merchants.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.merchants.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.merchants.post>[0]
      options?: Parameters<typeof client.merchants.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMerchantsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.merchants.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMerchants<
  TError = Exclude<Awaited<ReturnType<typeof client.merchants.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.merchants.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.merchants.post>[0]
          options?: Parameters<typeof client.merchants.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMerchantsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMerchantsMerchantIdQueryKey(params: Parameters<typeof client.merchants>[0]) {
  return ['merchants', '/merchants/{merchantId}', params] as const
}

export function getMerchantsMerchantIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.merchants>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.merchants>[0],
  options?: Parameters<ReturnType<typeof client.merchants>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.merchants>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMerchantsMerchantIdQueryKey>
  >({
    queryKey: getMerchantsMerchantIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .merchants(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMerchantsMerchantId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.merchants>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.merchants>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.merchants>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantsMerchantIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.merchants>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMerchantsMerchantIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMerchantsMerchantId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.merchants>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.merchants>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.merchants>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantsMerchantIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.merchants>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMerchantsMerchantIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostMerchantsMerchantIdActivateMutationKey() {
  return ['merchants', '/merchants/{merchantId}/activate', 'POST'] as const
}

export function getPostMerchantsMerchantIdActivateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['activate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.merchants>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.merchants>['activate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.merchants>['activate']['post']>[0]
      options?: Parameters<ReturnType<typeof client.merchants>['activate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMerchantsMerchantIdActivateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.merchants(params).activate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMerchantsMerchantIdActivate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['activate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.merchants>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.merchants>['activate']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.merchants>['activate']['post']>[0]
          options?: Parameters<ReturnType<typeof client.merchants>['activate']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMerchantsMerchantIdActivateMutationOptions<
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

export function getMerchantsMerchantIdApiCredentialsQueryKey(
  params: Parameters<typeof client.merchants>[0],
  options?: Parameters<ReturnType<typeof client.merchants>['apiCredentials']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['merchants', '/merchants/{merchantId}/apiCredentials', params, keyArgs] as const
}

export function getMerchantsMerchantIdApiCredentialsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['apiCredentials']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['apiCredentials']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  options?: Parameters<ReturnType<typeof client.merchants>['apiCredentials']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.merchants>['apiCredentials']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMerchantsMerchantIdApiCredentialsQueryKey>
  >({
    queryKey: getMerchantsMerchantIdApiCredentialsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .merchants(params)
        .apiCredentials.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMerchantsMerchantIdApiCredentials<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['apiCredentials']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['apiCredentials']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.merchants>['apiCredentials']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantsMerchantIdApiCredentialsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.merchants>['apiCredentials']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMerchantsMerchantIdApiCredentialsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMerchantsMerchantIdApiCredentials<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['apiCredentials']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['apiCredentials']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.merchants>['apiCredentials']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantsMerchantIdApiCredentialsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.merchants>['apiCredentials']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMerchantsMerchantIdApiCredentialsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostMerchantsMerchantIdApiCredentialsMutationKey() {
  return ['merchants', '/merchants/{merchantId}/apiCredentials', 'POST'] as const
}

export function getPostMerchantsMerchantIdApiCredentialsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['apiCredentials']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.merchants>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.merchants>['apiCredentials']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.merchants>['apiCredentials']['post']>[0]
      options?: Parameters<ReturnType<typeof client.merchants>['apiCredentials']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMerchantsMerchantIdApiCredentialsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.merchants(params).apiCredentials.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMerchantsMerchantIdApiCredentials<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['apiCredentials']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.merchants>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.merchants>['apiCredentials']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.merchants>['apiCredentials']['post']>[0]
          options?: Parameters<ReturnType<typeof client.merchants>['apiCredentials']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMerchantsMerchantIdApiCredentialsMutationOptions<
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

export function getMerchantsMerchantIdApiCredentialsApiCredentialIdQueryKey(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['apiCredentials']>[0],
) {
  return [
    'merchants',
    '/merchants/{merchantId}/apiCredentials/{apiCredentialId}',
    params,
    params2,
  ] as const
}

export function getMerchantsMerchantIdApiCredentialsApiCredentialIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['apiCredentials']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMerchantsMerchantIdApiCredentialsApiCredentialIdQueryKey>
  >({
    queryKey: getMerchantsMerchantIdApiCredentialsApiCredentialIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .merchants(params)
        .apiCredentials(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMerchantsMerchantIdApiCredentialsApiCredentialId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['apiCredentials']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantsMerchantIdApiCredentialsApiCredentialIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMerchantsMerchantIdApiCredentialsApiCredentialIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMerchantsMerchantIdApiCredentialsApiCredentialId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['apiCredentials']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantsMerchantIdApiCredentialsApiCredentialIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMerchantsMerchantIdApiCredentialsApiCredentialIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchMerchantsMerchantIdApiCredentialsApiCredentialIdMutationKey() {
  return ['merchants', '/merchants/{merchantId}/apiCredentials/{apiCredentialId}', 'PATCH'] as const
}

export function getPatchMerchantsMerchantIdApiCredentialsApiCredentialIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['apiCredentials']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchMerchantsMerchantIdApiCredentialsApiCredentialIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .merchants(params)
        .apiCredentials(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchMerchantsMerchantIdApiCredentialsApiCredentialId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['apiCredentials']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['patch']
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
  const mutationDefaults = getPatchMerchantsMerchantIdApiCredentialsApiCredentialIdMutationOptions<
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

export function getMerchantsMerchantIdApiCredentialsApiCredentialIdAllowedOriginsQueryKey(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['apiCredentials']>[0],
) {
  return [
    'merchants',
    '/merchants/{merchantId}/apiCredentials/{apiCredentialId}/allowedOrigins',
    params,
    params2,
  ] as const
}

export function getMerchantsMerchantIdApiCredentialsApiCredentialIdAllowedOriginsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['allowedOrigins']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['allowedOrigins']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['apiCredentials']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['allowedOrigins']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['allowedOrigins']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMerchantsMerchantIdApiCredentialsApiCredentialIdAllowedOriginsQueryKey>
  >({
    queryKey: getMerchantsMerchantIdApiCredentialsApiCredentialIdAllowedOriginsQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .merchants(params)
        .apiCredentials(params2)
        .allowedOrigins.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMerchantsMerchantIdApiCredentialsApiCredentialIdAllowedOrigins<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['allowedOrigins']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['allowedOrigins']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['apiCredentials']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.merchants>['apiCredentials']
              >['allowedOrigins']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantsMerchantIdApiCredentialsApiCredentialIdAllowedOriginsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['allowedOrigins']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMerchantsMerchantIdApiCredentialsApiCredentialIdAllowedOriginsQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMerchantsMerchantIdApiCredentialsApiCredentialIdAllowedOrigins<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['allowedOrigins']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['allowedOrigins']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['apiCredentials']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.merchants>['apiCredentials']
              >['allowedOrigins']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantsMerchantIdApiCredentialsApiCredentialIdAllowedOriginsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['allowedOrigins']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMerchantsMerchantIdApiCredentialsApiCredentialIdAllowedOriginsQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostMerchantsMerchantIdApiCredentialsApiCredentialIdAllowedOriginsMutationKey() {
  return [
    'merchants',
    '/merchants/{merchantId}/apiCredentials/{apiCredentialId}/allowedOrigins',
    'POST',
  ] as const
}

export function getPostMerchantsMerchantIdApiCredentialsApiCredentialIdAllowedOriginsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['allowedOrigins']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['apiCredentials']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.merchants>['apiCredentials']
          >['allowedOrigins']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['allowedOrigins']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['allowedOrigins']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMerchantsMerchantIdApiCredentialsApiCredentialIdAllowedOriginsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .merchants(params)
        .apiCredentials(params2)
        .allowedOrigins.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMerchantsMerchantIdApiCredentialsApiCredentialIdAllowedOrigins<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['allowedOrigins']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['apiCredentials']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.merchants>['apiCredentials']
              >['allowedOrigins']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.merchants>['apiCredentials']
            >['allowedOrigins']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.merchants>['apiCredentials']
            >['allowedOrigins']['post']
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
    getPostMerchantsMerchantIdApiCredentialsApiCredentialIdAllowedOriginsMutationOptions<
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

export function getMerchantsMerchantIdApiCredentialsApiCredentialIdAllowedOriginsOriginIdQueryKey(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['apiCredentials']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['allowedOrigins']
  >[0],
) {
  return [
    'merchants',
    '/merchants/{merchantId}/apiCredentials/{apiCredentialId}/allowedOrigins/{originId}',
    params,
    params2,
    params3,
  ] as const
}

export function getMerchantsMerchantIdApiCredentialsApiCredentialIdAllowedOriginsOriginIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['allowedOrigins']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['allowedOrigins']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['apiCredentials']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['allowedOrigins']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['allowedOrigins']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['allowedOrigins']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getMerchantsMerchantIdApiCredentialsApiCredentialIdAllowedOriginsOriginIdQueryKey
    >
  >({
    queryKey: getMerchantsMerchantIdApiCredentialsApiCredentialIdAllowedOriginsOriginIdQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .merchants(params)
        .apiCredentials(params2)
        .allowedOrigins(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMerchantsMerchantIdApiCredentialsApiCredentialIdAllowedOriginsOriginId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['allowedOrigins']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['allowedOrigins']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['apiCredentials']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['allowedOrigins']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['allowedOrigins']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getMerchantsMerchantIdApiCredentialsApiCredentialIdAllowedOriginsOriginIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['allowedOrigins']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMerchantsMerchantIdApiCredentialsApiCredentialIdAllowedOriginsOriginIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMerchantsMerchantIdApiCredentialsApiCredentialIdAllowedOriginsOriginId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['allowedOrigins']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['allowedOrigins']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['apiCredentials']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['allowedOrigins']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['allowedOrigins']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getMerchantsMerchantIdApiCredentialsApiCredentialIdAllowedOriginsOriginIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['allowedOrigins']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMerchantsMerchantIdApiCredentialsApiCredentialIdAllowedOriginsOriginIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteMerchantsMerchantIdApiCredentialsApiCredentialIdAllowedOriginsOriginIdMutationKey() {
  return [
    'merchants',
    '/merchants/{merchantId}/apiCredentials/{apiCredentialId}/allowedOrigins/{originId}',
    'DELETE',
  ] as const
}

export function getDeleteMerchantsMerchantIdApiCredentialsApiCredentialIdAllowedOriginsOriginIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['allowedOrigins']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['apiCredentials']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['allowedOrigins']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['allowedOrigins']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['allowedOrigins']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['allowedOrigins']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteMerchantsMerchantIdApiCredentialsApiCredentialIdAllowedOriginsOriginIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .merchants(params)
        .apiCredentials(params2)
        .allowedOrigins(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMerchantsMerchantIdApiCredentialsApiCredentialIdAllowedOriginsOriginId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['allowedOrigins']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['apiCredentials']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['allowedOrigins']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['allowedOrigins']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['allowedOrigins']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['allowedOrigins']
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
  const mutationDefaults =
    getDeleteMerchantsMerchantIdApiCredentialsApiCredentialIdAllowedOriginsOriginIdMutationOptions<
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

export function getPostMerchantsMerchantIdApiCredentialsApiCredentialIdGenerateApiKeyMutationKey() {
  return [
    'merchants',
    '/merchants/{merchantId}/apiCredentials/{apiCredentialId}/generateApiKey',
    'POST',
  ] as const
}

export function getPostMerchantsMerchantIdApiCredentialsApiCredentialIdGenerateApiKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['generateApiKey']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['apiCredentials']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.merchants>['apiCredentials']
          >['generateApiKey']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['generateApiKey']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['generateApiKey']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMerchantsMerchantIdApiCredentialsApiCredentialIdGenerateApiKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .merchants(params)
        .apiCredentials(params2)
        .generateApiKey.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMerchantsMerchantIdApiCredentialsApiCredentialIdGenerateApiKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['generateApiKey']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['apiCredentials']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.merchants>['apiCredentials']
              >['generateApiKey']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<typeof client.merchants>['apiCredentials']
            >['generateApiKey']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.merchants>['apiCredentials']
            >['generateApiKey']['post']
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
    getPostMerchantsMerchantIdApiCredentialsApiCredentialIdGenerateApiKeyMutationOptions<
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

export function getPostMerchantsMerchantIdApiCredentialsApiCredentialIdGenerateClientKeyMutationKey() {
  return [
    'merchants',
    '/merchants/{merchantId}/apiCredentials/{apiCredentialId}/generateClientKey',
    'POST',
  ] as const
}

export function getPostMerchantsMerchantIdApiCredentialsApiCredentialIdGenerateClientKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.merchants>['apiCredentials']
        >['generateClientKey']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['apiCredentials']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.merchants>['apiCredentials']
          >['generateClientKey']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<typeof client.merchants>['apiCredentials']
        >['generateClientKey']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.merchants>['apiCredentials']
        >['generateClientKey']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostMerchantsMerchantIdApiCredentialsApiCredentialIdGenerateClientKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .merchants(params)
        .apiCredentials(params2)
        .generateClientKey.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMerchantsMerchantIdApiCredentialsApiCredentialIdGenerateClientKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.merchants>['apiCredentials']
        >['generateClientKey']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['apiCredentials']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.merchants>['apiCredentials']
              >['generateClientKey']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<typeof client.merchants>['apiCredentials']
            >['generateClientKey']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.merchants>['apiCredentials']
            >['generateClientKey']['post']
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
    getPostMerchantsMerchantIdApiCredentialsApiCredentialIdGenerateClientKeyMutationOptions<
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

export function getMerchantsMerchantIdBillingEntitiesQueryKey(
  params: Parameters<typeof client.merchants>[0],
  options?: Parameters<ReturnType<typeof client.merchants>['billingEntities']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['merchants', '/merchants/{merchantId}/billingEntities', params, keyArgs] as const
}

export function getMerchantsMerchantIdBillingEntitiesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['billingEntities']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['billingEntities']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  options?: Parameters<ReturnType<typeof client.merchants>['billingEntities']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.merchants>['billingEntities']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMerchantsMerchantIdBillingEntitiesQueryKey>
  >({
    queryKey: getMerchantsMerchantIdBillingEntitiesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .merchants(params)
        .billingEntities.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMerchantsMerchantIdBillingEntities<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['billingEntities']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['billingEntities']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.merchants>['billingEntities']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantsMerchantIdBillingEntitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.merchants>['billingEntities']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMerchantsMerchantIdBillingEntitiesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMerchantsMerchantIdBillingEntities<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['billingEntities']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['billingEntities']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.merchants>['billingEntities']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantsMerchantIdBillingEntitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.merchants>['billingEntities']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMerchantsMerchantIdBillingEntitiesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMerchantsMerchantIdPaymentMethodSettingsQueryKey(
  params: Parameters<typeof client.merchants>[0],
  options?: Parameters<ReturnType<typeof client.merchants>['paymentMethodSettings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['merchants', '/merchants/{merchantId}/paymentMethodSettings', params, keyArgs] as const
}

export function getMerchantsMerchantIdPaymentMethodSettingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['paymentMethodSettings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.merchants>['paymentMethodSettings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  options?: Parameters<ReturnType<typeof client.merchants>['paymentMethodSettings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.merchants>['paymentMethodSettings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMerchantsMerchantIdPaymentMethodSettingsQueryKey>
  >({
    queryKey: getMerchantsMerchantIdPaymentMethodSettingsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .merchants(params)
        .paymentMethodSettings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMerchantsMerchantIdPaymentMethodSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['paymentMethodSettings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.merchants>['paymentMethodSettings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.merchants>['paymentMethodSettings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantsMerchantIdPaymentMethodSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.merchants>['paymentMethodSettings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMerchantsMerchantIdPaymentMethodSettingsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMerchantsMerchantIdPaymentMethodSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['paymentMethodSettings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.merchants>['paymentMethodSettings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.merchants>['paymentMethodSettings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantsMerchantIdPaymentMethodSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.merchants>['paymentMethodSettings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMerchantsMerchantIdPaymentMethodSettingsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostMerchantsMerchantIdPaymentMethodSettingsMutationKey() {
  return ['merchants', '/merchants/{merchantId}/paymentMethodSettings', 'POST'] as const
}

export function getPostMerchantsMerchantIdPaymentMethodSettingsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.merchants>['paymentMethodSettings']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.merchants>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.merchants>['paymentMethodSettings']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.merchants>['paymentMethodSettings']['post']>[0]
      options?: Parameters<ReturnType<typeof client.merchants>['paymentMethodSettings']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMerchantsMerchantIdPaymentMethodSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .merchants(params)
        .paymentMethodSettings.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMerchantsMerchantIdPaymentMethodSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.merchants>['paymentMethodSettings']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.merchants>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.merchants>['paymentMethodSettings']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.merchants>['paymentMethodSettings']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.merchants>['paymentMethodSettings']['post']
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
  const mutationDefaults = getPostMerchantsMerchantIdPaymentMethodSettingsMutationOptions<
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

export function getMerchantsMerchantIdPaymentMethodSettingsPaymentMethodIdQueryKey(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['paymentMethodSettings']>[0],
) {
  return [
    'merchants',
    '/merchants/{merchantId}/paymentMethodSettings/{paymentMethodId}',
    params,
    params2,
  ] as const
}

export function getMerchantsMerchantIdPaymentMethodSettingsPaymentMethodIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.merchants>['paymentMethodSettings']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.merchants>['paymentMethodSettings']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['paymentMethodSettings']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.merchants>['paymentMethodSettings']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.merchants>['paymentMethodSettings']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMerchantsMerchantIdPaymentMethodSettingsPaymentMethodIdQueryKey>
  >({
    queryKey: getMerchantsMerchantIdPaymentMethodSettingsPaymentMethodIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .merchants(params)
        .paymentMethodSettings(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMerchantsMerchantIdPaymentMethodSettingsPaymentMethodId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.merchants>['paymentMethodSettings']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.merchants>['paymentMethodSettings']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['paymentMethodSettings']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.merchants>['paymentMethodSettings']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantsMerchantIdPaymentMethodSettingsPaymentMethodIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.merchants>['paymentMethodSettings']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMerchantsMerchantIdPaymentMethodSettingsPaymentMethodIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMerchantsMerchantIdPaymentMethodSettingsPaymentMethodId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.merchants>['paymentMethodSettings']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.merchants>['paymentMethodSettings']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['paymentMethodSettings']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.merchants>['paymentMethodSettings']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantsMerchantIdPaymentMethodSettingsPaymentMethodIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.merchants>['paymentMethodSettings']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMerchantsMerchantIdPaymentMethodSettingsPaymentMethodIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchMerchantsMerchantIdPaymentMethodSettingsPaymentMethodIdMutationKey() {
  return [
    'merchants',
    '/merchants/{merchantId}/paymentMethodSettings/{paymentMethodId}',
    'PATCH',
  ] as const
}

export function getPatchMerchantsMerchantIdPaymentMethodSettingsPaymentMethodIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.merchants>['paymentMethodSettings']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['paymentMethodSettings']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.merchants>['paymentMethodSettings']>['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.merchants>['paymentMethodSettings']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.merchants>['paymentMethodSettings']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchMerchantsMerchantIdPaymentMethodSettingsPaymentMethodIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .merchants(params)
        .paymentMethodSettings(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchMerchantsMerchantIdPaymentMethodSettingsPaymentMethodId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.merchants>['paymentMethodSettings']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['paymentMethodSettings']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.merchants>['paymentMethodSettings']>['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.merchants>['paymentMethodSettings']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.merchants>['paymentMethodSettings']>['patch']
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
    getPatchMerchantsMerchantIdPaymentMethodSettingsPaymentMethodIdMutationOptions<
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

export function getPostMerchantsMerchantIdPaymentMethodSettingsPaymentMethodIdAddApplePayDomainsMutationKey() {
  return [
    'merchants',
    '/merchants/{merchantId}/paymentMethodSettings/{paymentMethodId}/addApplePayDomains',
    'POST',
  ] as const
}

export function getPostMerchantsMerchantIdPaymentMethodSettingsPaymentMethodIdAddApplePayDomainsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.merchants>['paymentMethodSettings']
        >['addApplePayDomains']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['paymentMethodSettings']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.merchants>['paymentMethodSettings']
          >['addApplePayDomains']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.merchants>['paymentMethodSettings']
        >['addApplePayDomains']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.merchants>['paymentMethodSettings']
        >['addApplePayDomains']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostMerchantsMerchantIdPaymentMethodSettingsPaymentMethodIdAddApplePayDomainsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .merchants(params)
        .paymentMethodSettings(params2)
        .addApplePayDomains.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMerchantsMerchantIdPaymentMethodSettingsPaymentMethodIdAddApplePayDomains<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.merchants>['paymentMethodSettings']
        >['addApplePayDomains']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['paymentMethodSettings']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.merchants>['paymentMethodSettings']
              >['addApplePayDomains']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.merchants>['paymentMethodSettings']
            >['addApplePayDomains']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.merchants>['paymentMethodSettings']
            >['addApplePayDomains']['post']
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
    getPostMerchantsMerchantIdPaymentMethodSettingsPaymentMethodIdAddApplePayDomainsMutationOptions<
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

export function getMerchantsMerchantIdPaymentMethodSettingsPaymentMethodIdGetApplePayDomainsQueryKey(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['paymentMethodSettings']>[0],
) {
  return [
    'merchants',
    '/merchants/{merchantId}/paymentMethodSettings/{paymentMethodId}/getApplePayDomains',
    params,
    params2,
  ] as const
}

export function getMerchantsMerchantIdPaymentMethodSettingsPaymentMethodIdGetApplePayDomainsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.merchants>['paymentMethodSettings']
        >['getApplePayDomains']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.merchants>['paymentMethodSettings']
        >['getApplePayDomains']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['paymentMethodSettings']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.merchants>['paymentMethodSettings']
    >['getApplePayDomains']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.merchants>['paymentMethodSettings']
          >['getApplePayDomains']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getMerchantsMerchantIdPaymentMethodSettingsPaymentMethodIdGetApplePayDomainsQueryKey
    >
  >({
    queryKey: getMerchantsMerchantIdPaymentMethodSettingsPaymentMethodIdGetApplePayDomainsQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .merchants(params)
        .paymentMethodSettings(params2)
        .getApplePayDomains.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMerchantsMerchantIdPaymentMethodSettingsPaymentMethodIdGetApplePayDomains<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.merchants>['paymentMethodSettings']
        >['getApplePayDomains']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.merchants>['paymentMethodSettings']
        >['getApplePayDomains']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['paymentMethodSettings']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.merchants>['paymentMethodSettings']
              >['getApplePayDomains']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getMerchantsMerchantIdPaymentMethodSettingsPaymentMethodIdGetApplePayDomainsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.merchants>['paymentMethodSettings']
      >['getApplePayDomains']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMerchantsMerchantIdPaymentMethodSettingsPaymentMethodIdGetApplePayDomainsQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMerchantsMerchantIdPaymentMethodSettingsPaymentMethodIdGetApplePayDomains<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.merchants>['paymentMethodSettings']
        >['getApplePayDomains']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.merchants>['paymentMethodSettings']
        >['getApplePayDomains']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['paymentMethodSettings']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.merchants>['paymentMethodSettings']
              >['getApplePayDomains']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getMerchantsMerchantIdPaymentMethodSettingsPaymentMethodIdGetApplePayDomainsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.merchants>['paymentMethodSettings']
      >['getApplePayDomains']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMerchantsMerchantIdPaymentMethodSettingsPaymentMethodIdGetApplePayDomainsQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMerchantsMerchantIdPayoutSettingsQueryKey(
  params: Parameters<typeof client.merchants>[0],
) {
  return ['merchants', '/merchants/{merchantId}/payoutSettings', params] as const
}

export function getMerchantsMerchantIdPayoutSettingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['payoutSettings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['payoutSettings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  options?: Parameters<ReturnType<typeof client.merchants>['payoutSettings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.merchants>['payoutSettings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMerchantsMerchantIdPayoutSettingsQueryKey>
  >({
    queryKey: getMerchantsMerchantIdPayoutSettingsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .merchants(params)
        .payoutSettings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMerchantsMerchantIdPayoutSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['payoutSettings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['payoutSettings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.merchants>['payoutSettings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantsMerchantIdPayoutSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.merchants>['payoutSettings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMerchantsMerchantIdPayoutSettingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMerchantsMerchantIdPayoutSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['payoutSettings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['payoutSettings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.merchants>['payoutSettings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantsMerchantIdPayoutSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.merchants>['payoutSettings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMerchantsMerchantIdPayoutSettingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostMerchantsMerchantIdPayoutSettingsMutationKey() {
  return ['merchants', '/merchants/{merchantId}/payoutSettings', 'POST'] as const
}

export function getPostMerchantsMerchantIdPayoutSettingsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['payoutSettings']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.merchants>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.merchants>['payoutSettings']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.merchants>['payoutSettings']['post']>[0]
      options?: Parameters<ReturnType<typeof client.merchants>['payoutSettings']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMerchantsMerchantIdPayoutSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.merchants(params).payoutSettings.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMerchantsMerchantIdPayoutSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['payoutSettings']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.merchants>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.merchants>['payoutSettings']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.merchants>['payoutSettings']['post']>[0]
          options?: Parameters<ReturnType<typeof client.merchants>['payoutSettings']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMerchantsMerchantIdPayoutSettingsMutationOptions<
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

export function getMerchantsMerchantIdPayoutSettingsPayoutSettingsIdQueryKey(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['payoutSettings']>[0],
) {
  return [
    'merchants',
    '/merchants/{merchantId}/payoutSettings/{payoutSettingsId}',
    params,
    params2,
  ] as const
}

export function getMerchantsMerchantIdPayoutSettingsPayoutSettingsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.merchants>['payoutSettings']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.merchants>['payoutSettings']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['payoutSettings']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.merchants>['payoutSettings']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.merchants>['payoutSettings']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMerchantsMerchantIdPayoutSettingsPayoutSettingsIdQueryKey>
  >({
    queryKey: getMerchantsMerchantIdPayoutSettingsPayoutSettingsIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .merchants(params)
        .payoutSettings(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMerchantsMerchantIdPayoutSettingsPayoutSettingsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.merchants>['payoutSettings']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.merchants>['payoutSettings']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['payoutSettings']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.merchants>['payoutSettings']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantsMerchantIdPayoutSettingsPayoutSettingsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.merchants>['payoutSettings']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMerchantsMerchantIdPayoutSettingsPayoutSettingsIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMerchantsMerchantIdPayoutSettingsPayoutSettingsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.merchants>['payoutSettings']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.merchants>['payoutSettings']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['payoutSettings']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.merchants>['payoutSettings']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantsMerchantIdPayoutSettingsPayoutSettingsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.merchants>['payoutSettings']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMerchantsMerchantIdPayoutSettingsPayoutSettingsIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteMerchantsMerchantIdPayoutSettingsPayoutSettingsIdMutationKey() {
  return [
    'merchants',
    '/merchants/{merchantId}/payoutSettings/{payoutSettingsId}',
    'DELETE',
  ] as const
}

export function getDeleteMerchantsMerchantIdPayoutSettingsPayoutSettingsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.merchants>['payoutSettings']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['payoutSettings']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.merchants>['payoutSettings']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.merchants>['payoutSettings']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.merchants>['payoutSettings']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMerchantsMerchantIdPayoutSettingsPayoutSettingsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .merchants(params)
        .payoutSettings(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMerchantsMerchantIdPayoutSettingsPayoutSettingsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.merchants>['payoutSettings']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['payoutSettings']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.merchants>['payoutSettings']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.merchants>['payoutSettings']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.merchants>['payoutSettings']>['delete']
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
    getDeleteMerchantsMerchantIdPayoutSettingsPayoutSettingsIdMutationOptions<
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

export function getPatchMerchantsMerchantIdPayoutSettingsPayoutSettingsIdMutationKey() {
  return [
    'merchants',
    '/merchants/{merchantId}/payoutSettings/{payoutSettingsId}',
    'PATCH',
  ] as const
}

export function getPatchMerchantsMerchantIdPayoutSettingsPayoutSettingsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.merchants>['payoutSettings']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['payoutSettings']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.merchants>['payoutSettings']>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.merchants>['payoutSettings']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.merchants>['payoutSettings']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchMerchantsMerchantIdPayoutSettingsPayoutSettingsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .merchants(params)
        .payoutSettings(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchMerchantsMerchantIdPayoutSettingsPayoutSettingsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.merchants>['payoutSettings']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['payoutSettings']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.merchants>['payoutSettings']>['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.merchants>['payoutSettings']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.merchants>['payoutSettings']>['patch']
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
  const mutationDefaults = getPatchMerchantsMerchantIdPayoutSettingsPayoutSettingsIdMutationOptions<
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

export function getMerchantsMerchantIdShippingLocationsQueryKey(
  params: Parameters<typeof client.merchants>[0],
  options?: Parameters<ReturnType<typeof client.merchants>['shippingLocations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['merchants', '/merchants/{merchantId}/shippingLocations', params, keyArgs] as const
}

export function getMerchantsMerchantIdShippingLocationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['shippingLocations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['shippingLocations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  options?: Parameters<ReturnType<typeof client.merchants>['shippingLocations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.merchants>['shippingLocations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMerchantsMerchantIdShippingLocationsQueryKey>
  >({
    queryKey: getMerchantsMerchantIdShippingLocationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .merchants(params)
        .shippingLocations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMerchantsMerchantIdShippingLocations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['shippingLocations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['shippingLocations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.merchants>['shippingLocations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantsMerchantIdShippingLocationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.merchants>['shippingLocations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMerchantsMerchantIdShippingLocationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMerchantsMerchantIdShippingLocations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['shippingLocations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['shippingLocations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.merchants>['shippingLocations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantsMerchantIdShippingLocationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.merchants>['shippingLocations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMerchantsMerchantIdShippingLocationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostMerchantsMerchantIdShippingLocationsMutationKey() {
  return ['merchants', '/merchants/{merchantId}/shippingLocations', 'POST'] as const
}

export function getPostMerchantsMerchantIdShippingLocationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['shippingLocations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.merchants>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.merchants>['shippingLocations']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.merchants>['shippingLocations']['post']>[0]
      options?: Parameters<ReturnType<typeof client.merchants>['shippingLocations']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMerchantsMerchantIdShippingLocationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.merchants(params).shippingLocations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMerchantsMerchantIdShippingLocations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['shippingLocations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.merchants>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.merchants>['shippingLocations']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.merchants>['shippingLocations']['post']>[0]
          options?: Parameters<ReturnType<typeof client.merchants>['shippingLocations']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMerchantsMerchantIdShippingLocationsMutationOptions<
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

export function getMerchantsMerchantIdSplitConfigurationsQueryKey(
  params: Parameters<typeof client.merchants>[0],
) {
  return ['merchants', '/merchants/{merchantId}/splitConfigurations', params] as const
}

export function getMerchantsMerchantIdSplitConfigurationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  options?: Parameters<ReturnType<typeof client.merchants>['splitConfigurations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMerchantsMerchantIdSplitConfigurationsQueryKey>
  >({
    queryKey: getMerchantsMerchantIdSplitConfigurationsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .merchants(params)
        .splitConfigurations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMerchantsMerchantIdSplitConfigurations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantsMerchantIdSplitConfigurationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.merchants>['splitConfigurations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMerchantsMerchantIdSplitConfigurationsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMerchantsMerchantIdSplitConfigurations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantsMerchantIdSplitConfigurationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.merchants>['splitConfigurations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMerchantsMerchantIdSplitConfigurationsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostMerchantsMerchantIdSplitConfigurationsMutationKey() {
  return ['merchants', '/merchants/{merchantId}/splitConfigurations', 'POST'] as const
}

export function getPostMerchantsMerchantIdSplitConfigurationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.merchants>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.merchants>['splitConfigurations']['post']>[0]
      options?: Parameters<ReturnType<typeof client.merchants>['splitConfigurations']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMerchantsMerchantIdSplitConfigurationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.merchants(params).splitConfigurations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMerchantsMerchantIdSplitConfigurations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.merchants>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.merchants>['splitConfigurations']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.merchants>['splitConfigurations']['post']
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
  const mutationDefaults = getPostMerchantsMerchantIdSplitConfigurationsMutationOptions<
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

export function getMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdQueryKey(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['splitConfigurations']>[0],
) {
  return [
    'merchants',
    '/merchants/{merchantId}/splitConfigurations/{splitConfigurationId}',
    params,
    params2,
  ] as const
}

export function getMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['splitConfigurations']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdQueryKey>
  >({
    queryKey: getMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .merchants(params)
        .splitConfigurations(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMerchantsMerchantIdSplitConfigurationsSplitConfigurationId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['splitConfigurations']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMerchantsMerchantIdSplitConfigurationsSplitConfigurationId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['splitConfigurations']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdMutationKey() {
  return [
    'merchants',
    '/merchants/{merchantId}/splitConfigurations/{splitConfigurationId}',
    'POST',
  ] as const
}

export function getPostMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['splitConfigurations']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .merchants(params)
        .splitConfigurations(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMerchantsMerchantIdSplitConfigurationsSplitConfigurationId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['splitConfigurations']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['post']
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
    getPostMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdMutationOptions<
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

export function getDeleteMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdMutationKey() {
  return [
    'merchants',
    '/merchants/{merchantId}/splitConfigurations/{splitConfigurationId}',
    'DELETE',
  ] as const
}

export function getDeleteMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['splitConfigurations']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .merchants(params)
        .splitConfigurations(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMerchantsMerchantIdSplitConfigurationsSplitConfigurationId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['splitConfigurations']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['delete']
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
    getDeleteMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdMutationOptions<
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

export function getPatchMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdMutationKey() {
  return [
    'merchants',
    '/merchants/{merchantId}/splitConfigurations/{splitConfigurationId}',
    'PATCH',
  ] as const
}

export function getPatchMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['splitConfigurations']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .merchants(params)
        .splitConfigurations(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchMerchantsMerchantIdSplitConfigurationsSplitConfigurationId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['splitConfigurations']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['patch']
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
    getPatchMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdMutationOptions<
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

export function getDeleteMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdRulesRuleIdMutationKey() {
  return [
    'merchants',
    '/merchants/{merchantId}/splitConfigurations/{splitConfigurationId}/rules/{ruleId}',
    'DELETE',
  ] as const
}

export function getDeleteMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdRulesRuleIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['rules']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['splitConfigurations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['rules']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['rules']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['rules']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['rules']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdRulesRuleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .merchants(params)
        .splitConfigurations(params2)
        .rules(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdRulesRuleId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['rules']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['splitConfigurations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['rules']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['rules']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['rules']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['rules']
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
  const mutationDefaults =
    getDeleteMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdRulesRuleIdMutationOptions<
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

export function getPatchMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdRulesRuleIdMutationKey() {
  return [
    'merchants',
    '/merchants/{merchantId}/splitConfigurations/{splitConfigurationId}/rules/{ruleId}',
    'PATCH',
  ] as const
}

export function getPatchMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdRulesRuleIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['rules']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['splitConfigurations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['rules']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['rules']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['rules']
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['rules']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPatchMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdRulesRuleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .merchants(params)
        .splitConfigurations(params2)
        .rules(params3)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdRulesRuleId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['rules']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['splitConfigurations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['rules']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['rules']
              >['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['rules']
            >['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['rules']
            >['patch']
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
    getPatchMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdRulesRuleIdMutationOptions<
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

export function getPatchMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdRulesRuleIdSplitLogicSplitLogicIdMutationKey() {
  return [
    'merchants',
    '/merchants/{merchantId}/splitConfigurations/{splitConfigurationId}/rules/{ruleId}/splitLogic/{splitLogicId}',
    'PATCH',
  ] as const
}

export function getPatchMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdRulesRuleIdSplitLogicSplitLogicIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['rules']
          >['splitLogic']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['splitConfigurations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['rules']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['rules']
    >['splitLogic']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['rules']
            >['splitLogic']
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
            ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['rules']
          >['splitLogic']
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['rules']
          >['splitLogic']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPatchMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdRulesRuleIdSplitLogicSplitLogicIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .merchants(params)
        .splitConfigurations(params2)
        .rules(params3)
        .splitLogic(params4)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdRulesRuleIdSplitLogicSplitLogicId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['rules']
          >['splitLogic']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['splitConfigurations']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['rules']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['rules']
    >['splitLogic']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['rules']
                >['splitLogic']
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
                ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['rules']
              >['splitLogic']
            >['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['rules']
              >['splitLogic']
            >['patch']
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
    getPatchMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdRulesRuleIdSplitLogicSplitLogicIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMerchantsMerchantIdStoresQueryKey(
  params: Parameters<typeof client.merchants>[0],
  options?: Parameters<ReturnType<typeof client.merchants>['stores']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['merchants', '/merchants/{merchantId}/stores', params, keyArgs] as const
}

export function getMerchantsMerchantIdStoresQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['stores']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['stores']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  options?: Parameters<ReturnType<typeof client.merchants>['stores']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.merchants>['stores']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMerchantsMerchantIdStoresQueryKey>
  >({
    queryKey: getMerchantsMerchantIdStoresQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .merchants(params)
        .stores.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMerchantsMerchantIdStores<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['stores']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['stores']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.merchants>['stores']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantsMerchantIdStoresQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.merchants>['stores']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMerchantsMerchantIdStoresQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMerchantsMerchantIdStores<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['stores']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['stores']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.merchants>['stores']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantsMerchantIdStoresQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.merchants>['stores']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMerchantsMerchantIdStoresQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostMerchantsMerchantIdStoresMutationKey() {
  return ['merchants', '/merchants/{merchantId}/stores', 'POST'] as const
}

export function getPostMerchantsMerchantIdStoresMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['stores']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.merchants>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.merchants>['stores']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.merchants>['stores']['post']>[0]
      options?: Parameters<ReturnType<typeof client.merchants>['stores']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMerchantsMerchantIdStoresMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.merchants(params).stores.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMerchantsMerchantIdStores<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['stores']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.merchants>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.merchants>['stores']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.merchants>['stores']['post']>[0]
          options?: Parameters<ReturnType<typeof client.merchants>['stores']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMerchantsMerchantIdStoresMutationOptions<TError, TOnMutateResult>(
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

export function getMerchantsMerchantIdStoresReferenceTerminalLogosQueryKey(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['stores']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.merchants>['stores']>['terminalLogos']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'merchants',
    '/merchants/{merchantId}/stores/{reference}/terminalLogos',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getMerchantsMerchantIdStoresReferenceTerminalLogosQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.merchants>['stores']>['terminalLogos']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.merchants>['stores']>['terminalLogos']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['stores']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.merchants>['stores']>['terminalLogos']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.merchants>['stores']>['terminalLogos']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMerchantsMerchantIdStoresReferenceTerminalLogosQueryKey>
  >({
    queryKey: getMerchantsMerchantIdStoresReferenceTerminalLogosQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .merchants(params)
        .stores(params2)
        .terminalLogos.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMerchantsMerchantIdStoresReferenceTerminalLogos<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.merchants>['stores']>['terminalLogos']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.merchants>['stores']>['terminalLogos']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['stores']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.merchants>['stores']>['terminalLogos']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantsMerchantIdStoresReferenceTerminalLogosQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.merchants>['stores']>['terminalLogos']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getMerchantsMerchantIdStoresReferenceTerminalLogosQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMerchantsMerchantIdStoresReferenceTerminalLogos<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.merchants>['stores']>['terminalLogos']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.merchants>['stores']>['terminalLogos']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['stores']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.merchants>['stores']>['terminalLogos']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantsMerchantIdStoresReferenceTerminalLogosQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.merchants>['stores']>['terminalLogos']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getMerchantsMerchantIdStoresReferenceTerminalLogosQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchMerchantsMerchantIdStoresReferenceTerminalLogosMutationKey() {
  return ['merchants', '/merchants/{merchantId}/stores/{reference}/terminalLogos', 'PATCH'] as const
}

export function getPatchMerchantsMerchantIdStoresReferenceTerminalLogosMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.merchants>['stores']>['terminalLogos']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['stores']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.merchants>['stores']>['terminalLogos']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.merchants>['stores']>['terminalLogos']['patch']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.merchants>['stores']>['terminalLogos']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchMerchantsMerchantIdStoresReferenceTerminalLogosMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .merchants(params)
        .stores(params2)
        .terminalLogos.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchMerchantsMerchantIdStoresReferenceTerminalLogos<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.merchants>['stores']>['terminalLogos']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['stores']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.merchants>['stores']>['terminalLogos']['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.merchants>['stores']>['terminalLogos']['patch']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client.merchants>['stores']>['terminalLogos']['patch']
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
  const mutationDefaults = getPatchMerchantsMerchantIdStoresReferenceTerminalLogosMutationOptions<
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

export function getMerchantsMerchantIdStoresReferenceTerminalSettingsQueryKey(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['stores']>[0],
) {
  return [
    'merchants',
    '/merchants/{merchantId}/stores/{reference}/terminalSettings',
    params,
    params2,
  ] as const
}

export function getMerchantsMerchantIdStoresReferenceTerminalSettingsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.merchants>['stores']>['terminalSettings']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.merchants>['stores']>['terminalSettings']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['stores']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.merchants>['stores']>['terminalSettings']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.merchants>['stores']>['terminalSettings']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMerchantsMerchantIdStoresReferenceTerminalSettingsQueryKey>
  >({
    queryKey: getMerchantsMerchantIdStoresReferenceTerminalSettingsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .merchants(params)
        .stores(params2)
        .terminalSettings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMerchantsMerchantIdStoresReferenceTerminalSettings<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.merchants>['stores']>['terminalSettings']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.merchants>['stores']>['terminalSettings']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['stores']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.merchants>['stores']>['terminalSettings']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantsMerchantIdStoresReferenceTerminalSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.merchants>['stores']>['terminalSettings']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMerchantsMerchantIdStoresReferenceTerminalSettingsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMerchantsMerchantIdStoresReferenceTerminalSettings<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.merchants>['stores']>['terminalSettings']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.merchants>['stores']>['terminalSettings']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['stores']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.merchants>['stores']>['terminalSettings']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantsMerchantIdStoresReferenceTerminalSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.merchants>['stores']>['terminalSettings']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMerchantsMerchantIdStoresReferenceTerminalSettingsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchMerchantsMerchantIdStoresReferenceTerminalSettingsMutationKey() {
  return [
    'merchants',
    '/merchants/{merchantId}/stores/{reference}/terminalSettings',
    'PATCH',
  ] as const
}

export function getPatchMerchantsMerchantIdStoresReferenceTerminalSettingsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.merchants>['stores']>['terminalSettings']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['stores']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.merchants>['stores']>['terminalSettings']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.merchants>['stores']>['terminalSettings']['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.merchants>['stores']>['terminalSettings']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchMerchantsMerchantIdStoresReferenceTerminalSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .merchants(params)
        .stores(params2)
        .terminalSettings.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchMerchantsMerchantIdStoresReferenceTerminalSettings<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.merchants>['stores']>['terminalSettings']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['stores']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.merchants>['stores']>['terminalSettings']['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.merchants>['stores']>['terminalSettings']['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.merchants>['stores']>['terminalSettings']['patch']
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
    getPatchMerchantsMerchantIdStoresReferenceTerminalSettingsMutationOptions<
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

export function getMerchantsMerchantIdStoresStoreIdQueryKey(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['stores']>[0],
) {
  return ['merchants', '/merchants/{merchantId}/stores/{storeId}', params, params2] as const
}

export function getMerchantsMerchantIdStoresStoreIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.merchants>['stores']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.merchants>['stores']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['stores']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.merchants>['stores']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.merchants>['stores']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMerchantsMerchantIdStoresStoreIdQueryKey>
  >({
    queryKey: getMerchantsMerchantIdStoresStoreIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .merchants(params)
        .stores(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMerchantsMerchantIdStoresStoreId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.merchants>['stores']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.merchants>['stores']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['stores']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.merchants>['stores']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantsMerchantIdStoresStoreIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.merchants>['stores']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMerchantsMerchantIdStoresStoreIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMerchantsMerchantIdStoresStoreId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.merchants>['stores']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.merchants>['stores']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['stores']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.merchants>['stores']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantsMerchantIdStoresStoreIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.merchants>['stores']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMerchantsMerchantIdStoresStoreIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchMerchantsMerchantIdStoresStoreIdMutationKey() {
  return ['merchants', '/merchants/{merchantId}/stores/{storeId}', 'PATCH'] as const
}

export function getPatchMerchantsMerchantIdStoresStoreIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.merchants>['stores']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['stores']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.merchants>['stores']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.merchants>['stores']>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.merchants>['stores']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchMerchantsMerchantIdStoresStoreIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.merchants(params).stores(params2).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchMerchantsMerchantIdStoresStoreId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.merchants>['stores']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['stores']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.merchants>['stores']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.merchants>['stores']>['patch']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.merchants>['stores']>['patch']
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
  const mutationDefaults = getPatchMerchantsMerchantIdStoresStoreIdMutationOptions<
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

export function getMerchantsMerchantIdTerminalLogosQueryKey(
  params: Parameters<typeof client.merchants>[0],
  options: Parameters<ReturnType<typeof client.merchants>['terminalLogos']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['merchants', '/merchants/{merchantId}/terminalLogos', params, keyArgs] as const
}

export function getMerchantsMerchantIdTerminalLogosQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalLogos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalLogos']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  options: Parameters<ReturnType<typeof client.merchants>['terminalLogos']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalLogos']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMerchantsMerchantIdTerminalLogosQueryKey>
  >({
    queryKey: getMerchantsMerchantIdTerminalLogosQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .merchants(params)
        .terminalLogos.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMerchantsMerchantIdTerminalLogos<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalLogos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalLogos']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalLogos']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantsMerchantIdTerminalLogosQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.merchants>['terminalLogos']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getMerchantsMerchantIdTerminalLogosQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMerchantsMerchantIdTerminalLogos<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalLogos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalLogos']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalLogos']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantsMerchantIdTerminalLogosQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.merchants>['terminalLogos']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getMerchantsMerchantIdTerminalLogosQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchMerchantsMerchantIdTerminalLogosMutationKey() {
  return ['merchants', '/merchants/{merchantId}/terminalLogos', 'PATCH'] as const
}

export function getPatchMerchantsMerchantIdTerminalLogosMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalLogos']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.merchants>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalLogos']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.merchants>['terminalLogos']['patch']>[0]
      options: Parameters<ReturnType<typeof client.merchants>['terminalLogos']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchMerchantsMerchantIdTerminalLogosMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.merchants(params).terminalLogos.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchMerchantsMerchantIdTerminalLogos<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalLogos']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.merchants>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalLogos']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.merchants>['terminalLogos']['patch']>[0]
          options: Parameters<ReturnType<typeof client.merchants>['terminalLogos']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchMerchantsMerchantIdTerminalLogosMutationOptions<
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

export function getMerchantsMerchantIdTerminalModelsQueryKey(
  params: Parameters<typeof client.merchants>[0],
) {
  return ['merchants', '/merchants/{merchantId}/terminalModels', params] as const
}

export function getMerchantsMerchantIdTerminalModelsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalModels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalModels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  options?: Parameters<ReturnType<typeof client.merchants>['terminalModels']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalModels']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMerchantsMerchantIdTerminalModelsQueryKey>
  >({
    queryKey: getMerchantsMerchantIdTerminalModelsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .merchants(params)
        .terminalModels.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMerchantsMerchantIdTerminalModels<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalModels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalModels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalModels']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantsMerchantIdTerminalModelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.merchants>['terminalModels']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMerchantsMerchantIdTerminalModelsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMerchantsMerchantIdTerminalModels<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalModels']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalModels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalModels']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantsMerchantIdTerminalModelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.merchants>['terminalModels']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMerchantsMerchantIdTerminalModelsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMerchantsMerchantIdTerminalOrdersQueryKey(
  params: Parameters<typeof client.merchants>[0],
  options?: Parameters<ReturnType<typeof client.merchants>['terminalOrders']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['merchants', '/merchants/{merchantId}/terminalOrders', params, keyArgs] as const
}

export function getMerchantsMerchantIdTerminalOrdersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalOrders']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalOrders']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  options?: Parameters<ReturnType<typeof client.merchants>['terminalOrders']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalOrders']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMerchantsMerchantIdTerminalOrdersQueryKey>
  >({
    queryKey: getMerchantsMerchantIdTerminalOrdersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .merchants(params)
        .terminalOrders.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMerchantsMerchantIdTerminalOrders<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalOrders']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalOrders']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalOrders']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantsMerchantIdTerminalOrdersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.merchants>['terminalOrders']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMerchantsMerchantIdTerminalOrdersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMerchantsMerchantIdTerminalOrders<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalOrders']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalOrders']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalOrders']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantsMerchantIdTerminalOrdersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.merchants>['terminalOrders']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMerchantsMerchantIdTerminalOrdersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostMerchantsMerchantIdTerminalOrdersMutationKey() {
  return ['merchants', '/merchants/{merchantId}/terminalOrders', 'POST'] as const
}

export function getPostMerchantsMerchantIdTerminalOrdersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalOrders']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.merchants>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalOrders']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.merchants>['terminalOrders']['post']>[0]
      options?: Parameters<ReturnType<typeof client.merchants>['terminalOrders']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMerchantsMerchantIdTerminalOrdersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.merchants(params).terminalOrders.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMerchantsMerchantIdTerminalOrders<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalOrders']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.merchants>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalOrders']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.merchants>['terminalOrders']['post']>[0]
          options?: Parameters<ReturnType<typeof client.merchants>['terminalOrders']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMerchantsMerchantIdTerminalOrdersMutationOptions<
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

export function getMerchantsMerchantIdTerminalOrdersOrderIdQueryKey(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['terminalOrders']>[0],
) {
  return ['merchants', '/merchants/{merchantId}/terminalOrders/{orderId}', params, params2] as const
}

export function getMerchantsMerchantIdTerminalOrdersOrderIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.merchants>['terminalOrders']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.merchants>['terminalOrders']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['terminalOrders']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.merchants>['terminalOrders']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.merchants>['terminalOrders']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMerchantsMerchantIdTerminalOrdersOrderIdQueryKey>
  >({
    queryKey: getMerchantsMerchantIdTerminalOrdersOrderIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .merchants(params)
        .terminalOrders(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMerchantsMerchantIdTerminalOrdersOrderId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.merchants>['terminalOrders']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.merchants>['terminalOrders']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['terminalOrders']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.merchants>['terminalOrders']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantsMerchantIdTerminalOrdersOrderIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.merchants>['terminalOrders']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMerchantsMerchantIdTerminalOrdersOrderIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMerchantsMerchantIdTerminalOrdersOrderId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.merchants>['terminalOrders']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.merchants>['terminalOrders']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['terminalOrders']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.merchants>['terminalOrders']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantsMerchantIdTerminalOrdersOrderIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.merchants>['terminalOrders']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMerchantsMerchantIdTerminalOrdersOrderIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchMerchantsMerchantIdTerminalOrdersOrderIdMutationKey() {
  return ['merchants', '/merchants/{merchantId}/terminalOrders/{orderId}', 'PATCH'] as const
}

export function getPatchMerchantsMerchantIdTerminalOrdersOrderIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.merchants>['terminalOrders']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['terminalOrders']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.merchants>['terminalOrders']>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.merchants>['terminalOrders']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.merchants>['terminalOrders']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchMerchantsMerchantIdTerminalOrdersOrderIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .merchants(params)
        .terminalOrders(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchMerchantsMerchantIdTerminalOrdersOrderId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.merchants>['terminalOrders']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['terminalOrders']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.merchants>['terminalOrders']>['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.merchants>['terminalOrders']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.merchants>['terminalOrders']>['patch']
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
  const mutationDefaults = getPatchMerchantsMerchantIdTerminalOrdersOrderIdMutationOptions<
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

export function getPostMerchantsMerchantIdTerminalOrdersOrderIdCancelMutationKey() {
  return ['merchants', '/merchants/{merchantId}/terminalOrders/{orderId}/cancel', 'POST'] as const
}

export function getPostMerchantsMerchantIdTerminalOrdersOrderIdCancelMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.merchants>['terminalOrders']>['cancel']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['terminalOrders']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.merchants>['terminalOrders']>['cancel']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.merchants>['terminalOrders']>['cancel']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.merchants>['terminalOrders']>['cancel']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMerchantsMerchantIdTerminalOrdersOrderIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .merchants(params)
        .terminalOrders(params2)
        .cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMerchantsMerchantIdTerminalOrdersOrderIdCancel<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.merchants>['terminalOrders']>['cancel']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['terminalOrders']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.merchants>['terminalOrders']>['cancel']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.merchants>['terminalOrders']>['cancel']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.merchants>['terminalOrders']>['cancel']['post']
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
  const mutationDefaults = getPostMerchantsMerchantIdTerminalOrdersOrderIdCancelMutationOptions<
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

export function getMerchantsMerchantIdTerminalProductsQueryKey(
  params: Parameters<typeof client.merchants>[0],
  options: Parameters<ReturnType<typeof client.merchants>['terminalProducts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['merchants', '/merchants/{merchantId}/terminalProducts', params, keyArgs] as const
}

export function getMerchantsMerchantIdTerminalProductsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalProducts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalProducts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  options: Parameters<ReturnType<typeof client.merchants>['terminalProducts']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalProducts']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMerchantsMerchantIdTerminalProductsQueryKey>
  >({
    queryKey: getMerchantsMerchantIdTerminalProductsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .merchants(params)
        .terminalProducts.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMerchantsMerchantIdTerminalProducts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalProducts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalProducts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalProducts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantsMerchantIdTerminalProductsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.merchants>['terminalProducts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getMerchantsMerchantIdTerminalProductsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMerchantsMerchantIdTerminalProducts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalProducts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalProducts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalProducts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantsMerchantIdTerminalProductsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.merchants>['terminalProducts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getMerchantsMerchantIdTerminalProductsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMerchantsMerchantIdTerminalSettingsQueryKey(
  params: Parameters<typeof client.merchants>[0],
) {
  return ['merchants', '/merchants/{merchantId}/terminalSettings', params] as const
}

export function getMerchantsMerchantIdTerminalSettingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalSettings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalSettings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  options?: Parameters<ReturnType<typeof client.merchants>['terminalSettings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalSettings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMerchantsMerchantIdTerminalSettingsQueryKey>
  >({
    queryKey: getMerchantsMerchantIdTerminalSettingsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .merchants(params)
        .terminalSettings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMerchantsMerchantIdTerminalSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalSettings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalSettings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalSettings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantsMerchantIdTerminalSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.merchants>['terminalSettings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMerchantsMerchantIdTerminalSettingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMerchantsMerchantIdTerminalSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalSettings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalSettings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalSettings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantsMerchantIdTerminalSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.merchants>['terminalSettings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMerchantsMerchantIdTerminalSettingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchMerchantsMerchantIdTerminalSettingsMutationKey() {
  return ['merchants', '/merchants/{merchantId}/terminalSettings', 'PATCH'] as const
}

export function getPatchMerchantsMerchantIdTerminalSettingsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalSettings']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.merchants>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalSettings']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.merchants>['terminalSettings']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.merchants>['terminalSettings']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchMerchantsMerchantIdTerminalSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.merchants(params).terminalSettings.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchMerchantsMerchantIdTerminalSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalSettings']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.merchants>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalSettings']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.merchants>['terminalSettings']['patch']>[0]
          options?: Parameters<ReturnType<typeof client.merchants>['terminalSettings']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchMerchantsMerchantIdTerminalSettingsMutationOptions<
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

export function getMerchantsMerchantIdUsersQueryKey(
  params: Parameters<typeof client.merchants>[0],
  options?: Parameters<ReturnType<typeof client.merchants>['users']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['merchants', '/merchants/{merchantId}/users', params, keyArgs] as const
}

export function getMerchantsMerchantIdUsersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  options?: Parameters<ReturnType<typeof client.merchants>['users']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.merchants>['users']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMerchantsMerchantIdUsersQueryKey>
  >({
    queryKey: getMerchantsMerchantIdUsersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .merchants(params)
        .users.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMerchantsMerchantIdUsers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.merchants>['users']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantsMerchantIdUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.merchants>['users']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMerchantsMerchantIdUsersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMerchantsMerchantIdUsers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.merchants>['users']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantsMerchantIdUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.merchants>['users']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMerchantsMerchantIdUsersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostMerchantsMerchantIdUsersMutationKey() {
  return ['merchants', '/merchants/{merchantId}/users', 'POST'] as const
}

export function getPostMerchantsMerchantIdUsersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['users']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.merchants>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.merchants>['users']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.merchants>['users']['post']>[0]
      options?: Parameters<ReturnType<typeof client.merchants>['users']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMerchantsMerchantIdUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.merchants(params).users.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMerchantsMerchantIdUsers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['users']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.merchants>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.merchants>['users']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.merchants>['users']['post']>[0]
          options?: Parameters<ReturnType<typeof client.merchants>['users']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMerchantsMerchantIdUsersMutationOptions<TError, TOnMutateResult>(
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

export function getMerchantsMerchantIdUsersUserIdQueryKey(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['users']>[0],
) {
  return ['merchants', '/merchants/{merchantId}/users/{userId}', params, params2] as const
}

export function getMerchantsMerchantIdUsersUserIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.merchants>['users']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.merchants>['users']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['users']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.merchants>['users']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.merchants>['users']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMerchantsMerchantIdUsersUserIdQueryKey>
  >({
    queryKey: getMerchantsMerchantIdUsersUserIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .merchants(params)
        .users(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMerchantsMerchantIdUsersUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.merchants>['users']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.merchants>['users']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['users']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.merchants>['users']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantsMerchantIdUsersUserIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.merchants>['users']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMerchantsMerchantIdUsersUserIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMerchantsMerchantIdUsersUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.merchants>['users']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.merchants>['users']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['users']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.merchants>['users']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantsMerchantIdUsersUserIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.merchants>['users']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMerchantsMerchantIdUsersUserIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchMerchantsMerchantIdUsersUserIdMutationKey() {
  return ['merchants', '/merchants/{merchantId}/users/{userId}', 'PATCH'] as const
}

export function getPatchMerchantsMerchantIdUsersUserIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.merchants>['users']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['users']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.merchants>['users']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.merchants>['users']>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.merchants>['users']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchMerchantsMerchantIdUsersUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.merchants(params).users(params2).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchMerchantsMerchantIdUsersUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.merchants>['users']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['users']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.merchants>['users']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.merchants>['users']>['patch']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.merchants>['users']>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchMerchantsMerchantIdUsersUserIdMutationOptions<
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

export function getMerchantsMerchantIdWebhooksQueryKey(
  params: Parameters<typeof client.merchants>[0],
  options?: Parameters<ReturnType<typeof client.merchants>['webhooks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['merchants', '/merchants/{merchantId}/webhooks', params, keyArgs] as const
}

export function getMerchantsMerchantIdWebhooksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['webhooks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['webhooks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  options?: Parameters<ReturnType<typeof client.merchants>['webhooks']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.merchants>['webhooks']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMerchantsMerchantIdWebhooksQueryKey>
  >({
    queryKey: getMerchantsMerchantIdWebhooksQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .merchants(params)
        .webhooks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMerchantsMerchantIdWebhooks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['webhooks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['webhooks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.merchants>['webhooks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantsMerchantIdWebhooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.merchants>['webhooks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMerchantsMerchantIdWebhooksQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMerchantsMerchantIdWebhooks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['webhooks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['webhooks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.merchants>['webhooks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantsMerchantIdWebhooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.merchants>['webhooks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMerchantsMerchantIdWebhooksQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostMerchantsMerchantIdWebhooksMutationKey() {
  return ['merchants', '/merchants/{merchantId}/webhooks', 'POST'] as const
}

export function getPostMerchantsMerchantIdWebhooksMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['webhooks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.merchants>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.merchants>['webhooks']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.merchants>['webhooks']['post']>[0]
      options?: Parameters<ReturnType<typeof client.merchants>['webhooks']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMerchantsMerchantIdWebhooksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.merchants(params).webhooks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMerchantsMerchantIdWebhooks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['webhooks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.merchants>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.merchants>['webhooks']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.merchants>['webhooks']['post']>[0]
          options?: Parameters<ReturnType<typeof client.merchants>['webhooks']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMerchantsMerchantIdWebhooksMutationOptions<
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

export function getMerchantsMerchantIdWebhooksWebhookIdQueryKey(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['webhooks']>[0],
) {
  return ['merchants', '/merchants/{merchantId}/webhooks/{webhookId}', params, params2] as const
}

export function getMerchantsMerchantIdWebhooksWebhookIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.merchants>['webhooks']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.merchants>['webhooks']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['webhooks']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.merchants>['webhooks']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.merchants>['webhooks']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMerchantsMerchantIdWebhooksWebhookIdQueryKey>
  >({
    queryKey: getMerchantsMerchantIdWebhooksWebhookIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .merchants(params)
        .webhooks(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMerchantsMerchantIdWebhooksWebhookId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.merchants>['webhooks']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.merchants>['webhooks']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['webhooks']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.merchants>['webhooks']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantsMerchantIdWebhooksWebhookIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.merchants>['webhooks']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMerchantsMerchantIdWebhooksWebhookIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMerchantsMerchantIdWebhooksWebhookId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.merchants>['webhooks']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.merchants>['webhooks']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['webhooks']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.merchants>['webhooks']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantsMerchantIdWebhooksWebhookIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.merchants>['webhooks']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMerchantsMerchantIdWebhooksWebhookIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteMerchantsMerchantIdWebhooksWebhookIdMutationKey() {
  return ['merchants', '/merchants/{merchantId}/webhooks/{webhookId}', 'DELETE'] as const
}

export function getDeleteMerchantsMerchantIdWebhooksWebhookIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.merchants>['webhooks']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['webhooks']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.merchants>['webhooks']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.merchants>['webhooks']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.merchants>['webhooks']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMerchantsMerchantIdWebhooksWebhookIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.merchants(params).webhooks(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMerchantsMerchantIdWebhooksWebhookId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.merchants>['webhooks']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['webhooks']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.merchants>['webhooks']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.merchants>['webhooks']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.merchants>['webhooks']>['delete']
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
  const mutationDefaults = getDeleteMerchantsMerchantIdWebhooksWebhookIdMutationOptions<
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

export function getPatchMerchantsMerchantIdWebhooksWebhookIdMutationKey() {
  return ['merchants', '/merchants/{merchantId}/webhooks/{webhookId}', 'PATCH'] as const
}

export function getPatchMerchantsMerchantIdWebhooksWebhookIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.merchants>['webhooks']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['webhooks']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.merchants>['webhooks']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.merchants>['webhooks']>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.merchants>['webhooks']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchMerchantsMerchantIdWebhooksWebhookIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.merchants(params).webhooks(params2).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchMerchantsMerchantIdWebhooksWebhookId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.merchants>['webhooks']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['webhooks']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.merchants>['webhooks']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.merchants>['webhooks']>['patch']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.merchants>['webhooks']>['patch']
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
  const mutationDefaults = getPatchMerchantsMerchantIdWebhooksWebhookIdMutationOptions<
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

export function getPostMerchantsMerchantIdWebhooksWebhookIdGenerateHmacMutationKey() {
  return ['merchants', '/merchants/{merchantId}/webhooks/{webhookId}/generateHmac', 'POST'] as const
}

export function getPostMerchantsMerchantIdWebhooksWebhookIdGenerateHmacMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.merchants>['webhooks']>['generateHmac']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['webhooks']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.merchants>['webhooks']>['generateHmac']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.merchants>['webhooks']>['generateHmac']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.merchants>['webhooks']>['generateHmac']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMerchantsMerchantIdWebhooksWebhookIdGenerateHmacMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .merchants(params)
        .webhooks(params2)
        .generateHmac.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMerchantsMerchantIdWebhooksWebhookIdGenerateHmac<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.merchants>['webhooks']>['generateHmac']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['webhooks']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.merchants>['webhooks']>['generateHmac']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.merchants>['webhooks']>['generateHmac']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.merchants>['webhooks']>['generateHmac']['post']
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
  const mutationDefaults = getPostMerchantsMerchantIdWebhooksWebhookIdGenerateHmacMutationOptions<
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

export function getPostMerchantsMerchantIdWebhooksWebhookIdTestMutationKey() {
  return ['merchants', '/merchants/{merchantId}/webhooks/{webhookId}/test', 'POST'] as const
}

export function getPostMerchantsMerchantIdWebhooksWebhookIdTestMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.merchants>['webhooks']>['test']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['webhooks']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.merchants>['webhooks']>['test']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.merchants>['webhooks']>['test']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.merchants>['webhooks']>['test']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMerchantsMerchantIdWebhooksWebhookIdTestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .merchants(params)
        .webhooks(params2)
        .test.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMerchantsMerchantIdWebhooksWebhookIdTest<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.merchants>['webhooks']>['test']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['webhooks']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.merchants>['webhooks']>['test']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.merchants>['webhooks']>['test']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.merchants>['webhooks']>['test']['post']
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
  const mutationDefaults = getPostMerchantsMerchantIdWebhooksWebhookIdTestMutationOptions<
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

export function getStoresQueryKey(options?: Parameters<typeof client.stores.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stores', '/stores', keyArgs] as const
}

export function getStoresQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.stores.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stores.get>>['error'], null>,
>(options?: Parameters<typeof client.stores.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.stores.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStoresQueryKey>
  >({
    queryKey: getStoresQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.stores.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStores<
  TData = Extract<Awaited<ReturnType<typeof client.stores.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stores.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.stores.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStoresQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stores.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStoresQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStores<
  TData = Extract<Awaited<ReturnType<typeof client.stores.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stores.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.stores.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStoresQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stores.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStoresQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostStoresMutationKey() {
  return ['stores', '/stores', 'POST'] as const
}

export function getPostStoresMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.stores.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.stores.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.stores.post>[0]
      options?: Parameters<typeof client.stores.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStoresMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.stores.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostStores<
  TError = Exclude<Awaited<ReturnType<typeof client.stores.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.stores.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.stores.post>[0]
          options?: Parameters<typeof client.stores.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostStoresMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getStoresStoreIdQueryKey(params: Parameters<typeof client.stores>[0]) {
  return ['stores', '/stores/{storeId}', params] as const
}

export function getStoresStoreIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.stores>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.stores>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.stores>[0],
  options?: Parameters<ReturnType<typeof client.stores>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.stores>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStoresStoreIdQueryKey>
  >({
    queryKey: getStoresStoreIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .stores(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useStoresStoreId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.stores>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.stores>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.stores>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.stores>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStoresStoreIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.stores>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStoresStoreIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStoresStoreId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.stores>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.stores>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.stores>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.stores>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStoresStoreIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.stores>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStoresStoreIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPatchStoresStoreIdMutationKey() {
  return ['stores', '/stores/{storeId}', 'PATCH'] as const
}

export function getPatchStoresStoreIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.stores>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.stores>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.stores>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.stores>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.stores>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchStoresStoreIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.stores(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchStoresStoreId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.stores>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.stores>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.stores>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.stores>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.stores>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchStoresStoreIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getStoresStoreIdTerminalLogosQueryKey(
  params: Parameters<typeof client.stores>[0],
  options: Parameters<ReturnType<typeof client.stores>['terminalLogos']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stores', '/stores/{storeId}/terminalLogos', params, keyArgs] as const
}

export function getStoresStoreIdTerminalLogosQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.stores>['terminalLogos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.stores>['terminalLogos']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.stores>[0],
  options: Parameters<ReturnType<typeof client.stores>['terminalLogos']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.stores>['terminalLogos']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStoresStoreIdTerminalLogosQueryKey>
  >({
    queryKey: getStoresStoreIdTerminalLogosQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .stores(params)
        .terminalLogos.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useStoresStoreIdTerminalLogos<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.stores>['terminalLogos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.stores>['terminalLogos']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.stores>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.stores>['terminalLogos']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStoresStoreIdTerminalLogosQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.stores>['terminalLogos']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getStoresStoreIdTerminalLogosQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseStoresStoreIdTerminalLogos<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.stores>['terminalLogos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.stores>['terminalLogos']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.stores>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.stores>['terminalLogos']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStoresStoreIdTerminalLogosQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.stores>['terminalLogos']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getStoresStoreIdTerminalLogosQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchStoresStoreIdTerminalLogosMutationKey() {
  return ['stores', '/stores/{storeId}/terminalLogos', 'PATCH'] as const
}

export function getPatchStoresStoreIdTerminalLogosMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.stores>['terminalLogos']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.stores>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.stores>['terminalLogos']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.stores>['terminalLogos']['patch']>[0]
      options: Parameters<ReturnType<typeof client.stores>['terminalLogos']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchStoresStoreIdTerminalLogosMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.stores(params).terminalLogos.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchStoresStoreIdTerminalLogos<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.stores>['terminalLogos']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.stores>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.stores>['terminalLogos']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.stores>['terminalLogos']['patch']>[0]
          options: Parameters<ReturnType<typeof client.stores>['terminalLogos']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchStoresStoreIdTerminalLogosMutationOptions<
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

export function getStoresStoreIdTerminalSettingsQueryKey(
  params: Parameters<typeof client.stores>[0],
) {
  return ['stores', '/stores/{storeId}/terminalSettings', params] as const
}

export function getStoresStoreIdTerminalSettingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.stores>['terminalSettings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.stores>['terminalSettings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.stores>[0],
  options?: Parameters<ReturnType<typeof client.stores>['terminalSettings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.stores>['terminalSettings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStoresStoreIdTerminalSettingsQueryKey>
  >({
    queryKey: getStoresStoreIdTerminalSettingsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .stores(params)
        .terminalSettings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useStoresStoreIdTerminalSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.stores>['terminalSettings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.stores>['terminalSettings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.stores>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.stores>['terminalSettings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStoresStoreIdTerminalSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.stores>['terminalSettings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getStoresStoreIdTerminalSettingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseStoresStoreIdTerminalSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.stores>['terminalSettings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.stores>['terminalSettings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.stores>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.stores>['terminalSettings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStoresStoreIdTerminalSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.stores>['terminalSettings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getStoresStoreIdTerminalSettingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchStoresStoreIdTerminalSettingsMutationKey() {
  return ['stores', '/stores/{storeId}/terminalSettings', 'PATCH'] as const
}

export function getPatchStoresStoreIdTerminalSettingsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.stores>['terminalSettings']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.stores>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.stores>['terminalSettings']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.stores>['terminalSettings']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.stores>['terminalSettings']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchStoresStoreIdTerminalSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.stores(params).terminalSettings.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchStoresStoreIdTerminalSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.stores>['terminalSettings']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.stores>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.stores>['terminalSettings']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.stores>['terminalSettings']['patch']>[0]
          options?: Parameters<ReturnType<typeof client.stores>['terminalSettings']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchStoresStoreIdTerminalSettingsMutationOptions<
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

export function getTerminalsQueryKey(options?: Parameters<typeof client.terminals.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['terminals', '/terminals', keyArgs] as const
}

export function getTerminalsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.terminals.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.terminals.get>>['error'], null>,
>(options?: Parameters<typeof client.terminals.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.terminals.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTerminalsQueryKey>
  >({
    queryKey: getTerminalsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.terminals.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTerminals<
  TData = Extract<Awaited<ReturnType<typeof client.terminals.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.terminals.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.terminals.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTerminalsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.terminals.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTerminalsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTerminals<
  TData = Extract<Awaited<ReturnType<typeof client.terminals.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.terminals.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.terminals.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTerminalsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.terminals.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTerminalsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostTerminalsScheduleActionsMutationKey() {
  return ['terminals', '/terminals/scheduleActions', 'POST'] as const
}

export function getPostTerminalsScheduleActionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.terminals.scheduleActions.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.terminals.scheduleActions.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.terminals.scheduleActions.post>[0]
      options?: Parameters<typeof client.terminals.scheduleActions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTerminalsScheduleActionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.terminals.scheduleActions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTerminalsScheduleActions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.terminals.scheduleActions.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.terminals.scheduleActions.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.terminals.scheduleActions.post>[0]
          options?: Parameters<typeof client.terminals.scheduleActions.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTerminalsScheduleActionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostTerminalsTerminalIdReassignMutationKey() {
  return ['terminals', '/terminals/{terminalId}/reassign', 'POST'] as const
}

export function getPostTerminalsTerminalIdReassignMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.terminals>['reassign']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.terminals>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.terminals>['reassign']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.terminals>['reassign']['post']>[0]
      options?: Parameters<ReturnType<typeof client.terminals>['reassign']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTerminalsTerminalIdReassignMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.terminals(params).reassign.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTerminalsTerminalIdReassign<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.terminals>['reassign']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.terminals>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.terminals>['reassign']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.terminals>['reassign']['post']>[0]
          options?: Parameters<ReturnType<typeof client.terminals>['reassign']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTerminalsTerminalIdReassignMutationOptions<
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

export function getTerminalsTerminalIdTerminalLogosQueryKey(
  params: Parameters<typeof client.terminals>[0],
) {
  return ['terminals', '/terminals/{terminalId}/terminalLogos', params] as const
}

export function getTerminalsTerminalIdTerminalLogosQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.terminals>['terminalLogos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.terminals>['terminalLogos']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.terminals>[0],
  options?: Parameters<ReturnType<typeof client.terminals>['terminalLogos']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.terminals>['terminalLogos']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTerminalsTerminalIdTerminalLogosQueryKey>
  >({
    queryKey: getTerminalsTerminalIdTerminalLogosQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .terminals(params)
        .terminalLogos.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTerminalsTerminalIdTerminalLogos<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.terminals>['terminalLogos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.terminals>['terminalLogos']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.terminals>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.terminals>['terminalLogos']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTerminalsTerminalIdTerminalLogosQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.terminals>['terminalLogos']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTerminalsTerminalIdTerminalLogosQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTerminalsTerminalIdTerminalLogos<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.terminals>['terminalLogos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.terminals>['terminalLogos']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.terminals>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.terminals>['terminalLogos']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTerminalsTerminalIdTerminalLogosQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.terminals>['terminalLogos']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTerminalsTerminalIdTerminalLogosQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchTerminalsTerminalIdTerminalLogosMutationKey() {
  return ['terminals', '/terminals/{terminalId}/terminalLogos', 'PATCH'] as const
}

export function getPatchTerminalsTerminalIdTerminalLogosMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.terminals>['terminalLogos']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.terminals>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.terminals>['terminalLogos']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.terminals>['terminalLogos']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.terminals>['terminalLogos']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchTerminalsTerminalIdTerminalLogosMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.terminals(params).terminalLogos.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchTerminalsTerminalIdTerminalLogos<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.terminals>['terminalLogos']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.terminals>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.terminals>['terminalLogos']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.terminals>['terminalLogos']['patch']>[0]
          options?: Parameters<ReturnType<typeof client.terminals>['terminalLogos']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchTerminalsTerminalIdTerminalLogosMutationOptions<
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

export function getTerminalsTerminalIdTerminalSettingsQueryKey(
  params: Parameters<typeof client.terminals>[0],
) {
  return ['terminals', '/terminals/{terminalId}/terminalSettings', params] as const
}

export function getTerminalsTerminalIdTerminalSettingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.terminals>['terminalSettings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.terminals>['terminalSettings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.terminals>[0],
  options?: Parameters<ReturnType<typeof client.terminals>['terminalSettings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.terminals>['terminalSettings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTerminalsTerminalIdTerminalSettingsQueryKey>
  >({
    queryKey: getTerminalsTerminalIdTerminalSettingsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .terminals(params)
        .terminalSettings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTerminalsTerminalIdTerminalSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.terminals>['terminalSettings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.terminals>['terminalSettings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.terminals>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.terminals>['terminalSettings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTerminalsTerminalIdTerminalSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.terminals>['terminalSettings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTerminalsTerminalIdTerminalSettingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTerminalsTerminalIdTerminalSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.terminals>['terminalSettings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.terminals>['terminalSettings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.terminals>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.terminals>['terminalSettings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTerminalsTerminalIdTerminalSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.terminals>['terminalSettings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTerminalsTerminalIdTerminalSettingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchTerminalsTerminalIdTerminalSettingsMutationKey() {
  return ['terminals', '/terminals/{terminalId}/terminalSettings', 'PATCH'] as const
}

export function getPatchTerminalsTerminalIdTerminalSettingsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.terminals>['terminalSettings']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.terminals>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.terminals>['terminalSettings']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.terminals>['terminalSettings']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.terminals>['terminalSettings']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchTerminalsTerminalIdTerminalSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.terminals(params).terminalSettings.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchTerminalsTerminalIdTerminalSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.terminals>['terminalSettings']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.terminals>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.terminals>['terminalSettings']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.terminals>['terminalSettings']['patch']>[0]
          options?: Parameters<ReturnType<typeof client.terminals>['terminalSettings']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchTerminalsTerminalIdTerminalSettingsMutationOptions<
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

export function getPostCompaniesCompanyIdCampaignManagementMutationKey() {
  return ['companies', '/companies/{companyId}/campaignManagement', 'POST'] as const
}

export function getPostCompaniesCompanyIdCampaignManagementMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['campaignManagement']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.companies>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.companies>['campaignManagement']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.companies>['campaignManagement']['post']>[0]
      options?: Parameters<ReturnType<typeof client.companies>['campaignManagement']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCompaniesCompanyIdCampaignManagementMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.companies(params).campaignManagement.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCompaniesCompanyIdCampaignManagement<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['campaignManagement']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.companies>['campaignManagement']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.companies>['campaignManagement']['post']>[0]
          options?: Parameters<ReturnType<typeof client.companies>['campaignManagement']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCompaniesCompanyIdCampaignManagementMutationOptions<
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

export function getCompaniesCompanyIdCampaignManagementAccountHoldersAccountHolderIdQueryKey(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<
    ReturnType<typeof client.companies>['campaignManagement']['accountHolders']
  >[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.companies>['campaignManagement']['accountHolders']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'companies',
    '/companies/{companyId}/campaignManagement/accountHolders/{accountHolderId}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getCompaniesCompanyIdCampaignManagementAccountHoldersAccountHolderIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.companies>['campaignManagement']['accountHolders']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.companies>['campaignManagement']['accountHolders']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<
    ReturnType<typeof client.companies>['campaignManagement']['accountHolders']
  >[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.companies>['campaignManagement']['accountHolders']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.companies>['campaignManagement']['accountHolders']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCompaniesCompanyIdCampaignManagementAccountHoldersAccountHolderIdQueryKey>
  >({
    queryKey: getCompaniesCompanyIdCampaignManagementAccountHoldersAccountHolderIdQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .campaignManagement.accountHolders(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCompaniesCompanyIdCampaignManagementAccountHoldersAccountHolderId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.companies>['campaignManagement']['accountHolders']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.companies>['campaignManagement']['accountHolders']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<
    ReturnType<typeof client.companies>['campaignManagement']['accountHolders']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.companies>['campaignManagement']['accountHolders']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getCompaniesCompanyIdCampaignManagementAccountHoldersAccountHolderIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.companies>['campaignManagement']['accountHolders']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCompaniesCompanyIdCampaignManagementAccountHoldersAccountHolderIdQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCompaniesCompanyIdCampaignManagementAccountHoldersAccountHolderId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.companies>['campaignManagement']['accountHolders']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.companies>['campaignManagement']['accountHolders']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<
    ReturnType<typeof client.companies>['campaignManagement']['accountHolders']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.companies>['campaignManagement']['accountHolders']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getCompaniesCompanyIdCampaignManagementAccountHoldersAccountHolderIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.companies>['campaignManagement']['accountHolders']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCompaniesCompanyIdCampaignManagementAccountHoldersAccountHolderIdQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteCompaniesCompanyIdCampaignManagementDonationCampaignIdMutationKey() {
  return [
    'companies',
    '/companies/{companyId}/campaignManagement/{donationCampaignId}',
    'DELETE',
  ] as const
}

export function getDeleteCompaniesCompanyIdCampaignManagementDonationCampaignIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.companies>['campaignManagement']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['campaignManagement']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.companies>['campaignManagement']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.companies>['campaignManagement']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.companies>['campaignManagement']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCompaniesCompanyIdCampaignManagementDonationCampaignIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .companies(params)
        .campaignManagement(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCompaniesCompanyIdCampaignManagementDonationCampaignId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.companies>['campaignManagement']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['campaignManagement']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.companies>['campaignManagement']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.companies>['campaignManagement']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.companies>['campaignManagement']>['delete']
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
    getDeleteCompaniesCompanyIdCampaignManagementDonationCampaignIdMutationOptions<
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

export function getPatchCompaniesCompanyIdCampaignManagementDonationCampaignIdMutationKey() {
  return [
    'companies',
    '/companies/{companyId}/campaignManagement/{donationCampaignId}',
    'PATCH',
  ] as const
}

export function getPatchCompaniesCompanyIdCampaignManagementDonationCampaignIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.companies>['campaignManagement']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['campaignManagement']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.companies>['campaignManagement']>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.companies>['campaignManagement']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.companies>['campaignManagement']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchCompaniesCompanyIdCampaignManagementDonationCampaignIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .companies(params)
        .campaignManagement(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchCompaniesCompanyIdCampaignManagementDonationCampaignId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.companies>['campaignManagement']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['campaignManagement']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.companies>['campaignManagement']>['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.companies>['campaignManagement']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.companies>['campaignManagement']>['patch']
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
    getPatchCompaniesCompanyIdCampaignManagementDonationCampaignIdMutationOptions<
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

export function getPostCompaniesCompanyIdCampaignManagementDonationCampaignIdStatusStatusMutationKey() {
  return [
    'companies',
    '/companies/{companyId}/campaignManagement/{donationCampaignId}/status/{status}',
    'POST',
  ] as const
}

export function getPostCompaniesCompanyIdCampaignManagementDonationCampaignIdStatusStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['campaignManagement']>['status']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['campaignManagement']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.companies>['campaignManagement']>['status']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.companies>['campaignManagement']>['status']
          >['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['campaignManagement']>['status']
        >['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['campaignManagement']>['status']
        >['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostCompaniesCompanyIdCampaignManagementDonationCampaignIdStatusStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .companies(params)
        .campaignManagement(params2)
        .status(params3)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCompaniesCompanyIdCampaignManagementDonationCampaignIdStatusStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['campaignManagement']>['status']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['campaignManagement']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.companies>['campaignManagement']>['status']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.companies>['campaignManagement']>['status']
              >['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.companies>['campaignManagement']>['status']
            >['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.companies>['campaignManagement']>['status']
            >['post']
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
    getPostCompaniesCompanyIdCampaignManagementDonationCampaignIdStatusStatusMutationOptions<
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

export function getCompaniesCompanyIdClientCertificatesQueryKey(
  params: Parameters<typeof client.companies>[0],
) {
  return ['companies', '/companies/{companyId}/clientCertificates', params] as const
}

export function getCompaniesCompanyIdClientCertificatesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['clientCertificates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['clientCertificates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: Parameters<ReturnType<typeof client.companies>['clientCertificates']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.companies>['clientCertificates']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCompaniesCompanyIdClientCertificatesQueryKey>
  >({
    queryKey: getCompaniesCompanyIdClientCertificatesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .clientCertificates.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCompaniesCompanyIdClientCertificates<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['clientCertificates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['clientCertificates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.companies>['clientCertificates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCompaniesCompanyIdClientCertificatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.companies>['clientCertificates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCompaniesCompanyIdClientCertificatesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCompaniesCompanyIdClientCertificates<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['clientCertificates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['clientCertificates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.companies>['clientCertificates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCompaniesCompanyIdClientCertificatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.companies>['clientCertificates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCompaniesCompanyIdClientCertificatesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostCompaniesCompanyIdClientCertificatesMutationKey() {
  return ['companies', '/companies/{companyId}/clientCertificates', 'POST'] as const
}

export function getPostCompaniesCompanyIdClientCertificatesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['clientCertificates']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.companies>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.companies>['clientCertificates']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.companies>['clientCertificates']['post']>[0]
      options?: Parameters<ReturnType<typeof client.companies>['clientCertificates']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCompaniesCompanyIdClientCertificatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.companies(params).clientCertificates.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCompaniesCompanyIdClientCertificates<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['clientCertificates']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.companies>['clientCertificates']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.companies>['clientCertificates']['post']>[0]
          options?: Parameters<ReturnType<typeof client.companies>['clientCertificates']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCompaniesCompanyIdClientCertificatesMutationOptions<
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

export function getPostCompaniesCompanyIdNonprofitsMutationKey() {
  return ['companies', '/companies/{companyId}/nonprofits', 'POST'] as const
}

export function getPostCompaniesCompanyIdNonprofitsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['nonprofits']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.companies>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.companies>['nonprofits']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.companies>['nonprofits']['post']>[0]
      options?: Parameters<ReturnType<typeof client.companies>['nonprofits']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCompaniesCompanyIdNonprofitsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.companies(params).nonprofits.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCompaniesCompanyIdNonprofits<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['nonprofits']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.companies>['nonprofits']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.companies>['nonprofits']['post']>[0]
          options?: Parameters<ReturnType<typeof client.companies>['nonprofits']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCompaniesCompanyIdNonprofitsMutationOptions<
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

export function getCompaniesCompanyIdTerminalThemesQueryKey(
  params: Parameters<typeof client.companies>[0],
  options?: Parameters<ReturnType<typeof client.companies>['terminalThemes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['companies', '/companies/{companyId}/terminalThemes', params, keyArgs] as const
}

export function getCompaniesCompanyIdTerminalThemesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['terminalThemes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['terminalThemes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: Parameters<ReturnType<typeof client.companies>['terminalThemes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.companies>['terminalThemes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCompaniesCompanyIdTerminalThemesQueryKey>
  >({
    queryKey: getCompaniesCompanyIdTerminalThemesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .terminalThemes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCompaniesCompanyIdTerminalThemes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['terminalThemes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['terminalThemes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.companies>['terminalThemes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCompaniesCompanyIdTerminalThemesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.companies>['terminalThemes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCompaniesCompanyIdTerminalThemesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCompaniesCompanyIdTerminalThemes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['terminalThemes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['terminalThemes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.companies>['terminalThemes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCompaniesCompanyIdTerminalThemesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.companies>['terminalThemes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCompaniesCompanyIdTerminalThemesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostCompaniesCompanyIdTerminalThemesMutationKey() {
  return ['companies', '/companies/{companyId}/terminalThemes', 'POST'] as const
}

export function getPostCompaniesCompanyIdTerminalThemesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['terminalThemes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.companies>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.companies>['terminalThemes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.companies>['terminalThemes']['post']>[0]
      options?: Parameters<ReturnType<typeof client.companies>['terminalThemes']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCompaniesCompanyIdTerminalThemesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.companies(params).terminalThemes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCompaniesCompanyIdTerminalThemes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.companies>['terminalThemes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.companies>['terminalThemes']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.companies>['terminalThemes']['post']>[0]
          options?: Parameters<ReturnType<typeof client.companies>['terminalThemes']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCompaniesCompanyIdTerminalThemesMutationOptions<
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

export function getPostCompaniesCompanyIdTerminalThemesUnapplyMutationKey() {
  return ['companies', '/companies/{companyId}/terminalThemes/unapply', 'POST'] as const
}

export function getPostCompaniesCompanyIdTerminalThemesUnapplyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.companies>['terminalThemes']['unapply']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.companies>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.companies>['terminalThemes']['unapply']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.companies>['terminalThemes']['unapply']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.companies>['terminalThemes']['unapply']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCompaniesCompanyIdTerminalThemesUnapplyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .companies(params)
        .terminalThemes.unapply.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCompaniesCompanyIdTerminalThemesUnapply<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.companies>['terminalThemes']['unapply']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.companies>['terminalThemes']['unapply']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.companies>['terminalThemes']['unapply']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.companies>['terminalThemes']['unapply']['post']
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
  const mutationDefaults = getPostCompaniesCompanyIdTerminalThemesUnapplyMutationOptions<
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

export function getCompaniesCompanyIdTerminalThemesIdQueryKey(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['terminalThemes']>[0],
) {
  return ['companies', '/companies/{companyId}/terminalThemes/{id}', params, params2] as const
}

export function getCompaniesCompanyIdTerminalThemesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.companies>['terminalThemes']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.companies>['terminalThemes']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['terminalThemes']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.companies>['terminalThemes']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.companies>['terminalThemes']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCompaniesCompanyIdTerminalThemesIdQueryKey>
  >({
    queryKey: getCompaniesCompanyIdTerminalThemesIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .companies(params)
        .terminalThemes(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCompaniesCompanyIdTerminalThemesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.companies>['terminalThemes']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.companies>['terminalThemes']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['terminalThemes']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.companies>['terminalThemes']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCompaniesCompanyIdTerminalThemesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.companies>['terminalThemes']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCompaniesCompanyIdTerminalThemesIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCompaniesCompanyIdTerminalThemesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.companies>['terminalThemes']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.companies>['terminalThemes']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['terminalThemes']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.companies>['terminalThemes']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCompaniesCompanyIdTerminalThemesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.companies>['terminalThemes']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCompaniesCompanyIdTerminalThemesIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteCompaniesCompanyIdTerminalThemesIdMutationKey() {
  return ['companies', '/companies/{companyId}/terminalThemes/{id}', 'DELETE'] as const
}

export function getDeleteCompaniesCompanyIdTerminalThemesIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.companies>['terminalThemes']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['terminalThemes']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.companies>['terminalThemes']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.companies>['terminalThemes']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.companies>['terminalThemes']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCompaniesCompanyIdTerminalThemesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .companies(params)
        .terminalThemes(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCompaniesCompanyIdTerminalThemesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.companies>['terminalThemes']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['terminalThemes']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.companies>['terminalThemes']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.companies>['terminalThemes']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.companies>['terminalThemes']>['delete']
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
  const mutationDefaults = getDeleteCompaniesCompanyIdTerminalThemesIdMutationOptions<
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

export function getPatchCompaniesCompanyIdTerminalThemesIdMutationKey() {
  return ['companies', '/companies/{companyId}/terminalThemes/{id}', 'PATCH'] as const
}

export function getPatchCompaniesCompanyIdTerminalThemesIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.companies>['terminalThemes']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['terminalThemes']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.companies>['terminalThemes']>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.companies>['terminalThemes']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.companies>['terminalThemes']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchCompaniesCompanyIdTerminalThemesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .companies(params)
        .terminalThemes(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchCompaniesCompanyIdTerminalThemesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.companies>['terminalThemes']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['terminalThemes']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.companies>['terminalThemes']>['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.companies>['terminalThemes']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.companies>['terminalThemes']>['patch']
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
  const mutationDefaults = getPatchCompaniesCompanyIdTerminalThemesIdMutationOptions<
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

export function getPostCompaniesCompanyIdTerminalThemesIdApplyMutationKey() {
  return ['companies', '/companies/{companyId}/terminalThemes/{id}/apply', 'POST'] as const
}

export function getPostCompaniesCompanyIdTerminalThemesIdApplyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.companies>['terminalThemes']>['apply']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['terminalThemes']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['terminalThemes']>['apply']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.companies>['terminalThemes']>['apply']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.companies>['terminalThemes']>['apply']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCompaniesCompanyIdTerminalThemesIdApplyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .companies(params)
        .terminalThemes(params2)
        .apply.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCompaniesCompanyIdTerminalThemesIdApply<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.companies>['terminalThemes']>['apply']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['terminalThemes']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.companies>['terminalThemes']>['apply']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.companies>['terminalThemes']>['apply']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.companies>['terminalThemes']>['apply']['post']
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
  const mutationDefaults = getPostCompaniesCompanyIdTerminalThemesIdApplyMutationOptions<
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

export function getPostCompaniesCompanyIdTerminalThemesIdAssetsMutationKey() {
  return ['companies', '/companies/{companyId}/terminalThemes/{id}/assets', 'POST'] as const
}

export function getPostCompaniesCompanyIdTerminalThemesIdAssetsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['terminalThemes']>['assets']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['terminalThemes']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['terminalThemes']>['assets']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.companies>['terminalThemes']>['assets']['post']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.companies>['terminalThemes']>['assets']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCompaniesCompanyIdTerminalThemesIdAssetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .companies(params)
        .terminalThemes(params2)
        .assets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCompaniesCompanyIdTerminalThemesIdAssets<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['terminalThemes']>['assets']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['terminalThemes']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.companies>['terminalThemes']>['assets']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.companies>['terminalThemes']>['assets']['post']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client.companies>['terminalThemes']>['assets']['post']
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
  const mutationDefaults = getPostCompaniesCompanyIdTerminalThemesIdAssetsMutationOptions<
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

export function getDeleteCompaniesCompanyIdTerminalThemesIdAssetsMutationKey() {
  return ['companies', '/companies/{companyId}/terminalThemes/{id}/assets', 'DELETE'] as const
}

export function getDeleteCompaniesCompanyIdTerminalThemesIdAssetsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['terminalThemes']>['assets']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['terminalThemes']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.companies>['terminalThemes']>['assets']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.companies>['terminalThemes']>['assets']['delete']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.companies>['terminalThemes']>['assets']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCompaniesCompanyIdTerminalThemesIdAssetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .companies(params)
        .terminalThemes(params2)
        .assets.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCompaniesCompanyIdTerminalThemesIdAssets<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.companies>['terminalThemes']>['assets']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['terminalThemes']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.companies>['terminalThemes']>['assets']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.companies>['terminalThemes']>['assets']['delete']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client.companies>['terminalThemes']>['assets']['delete']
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
  const mutationDefaults = getDeleteCompaniesCompanyIdTerminalThemesIdAssetsMutationOptions<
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

export function getPostCompaniesCompanyIdTerminalThemesIdAssetsReplaceMutationKey() {
  return ['companies', '/companies/{companyId}/terminalThemes/{id}/assets/replace', 'POST'] as const
}

export function getPostCompaniesCompanyIdTerminalThemesIdAssetsReplaceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.companies>['terminalThemes']
        >['assets']['replace']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['terminalThemes']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.companies>['terminalThemes']
          >['assets']['replace']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.companies>['terminalThemes']
        >['assets']['replace']['post']
      >[0]
      options: Parameters<
        ReturnType<
          ReturnType<typeof client.companies>['terminalThemes']
        >['assets']['replace']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCompaniesCompanyIdTerminalThemesIdAssetsReplaceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .companies(params)
        .terminalThemes(params2)
        .assets.replace.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCompaniesCompanyIdTerminalThemesIdAssetsReplace<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.companies>['terminalThemes']
        >['assets']['replace']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.companies>[0],
  params2: Parameters<ReturnType<typeof client.companies>['terminalThemes']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.companies>['terminalThemes']
              >['assets']['replace']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.companies>['terminalThemes']
            >['assets']['replace']['post']
          >[0]
          options: Parameters<
            ReturnType<
              ReturnType<typeof client.companies>['terminalThemes']
            >['assets']['replace']['post']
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
  const mutationDefaults = getPostCompaniesCompanyIdTerminalThemesIdAssetsReplaceMutationOptions<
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

export function getMerchantsMerchantIdTerminalThemesQueryKey(
  params: Parameters<typeof client.merchants>[0],
  options?: Parameters<ReturnType<typeof client.merchants>['terminalThemes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['merchants', '/merchants/{merchantId}/terminalThemes', params, keyArgs] as const
}

export function getMerchantsMerchantIdTerminalThemesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalThemes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalThemes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  options?: Parameters<ReturnType<typeof client.merchants>['terminalThemes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalThemes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMerchantsMerchantIdTerminalThemesQueryKey>
  >({
    queryKey: getMerchantsMerchantIdTerminalThemesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .merchants(params)
        .terminalThemes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMerchantsMerchantIdTerminalThemes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalThemes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalThemes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalThemes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantsMerchantIdTerminalThemesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.merchants>['terminalThemes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMerchantsMerchantIdTerminalThemesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMerchantsMerchantIdTerminalThemes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalThemes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalThemes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalThemes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantsMerchantIdTerminalThemesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.merchants>['terminalThemes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMerchantsMerchantIdTerminalThemesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostMerchantsMerchantIdTerminalThemesMutationKey() {
  return ['merchants', '/merchants/{merchantId}/terminalThemes', 'POST'] as const
}

export function getPostMerchantsMerchantIdTerminalThemesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalThemes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.merchants>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalThemes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.merchants>['terminalThemes']['post']>[0]
      options?: Parameters<ReturnType<typeof client.merchants>['terminalThemes']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMerchantsMerchantIdTerminalThemesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.merchants(params).terminalThemes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMerchantsMerchantIdTerminalThemes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalThemes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.merchants>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalThemes']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.merchants>['terminalThemes']['post']>[0]
          options?: Parameters<ReturnType<typeof client.merchants>['terminalThemes']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMerchantsMerchantIdTerminalThemesMutationOptions<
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

export function getPostMerchantsMerchantIdTerminalThemesUnapplyMutationKey() {
  return ['merchants', '/merchants/{merchantId}/terminalThemes/unapply', 'POST'] as const
}

export function getPostMerchantsMerchantIdTerminalThemesUnapplyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.merchants>['terminalThemes']['unapply']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.merchants>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalThemes']['unapply']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.merchants>['terminalThemes']['unapply']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.merchants>['terminalThemes']['unapply']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMerchantsMerchantIdTerminalThemesUnapplyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .merchants(params)
        .terminalThemes.unapply.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMerchantsMerchantIdTerminalThemesUnapply<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.merchants>['terminalThemes']['unapply']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.merchants>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.merchants>['terminalThemes']['unapply']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.merchants>['terminalThemes']['unapply']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.merchants>['terminalThemes']['unapply']['post']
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
  const mutationDefaults = getPostMerchantsMerchantIdTerminalThemesUnapplyMutationOptions<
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

export function getMerchantsMerchantIdTerminalThemesIdQueryKey(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['terminalThemes']>[0],
) {
  return ['merchants', '/merchants/{merchantId}/terminalThemes/{id}', params, params2] as const
}

export function getMerchantsMerchantIdTerminalThemesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.merchants>['terminalThemes']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.merchants>['terminalThemes']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['terminalThemes']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.merchants>['terminalThemes']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.merchants>['terminalThemes']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMerchantsMerchantIdTerminalThemesIdQueryKey>
  >({
    queryKey: getMerchantsMerchantIdTerminalThemesIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .merchants(params)
        .terminalThemes(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMerchantsMerchantIdTerminalThemesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.merchants>['terminalThemes']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.merchants>['terminalThemes']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['terminalThemes']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.merchants>['terminalThemes']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantsMerchantIdTerminalThemesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.merchants>['terminalThemes']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMerchantsMerchantIdTerminalThemesIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMerchantsMerchantIdTerminalThemesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.merchants>['terminalThemes']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.merchants>['terminalThemes']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['terminalThemes']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.merchants>['terminalThemes']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMerchantsMerchantIdTerminalThemesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.merchants>['terminalThemes']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMerchantsMerchantIdTerminalThemesIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteMerchantsMerchantIdTerminalThemesIdMutationKey() {
  return ['merchants', '/merchants/{merchantId}/terminalThemes/{id}', 'DELETE'] as const
}

export function getDeleteMerchantsMerchantIdTerminalThemesIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.merchants>['terminalThemes']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['terminalThemes']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.merchants>['terminalThemes']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.merchants>['terminalThemes']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.merchants>['terminalThemes']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMerchantsMerchantIdTerminalThemesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .merchants(params)
        .terminalThemes(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMerchantsMerchantIdTerminalThemesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.merchants>['terminalThemes']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['terminalThemes']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.merchants>['terminalThemes']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.merchants>['terminalThemes']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.merchants>['terminalThemes']>['delete']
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
  const mutationDefaults = getDeleteMerchantsMerchantIdTerminalThemesIdMutationOptions<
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

export function getPatchMerchantsMerchantIdTerminalThemesIdMutationKey() {
  return ['merchants', '/merchants/{merchantId}/terminalThemes/{id}', 'PATCH'] as const
}

export function getPatchMerchantsMerchantIdTerminalThemesIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.merchants>['terminalThemes']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['terminalThemes']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.merchants>['terminalThemes']>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.merchants>['terminalThemes']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.merchants>['terminalThemes']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchMerchantsMerchantIdTerminalThemesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .merchants(params)
        .terminalThemes(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchMerchantsMerchantIdTerminalThemesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.merchants>['terminalThemes']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['terminalThemes']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.merchants>['terminalThemes']>['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.merchants>['terminalThemes']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.merchants>['terminalThemes']>['patch']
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
  const mutationDefaults = getPatchMerchantsMerchantIdTerminalThemesIdMutationOptions<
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

export function getPostMerchantsMerchantIdTerminalThemesIdApplyMutationKey() {
  return ['merchants', '/merchants/{merchantId}/terminalThemes/{id}/apply', 'POST'] as const
}

export function getPostMerchantsMerchantIdTerminalThemesIdApplyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.merchants>['terminalThemes']>['apply']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['terminalThemes']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.merchants>['terminalThemes']>['apply']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.merchants>['terminalThemes']>['apply']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.merchants>['terminalThemes']>['apply']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMerchantsMerchantIdTerminalThemesIdApplyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .merchants(params)
        .terminalThemes(params2)
        .apply.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMerchantsMerchantIdTerminalThemesIdApply<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.merchants>['terminalThemes']>['apply']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['terminalThemes']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.merchants>['terminalThemes']>['apply']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.merchants>['terminalThemes']>['apply']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.merchants>['terminalThemes']>['apply']['post']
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
  const mutationDefaults = getPostMerchantsMerchantIdTerminalThemesIdApplyMutationOptions<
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

export function getPostMerchantsMerchantIdTerminalThemesIdAssetsMutationKey() {
  return ['merchants', '/merchants/{merchantId}/terminalThemes/{id}/assets', 'POST'] as const
}

export function getPostMerchantsMerchantIdTerminalThemesIdAssetsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.merchants>['terminalThemes']>['assets']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['terminalThemes']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.merchants>['terminalThemes']>['assets']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.merchants>['terminalThemes']>['assets']['post']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.merchants>['terminalThemes']>['assets']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMerchantsMerchantIdTerminalThemesIdAssetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .merchants(params)
        .terminalThemes(params2)
        .assets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMerchantsMerchantIdTerminalThemesIdAssets<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.merchants>['terminalThemes']>['assets']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['terminalThemes']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.merchants>['terminalThemes']>['assets']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.merchants>['terminalThemes']>['assets']['post']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client.merchants>['terminalThemes']>['assets']['post']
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
  const mutationDefaults = getPostMerchantsMerchantIdTerminalThemesIdAssetsMutationOptions<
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

export function getDeleteMerchantsMerchantIdTerminalThemesIdAssetsMutationKey() {
  return ['merchants', '/merchants/{merchantId}/terminalThemes/{id}/assets', 'DELETE'] as const
}

export function getDeleteMerchantsMerchantIdTerminalThemesIdAssetsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.merchants>['terminalThemes']>['assets']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['terminalThemes']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.merchants>['terminalThemes']>['assets']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.merchants>['terminalThemes']>['assets']['delete']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.merchants>['terminalThemes']>['assets']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMerchantsMerchantIdTerminalThemesIdAssetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .merchants(params)
        .terminalThemes(params2)
        .assets.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMerchantsMerchantIdTerminalThemesIdAssets<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.merchants>['terminalThemes']>['assets']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['terminalThemes']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.merchants>['terminalThemes']>['assets']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.merchants>['terminalThemes']>['assets']['delete']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client.merchants>['terminalThemes']>['assets']['delete']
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
  const mutationDefaults = getDeleteMerchantsMerchantIdTerminalThemesIdAssetsMutationOptions<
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

export function getPostMerchantsMerchantIdTerminalThemesIdAssetsReplaceMutationKey() {
  return [
    'merchants',
    '/merchants/{merchantId}/terminalThemes/{id}/assets/replace',
    'POST',
  ] as const
}

export function getPostMerchantsMerchantIdTerminalThemesIdAssetsReplaceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.merchants>['terminalThemes']
        >['assets']['replace']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['terminalThemes']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.merchants>['terminalThemes']
          >['assets']['replace']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.merchants>['terminalThemes']
        >['assets']['replace']['post']
      >[0]
      options: Parameters<
        ReturnType<
          ReturnType<typeof client.merchants>['terminalThemes']
        >['assets']['replace']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMerchantsMerchantIdTerminalThemesIdAssetsReplaceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .merchants(params)
        .terminalThemes(params2)
        .assets.replace.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMerchantsMerchantIdTerminalThemesIdAssetsReplace<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.merchants>['terminalThemes']
        >['assets']['replace']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.merchants>[0],
  params2: Parameters<ReturnType<typeof client.merchants>['terminalThemes']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.merchants>['terminalThemes']
              >['assets']['replace']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.merchants>['terminalThemes']
            >['assets']['replace']['post']
          >[0]
          options: Parameters<
            ReturnType<
              ReturnType<typeof client.merchants>['terminalThemes']
            >['assets']['replace']['post']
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
  const mutationDefaults = getPostMerchantsMerchantIdTerminalThemesIdAssetsReplaceMutationOptions<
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

export function getPostStoresStoreIdTerminalThemesUnapplyMutationKey() {
  return ['stores', '/stores/{storeId}/terminalThemes/unapply', 'POST'] as const
}

export function getPostStoresStoreIdTerminalThemesUnapplyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.stores>['terminalThemes']['unapply']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.stores>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.stores>['terminalThemes']['unapply']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.stores>['terminalThemes']['unapply']['post']>[0]
      options?: Parameters<ReturnType<typeof client.stores>['terminalThemes']['unapply']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStoresStoreIdTerminalThemesUnapplyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.stores(params).terminalThemes.unapply.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostStoresStoreIdTerminalThemesUnapply<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.stores>['terminalThemes']['unapply']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.stores>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.stores>['terminalThemes']['unapply']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.stores>['terminalThemes']['unapply']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.stores>['terminalThemes']['unapply']['post']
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
  const mutationDefaults = getPostStoresStoreIdTerminalThemesUnapplyMutationOptions<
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

export function getPostStoresStoreIdTerminalThemesIdApplyMutationKey() {
  return ['stores', '/stores/{storeId}/terminalThemes/{id}/apply', 'POST'] as const
}

export function getPostStoresStoreIdTerminalThemesIdApplyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.stores>['terminalThemes']>['apply']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.stores>[0],
  params2: Parameters<ReturnType<typeof client.stores>['terminalThemes']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.stores>['terminalThemes']>['apply']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.stores>['terminalThemes']>['apply']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.stores>['terminalThemes']>['apply']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStoresStoreIdTerminalThemesIdApplyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .stores(params)
        .terminalThemes(params2)
        .apply.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostStoresStoreIdTerminalThemesIdApply<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.stores>['terminalThemes']>['apply']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.stores>[0],
  params2: Parameters<ReturnType<typeof client.stores>['terminalThemes']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.stores>['terminalThemes']>['apply']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.stores>['terminalThemes']>['apply']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.stores>['terminalThemes']>['apply']['post']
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
  const mutationDefaults = getPostStoresStoreIdTerminalThemesIdApplyMutationOptions<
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

export function getPostTerminalsTerminalIdTerminalThemesUnapplyMutationKey() {
  return ['terminals', '/terminals/{terminalId}/terminalThemes/unapply', 'POST'] as const
}

export function getPostTerminalsTerminalIdTerminalThemesUnapplyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.terminals>['terminalThemes']['unapply']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.terminals>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.terminals>['terminalThemes']['unapply']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.terminals>['terminalThemes']['unapply']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.terminals>['terminalThemes']['unapply']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTerminalsTerminalIdTerminalThemesUnapplyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .terminals(params)
        .terminalThemes.unapply.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTerminalsTerminalIdTerminalThemesUnapply<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.terminals>['terminalThemes']['unapply']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.terminals>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.terminals>['terminalThemes']['unapply']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.terminals>['terminalThemes']['unapply']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.terminals>['terminalThemes']['unapply']['post']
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
  const mutationDefaults = getPostTerminalsTerminalIdTerminalThemesUnapplyMutationOptions<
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

export function getPostTerminalsTerminalIdTerminalThemesIdApplyMutationKey() {
  return ['terminals', '/terminals/{terminalId}/terminalThemes/{id}/apply', 'POST'] as const
}

export function getPostTerminalsTerminalIdTerminalThemesIdApplyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.terminals>['terminalThemes']>['apply']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.terminals>[0],
  params2: Parameters<ReturnType<typeof client.terminals>['terminalThemes']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.terminals>['terminalThemes']>['apply']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.terminals>['terminalThemes']>['apply']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.terminals>['terminalThemes']>['apply']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTerminalsTerminalIdTerminalThemesIdApplyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .terminals(params)
        .terminalThemes(params2)
        .apply.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTerminalsTerminalIdTerminalThemesIdApply<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.terminals>['terminalThemes']>['apply']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.terminals>[0],
  params2: Parameters<ReturnType<typeof client.terminals>['terminalThemes']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.terminals>['terminalThemes']>['apply']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.terminals>['terminalThemes']>['apply']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.terminals>['terminalThemes']>['apply']['post']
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
  const mutationDefaults = getPostTerminalsTerminalIdTerminalThemesIdApplyMutationOptions<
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
