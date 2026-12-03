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

export function getCompaniesQueryOptions(options?: Parameters<typeof client.companies.get>[0]) {
  return {
    queryKey: getCompaniesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.companies.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCompanies<
  TData = Extract<Awaited<ReturnType<typeof client.companies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.companies.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.companies.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.companies.get>>, { error: null }>['data'],
          ReturnType<typeof getCompaniesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.companies.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCompaniesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.companies.get({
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

export function getCompaniesCompanyIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
) {
  return ['companies', '/companies/{companyId}', toValue(params)] as const
}

export function getCompaniesCompanyIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options?: Parameters<ReturnType<typeof client.companies>['get']>[0],
) {
  return {
    queryKey: computed(() => getCompaniesCompanyIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCompaniesCompanyId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.companies>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.companies>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.companies>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.companies>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCompaniesCompanyIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.companies>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCompaniesCompanyIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCompaniesCompanyIdAndroidAppsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options?: Parameters<ReturnType<typeof client.companies>['androidApps']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['companies', '/companies/{companyId}/androidApps', toValue(params), keyArgs] as const
}

export function getCompaniesCompanyIdAndroidAppsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options?: Parameters<ReturnType<typeof client.companies>['androidApps']['get']>[0],
) {
  return {
    queryKey: computed(() => getCompaniesCompanyIdAndroidAppsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .androidApps.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.companies>['androidApps']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.companies>['androidApps']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCompaniesCompanyIdAndroidAppsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getCompaniesCompanyIdAndroidAppsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .androidApps.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>) {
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
      const { data, error } = await client
        .companies(toValue(params))
        .androidApps.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['androidApps']>[0]>,
) {
  return [
    'companies',
    '/companies/{companyId}/androidApps/{id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getCompaniesCompanyIdAndroidAppsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['androidApps']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.companies>['androidApps']>['get']>[0],
) {
  return {
    queryKey: computed(() => getCompaniesCompanyIdAndroidAppsIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .androidApps(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['androidApps']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.companies>['androidApps']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.companies>['androidApps']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCompaniesCompanyIdAndroidAppsIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getCompaniesCompanyIdAndroidAppsIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .androidApps(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['androidApps']>[0]>,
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
        .companies(toValue(params))
        .androidApps(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['androidApps']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options?: Parameters<ReturnType<typeof client.companies>['androidCertificates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'companies',
    '/companies/{companyId}/androidCertificates',
    toValue(params),
    keyArgs,
  ] as const
}

export function getCompaniesCompanyIdAndroidCertificatesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options?: Parameters<ReturnType<typeof client.companies>['androidCertificates']['get']>[0],
) {
  return {
    queryKey: computed(() => getCompaniesCompanyIdAndroidCertificatesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .androidCertificates.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.companies>['androidCertificates']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.companies>['androidCertificates']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCompaniesCompanyIdAndroidCertificatesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getCompaniesCompanyIdAndroidCertificatesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .androidCertificates.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>) {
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
      const { data, error } = await client
        .companies(toValue(params))
        .androidCertificates.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options?: Parameters<ReturnType<typeof client.companies>['apiCredentials']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['companies', '/companies/{companyId}/apiCredentials', toValue(params), keyArgs] as const
}

export function getCompaniesCompanyIdApiCredentialsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options?: Parameters<ReturnType<typeof client.companies>['apiCredentials']['get']>[0],
) {
  return {
    queryKey: computed(() => getCompaniesCompanyIdApiCredentialsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .apiCredentials.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.companies>['apiCredentials']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.companies>['apiCredentials']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCompaniesCompanyIdApiCredentialsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getCompaniesCompanyIdApiCredentialsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .apiCredentials.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>) {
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
      const { data, error } = await client
        .companies(toValue(params))
        .apiCredentials.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['apiCredentials']>[0]>,
) {
  return [
    'companies',
    '/companies/{companyId}/apiCredentials/{apiCredentialId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getCompaniesCompanyIdApiCredentialsApiCredentialIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['apiCredentials']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getCompaniesCompanyIdApiCredentialsApiCredentialIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .apiCredentials(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['apiCredentials']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCompaniesCompanyIdApiCredentialsApiCredentialIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getCompaniesCompanyIdApiCredentialsApiCredentialIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .apiCredentials(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['apiCredentials']>[0]>,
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
        .companies(toValue(params))
        .apiCredentials(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['apiCredentials']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['apiCredentials']>[0]>,
) {
  return [
    'companies',
    '/companies/{companyId}/apiCredentials/{apiCredentialId}/allowedOrigins',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getCompaniesCompanyIdApiCredentialsApiCredentialIdAllowedOriginsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['apiCredentials']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['allowedOrigins']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCompaniesCompanyIdApiCredentialsApiCredentialIdAllowedOriginsQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .apiCredentials(toValue(params2))
        .allowedOrigins.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['apiCredentials']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getCompaniesCompanyIdApiCredentialsApiCredentialIdAllowedOriginsQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getCompaniesCompanyIdApiCredentialsApiCredentialIdAllowedOriginsQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .apiCredentials(toValue(params2))
          .allowedOrigins.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['apiCredentials']>[0]>,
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
        .companies(toValue(params))
        .apiCredentials(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['apiCredentials']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['apiCredentials']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['allowedOrigins']
    >[0]
  >,
) {
  return [
    'companies',
    '/companies/{companyId}/apiCredentials/{apiCredentialId}/allowedOrigins/{originId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getCompaniesCompanyIdApiCredentialsApiCredentialIdAllowedOriginsOriginIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['apiCredentials']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['allowedOrigins']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['allowedOrigins']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCompaniesCompanyIdApiCredentialsApiCredentialIdAllowedOriginsOriginIdQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .apiCredentials(toValue(params2))
        .allowedOrigins(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['apiCredentials']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['allowedOrigins']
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
                    ReturnType<typeof client.companies>['apiCredentials']
                  >['allowedOrigins']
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
                    ReturnType<typeof client.companies>['apiCredentials']
                  >['allowedOrigins']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getCompaniesCompanyIdApiCredentialsApiCredentialIdAllowedOriginsOriginIdQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getCompaniesCompanyIdApiCredentialsApiCredentialIdAllowedOriginsOriginIdQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .apiCredentials(toValue(params2))
          .allowedOrigins(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['apiCredentials']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['allowedOrigins']
    >[0]
  >,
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
        .companies(toValue(params))
        .apiCredentials(toValue(params2))
        .allowedOrigins(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['apiCredentials']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.companies>['apiCredentials']>['allowedOrigins']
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
                    ReturnType<typeof client.companies>['apiCredentials']
                  >['allowedOrigins']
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['apiCredentials']>[0]>,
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
        .companies(toValue(params))
        .apiCredentials(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['apiCredentials']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['apiCredentials']>[0]>,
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
        .companies(toValue(params))
        .apiCredentials(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['apiCredentials']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options?: Parameters<ReturnType<typeof client.companies>['billingEntities']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['companies', '/companies/{companyId}/billingEntities', toValue(params), keyArgs] as const
}

export function getCompaniesCompanyIdBillingEntitiesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options?: Parameters<ReturnType<typeof client.companies>['billingEntities']['get']>[0],
) {
  return {
    queryKey: computed(() => getCompaniesCompanyIdBillingEntitiesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .billingEntities.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.companies>['billingEntities']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.companies>['billingEntities']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCompaniesCompanyIdBillingEntitiesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getCompaniesCompanyIdBillingEntitiesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .billingEntities.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCompaniesCompanyIdMerchantsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options?: Parameters<ReturnType<typeof client.companies>['merchants']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['companies', '/companies/{companyId}/merchants', toValue(params), keyArgs] as const
}

export function getCompaniesCompanyIdMerchantsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options?: Parameters<ReturnType<typeof client.companies>['merchants']['get']>[0],
) {
  return {
    queryKey: computed(() => getCompaniesCompanyIdMerchantsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .merchants.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.companies>['merchants']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.companies>['merchants']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCompaniesCompanyIdMerchantsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getCompaniesCompanyIdMerchantsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .merchants.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCompaniesCompanyIdShippingLocationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options?: Parameters<ReturnType<typeof client.companies>['shippingLocations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'companies',
    '/companies/{companyId}/shippingLocations',
    toValue(params),
    keyArgs,
  ] as const
}

export function getCompaniesCompanyIdShippingLocationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options?: Parameters<ReturnType<typeof client.companies>['shippingLocations']['get']>[0],
) {
  return {
    queryKey: computed(() => getCompaniesCompanyIdShippingLocationsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .shippingLocations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.companies>['shippingLocations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.companies>['shippingLocations']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCompaniesCompanyIdShippingLocationsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getCompaniesCompanyIdShippingLocationsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .shippingLocations.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>) {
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
      const { data, error } = await client
        .companies(toValue(params))
        .shippingLocations.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.companies>['shippingLocations']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.companies>['shippingLocations']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.companies>['shippingLocations']['post']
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options?: Parameters<ReturnType<typeof client.companies>['terminalActions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['companies', '/companies/{companyId}/terminalActions', toValue(params), keyArgs] as const
}

export function getCompaniesCompanyIdTerminalActionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options?: Parameters<ReturnType<typeof client.companies>['terminalActions']['get']>[0],
) {
  return {
    queryKey: computed(() => getCompaniesCompanyIdTerminalActionsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .terminalActions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.companies>['terminalActions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.companies>['terminalActions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCompaniesCompanyIdTerminalActionsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getCompaniesCompanyIdTerminalActionsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .terminalActions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCompaniesCompanyIdTerminalActionsActionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['terminalActions']>[0]>,
) {
  return [
    'companies',
    '/companies/{companyId}/terminalActions/{actionId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getCompaniesCompanyIdTerminalActionsActionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['terminalActions']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.companies>['terminalActions']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getCompaniesCompanyIdTerminalActionsActionIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .terminalActions(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['terminalActions']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.companies>['terminalActions']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.companies>['terminalActions']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCompaniesCompanyIdTerminalActionsActionIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getCompaniesCompanyIdTerminalActionsActionIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .terminalActions(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCompaniesCompanyIdTerminalLogosQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options: Parameters<ReturnType<typeof client.companies>['terminalLogos']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['companies', '/companies/{companyId}/terminalLogos', toValue(params), keyArgs] as const
}

export function getCompaniesCompanyIdTerminalLogosQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options: Parameters<ReturnType<typeof client.companies>['terminalLogos']['get']>[0],
) {
  return {
    queryKey: computed(() => getCompaniesCompanyIdTerminalLogosQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .terminalLogos.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.companies>['terminalLogos']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.companies>['terminalLogos']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCompaniesCompanyIdTerminalLogosQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getCompaniesCompanyIdTerminalLogosQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .terminalLogos.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>) {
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
      const { data, error } = await client
        .companies(toValue(params))
        .terminalLogos.patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
) {
  return ['companies', '/companies/{companyId}/terminalModels', toValue(params)] as const
}

export function getCompaniesCompanyIdTerminalModelsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options?: Parameters<ReturnType<typeof client.companies>['terminalModels']['get']>[0],
) {
  return {
    queryKey: computed(() => getCompaniesCompanyIdTerminalModelsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .terminalModels.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.companies>['terminalModels']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.companies>['terminalModels']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCompaniesCompanyIdTerminalModelsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getCompaniesCompanyIdTerminalModelsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .terminalModels.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCompaniesCompanyIdTerminalOrdersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options?: Parameters<ReturnType<typeof client.companies>['terminalOrders']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['companies', '/companies/{companyId}/terminalOrders', toValue(params), keyArgs] as const
}

export function getCompaniesCompanyIdTerminalOrdersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options?: Parameters<ReturnType<typeof client.companies>['terminalOrders']['get']>[0],
) {
  return {
    queryKey: computed(() => getCompaniesCompanyIdTerminalOrdersQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .terminalOrders.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.companies>['terminalOrders']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.companies>['terminalOrders']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCompaniesCompanyIdTerminalOrdersQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getCompaniesCompanyIdTerminalOrdersQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .terminalOrders.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>) {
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
      const { data, error } = await client
        .companies(toValue(params))
        .terminalOrders.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['terminalOrders']>[0]>,
) {
  return [
    'companies',
    '/companies/{companyId}/terminalOrders/{orderId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getCompaniesCompanyIdTerminalOrdersOrderIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['terminalOrders']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.companies>['terminalOrders']>['get']>[0],
) {
  return {
    queryKey: computed(() => getCompaniesCompanyIdTerminalOrdersOrderIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .terminalOrders(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['terminalOrders']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.companies>['terminalOrders']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.companies>['terminalOrders']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCompaniesCompanyIdTerminalOrdersOrderIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getCompaniesCompanyIdTerminalOrdersOrderIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .terminalOrders(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['terminalOrders']>[0]>,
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
        .companies(toValue(params))
        .terminalOrders(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['terminalOrders']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['terminalOrders']>[0]>,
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
        .companies(toValue(params))
        .terminalOrders(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['terminalOrders']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options: Parameters<ReturnType<typeof client.companies>['terminalProducts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['companies', '/companies/{companyId}/terminalProducts', toValue(params), keyArgs] as const
}

export function getCompaniesCompanyIdTerminalProductsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options: Parameters<ReturnType<typeof client.companies>['terminalProducts']['get']>[0],
) {
  return {
    queryKey: computed(() => getCompaniesCompanyIdTerminalProductsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .terminalProducts.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.companies>['terminalProducts']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.companies>['terminalProducts']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCompaniesCompanyIdTerminalProductsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getCompaniesCompanyIdTerminalProductsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .terminalProducts.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCompaniesCompanyIdTerminalSettingsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
) {
  return ['companies', '/companies/{companyId}/terminalSettings', toValue(params)] as const
}

export function getCompaniesCompanyIdTerminalSettingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options?: Parameters<ReturnType<typeof client.companies>['terminalSettings']['get']>[0],
) {
  return {
    queryKey: computed(() => getCompaniesCompanyIdTerminalSettingsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .terminalSettings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.companies>['terminalSettings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.companies>['terminalSettings']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCompaniesCompanyIdTerminalSettingsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getCompaniesCompanyIdTerminalSettingsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .terminalSettings.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>) {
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
      const { data, error } = await client
        .companies(toValue(params))
        .terminalSettings.patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.companies>['terminalSettings']['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.companies>['terminalSettings']['patch']>[0]
            options?: Parameters<
              ReturnType<typeof client.companies>['terminalSettings']['patch']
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options?: Parameters<ReturnType<typeof client.companies>['users']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['companies', '/companies/{companyId}/users', toValue(params), keyArgs] as const
}

export function getCompaniesCompanyIdUsersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options?: Parameters<ReturnType<typeof client.companies>['users']['get']>[0],
) {
  return {
    queryKey: computed(() => getCompaniesCompanyIdUsersQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .users.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.companies>['users']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.companies>['users']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCompaniesCompanyIdUsersQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getCompaniesCompanyIdUsersQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .users.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>) {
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
      const { data, error } = await client.companies(toValue(params)).users.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['users']>[0]>,
) {
  return [
    'companies',
    '/companies/{companyId}/users/{userId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getCompaniesCompanyIdUsersUserIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['users']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.companies>['users']>['get']>[0],
) {
  return {
    queryKey: computed(() => getCompaniesCompanyIdUsersUserIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .users(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['users']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.companies>['users']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.companies>['users']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCompaniesCompanyIdUsersUserIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getCompaniesCompanyIdUsersUserIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .users(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['users']>[0]>,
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
      const { data, error } = await client
        .companies(toValue(params))
        .users(toValue(params2))
        .patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['users']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.companies>['users']>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.companies>['users']>['patch']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.companies>['users']>['patch']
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options?: Parameters<ReturnType<typeof client.companies>['webhooks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['companies', '/companies/{companyId}/webhooks', toValue(params), keyArgs] as const
}

export function getCompaniesCompanyIdWebhooksQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options?: Parameters<ReturnType<typeof client.companies>['webhooks']['get']>[0],
) {
  return {
    queryKey: computed(() => getCompaniesCompanyIdWebhooksQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .webhooks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.companies>['webhooks']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.companies>['webhooks']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCompaniesCompanyIdWebhooksQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getCompaniesCompanyIdWebhooksQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .webhooks.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>) {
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
      const { data, error } = await client.companies(toValue(params)).webhooks.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['webhooks']>[0]>,
) {
  return [
    'companies',
    '/companies/{companyId}/webhooks/{webhookId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getCompaniesCompanyIdWebhooksWebhookIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['webhooks']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.companies>['webhooks']>['get']>[0],
) {
  return {
    queryKey: computed(() => getCompaniesCompanyIdWebhooksWebhookIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .webhooks(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['webhooks']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.companies>['webhooks']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.companies>['webhooks']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCompaniesCompanyIdWebhooksWebhookIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getCompaniesCompanyIdWebhooksWebhookIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .webhooks(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['webhooks']>[0]>,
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
      const { data, error } = await client
        .companies(toValue(params))
        .webhooks(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['webhooks']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['webhooks']>[0]>,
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
      const { data, error } = await client
        .companies(toValue(params))
        .webhooks(toValue(params2))
        .patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['webhooks']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.companies>['webhooks']>['patch']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.companies>['webhooks']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.companies>['webhooks']>['patch']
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['webhooks']>[0]>,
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
        .companies(toValue(params))
        .webhooks(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['webhooks']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['webhooks']>[0]>,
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
        .companies(toValue(params))
        .webhooks(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['webhooks']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.companies>['webhooks']>['test']['post']
              >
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
        { mutationFn?: unknown }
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

export function getMeQueryOptions(options?: Parameters<typeof client.me.get>[0]) {
  return {
    queryKey: getMeQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.me.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMe<
  TData = Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.me.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.me.get>>, { error: null }>['data'],
          ReturnType<typeof getMeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMeQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.me.get({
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

export function getMeAllowedOriginsQueryKey() {
  return ['me', '/me/allowedOrigins'] as const
}

export function getMeAllowedOriginsQueryOptions(
  options?: Parameters<typeof client.me.allowedOrigins.get>[0],
) {
  return {
    queryKey: getMeAllowedOriginsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.me.allowedOrigins.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.me.allowedOrigins.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.me.allowedOrigins.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMeAllowedOriginsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.me.allowedOrigins.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMeAllowedOriginsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.me.allowedOrigins.get({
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
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.me.allowedOrigins.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.me.allowedOrigins.post>[0]
            options?: Parameters<typeof client.me.allowedOrigins.post>[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.me.allowedOrigins>[0]>,
) {
  return ['me', '/me/allowedOrigins/{originId}', toValue(params)] as const
}

export function getMeAllowedOriginsOriginIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.me.allowedOrigins>[0]>,
  options?: Parameters<ReturnType<typeof client.me.allowedOrigins>['get']>[0],
) {
  return {
    queryKey: computed(() => getMeAllowedOriginsOriginIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.me
        .allowedOrigins(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.me.allowedOrigins>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.me.allowedOrigins>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.me.allowedOrigins>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMeAllowedOriginsOriginIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMeAllowedOriginsOriginIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.me
          .allowedOrigins(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.me.allowedOrigins>[0]>) {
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
      const { data, error } = await client.me.allowedOrigins(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.me.allowedOrigins>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getMerchantsQueryOptions(options?: Parameters<typeof client.merchants.get>[0]) {
  return {
    queryKey: getMerchantsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.merchants.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMerchants<
  TData = Extract<Awaited<ReturnType<typeof client.merchants.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.merchants.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.merchants.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.merchants.get>>, { error: null }>['data'],
          ReturnType<typeof getMerchantsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.merchants.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMerchantsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.merchants.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.merchants.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.merchants.post>[0]
            options?: Parameters<typeof client.merchants.post>[1]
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

export function getMerchantsMerchantIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
) {
  return ['merchants', '/merchants/{merchantId}', toValue(params)] as const
}

export function getMerchantsMerchantIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  options?: Parameters<ReturnType<typeof client.merchants>['get']>[0],
) {
  return {
    queryKey: computed(() => getMerchantsMerchantIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .merchants(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMerchantsMerchantId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.merchants>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.merchants>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.merchants>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.merchants>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMerchantsMerchantIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMerchantsMerchantIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .merchants(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>) {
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
      const { data, error } = await client.merchants(toValue(params)).activate.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  options?: Parameters<ReturnType<typeof client.merchants>['apiCredentials']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['merchants', '/merchants/{merchantId}/apiCredentials', toValue(params), keyArgs] as const
}

export function getMerchantsMerchantIdApiCredentialsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  options?: Parameters<ReturnType<typeof client.merchants>['apiCredentials']['get']>[0],
) {
  return {
    queryKey: computed(() => getMerchantsMerchantIdApiCredentialsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .merchants(toValue(params))
        .apiCredentials.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.merchants>['apiCredentials']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.merchants>['apiCredentials']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMerchantsMerchantIdApiCredentialsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMerchantsMerchantIdApiCredentialsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .merchants(toValue(params))
          .apiCredentials.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>) {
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
      const { data, error } = await client
        .merchants(toValue(params))
        .apiCredentials.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.merchants>['apiCredentials']>[0]>,
) {
  return [
    'merchants',
    '/merchants/{merchantId}/apiCredentials/{apiCredentialId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getMerchantsMerchantIdApiCredentialsApiCredentialIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.merchants>['apiCredentials']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getMerchantsMerchantIdApiCredentialsApiCredentialIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .merchants(toValue(params))
        .apiCredentials(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.merchants>['apiCredentials']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getMerchantsMerchantIdApiCredentialsApiCredentialIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getMerchantsMerchantIdApiCredentialsApiCredentialIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .merchants(toValue(params))
          .apiCredentials(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.merchants>['apiCredentials']>[0]>,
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
        .merchants(toValue(params))
        .apiCredentials(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.merchants>['apiCredentials']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.merchants>['apiCredentials']>[0]>,
) {
  return [
    'merchants',
    '/merchants/{merchantId}/apiCredentials/{apiCredentialId}/allowedOrigins',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getMerchantsMerchantIdApiCredentialsApiCredentialIdAllowedOriginsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.merchants>['apiCredentials']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['allowedOrigins']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getMerchantsMerchantIdApiCredentialsApiCredentialIdAllowedOriginsQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .merchants(toValue(params))
        .apiCredentials(toValue(params2))
        .allowedOrigins.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.merchants>['apiCredentials']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getMerchantsMerchantIdApiCredentialsApiCredentialIdAllowedOriginsQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getMerchantsMerchantIdApiCredentialsApiCredentialIdAllowedOriginsQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .merchants(toValue(params))
          .apiCredentials(toValue(params2))
          .allowedOrigins.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.merchants>['apiCredentials']>[0]>,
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
        .merchants(toValue(params))
        .apiCredentials(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.merchants>['apiCredentials']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.merchants>['apiCredentials']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['allowedOrigins']
    >[0]
  >,
) {
  return [
    'merchants',
    '/merchants/{merchantId}/apiCredentials/{apiCredentialId}/allowedOrigins/{originId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getMerchantsMerchantIdApiCredentialsApiCredentialIdAllowedOriginsOriginIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.merchants>['apiCredentials']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['allowedOrigins']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['allowedOrigins']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getMerchantsMerchantIdApiCredentialsApiCredentialIdAllowedOriginsOriginIdQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .merchants(toValue(params))
        .apiCredentials(toValue(params2))
        .allowedOrigins(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.merchants>['apiCredentials']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['allowedOrigins']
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
                    ReturnType<typeof client.merchants>['apiCredentials']
                  >['allowedOrigins']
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
                    ReturnType<typeof client.merchants>['apiCredentials']
                  >['allowedOrigins']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getMerchantsMerchantIdApiCredentialsApiCredentialIdAllowedOriginsOriginIdQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getMerchantsMerchantIdApiCredentialsApiCredentialIdAllowedOriginsOriginIdQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .merchants(toValue(params))
          .apiCredentials(toValue(params2))
          .allowedOrigins(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.merchants>['apiCredentials']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['allowedOrigins']
    >[0]
  >,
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
        .merchants(toValue(params))
        .apiCredentials(toValue(params2))
        .allowedOrigins(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.merchants>['apiCredentials']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.merchants>['apiCredentials']>['allowedOrigins']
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
                    ReturnType<typeof client.merchants>['apiCredentials']
                  >['allowedOrigins']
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.merchants>['apiCredentials']>[0]>,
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
        .merchants(toValue(params))
        .apiCredentials(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.merchants>['apiCredentials']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.merchants>['apiCredentials']>[0]>,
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
        .merchants(toValue(params))
        .apiCredentials(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.merchants>['apiCredentials']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  options?: Parameters<ReturnType<typeof client.merchants>['billingEntities']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['merchants', '/merchants/{merchantId}/billingEntities', toValue(params), keyArgs] as const
}

export function getMerchantsMerchantIdBillingEntitiesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  options?: Parameters<ReturnType<typeof client.merchants>['billingEntities']['get']>[0],
) {
  return {
    queryKey: computed(() => getMerchantsMerchantIdBillingEntitiesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .merchants(toValue(params))
        .billingEntities.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.merchants>['billingEntities']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.merchants>['billingEntities']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMerchantsMerchantIdBillingEntitiesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getMerchantsMerchantIdBillingEntitiesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .merchants(toValue(params))
          .billingEntities.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMerchantsMerchantIdPaymentMethodSettingsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  options?: Parameters<ReturnType<typeof client.merchants>['paymentMethodSettings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'merchants',
    '/merchants/{merchantId}/paymentMethodSettings',
    toValue(params),
    keyArgs,
  ] as const
}

export function getMerchantsMerchantIdPaymentMethodSettingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  options?: Parameters<ReturnType<typeof client.merchants>['paymentMethodSettings']['get']>[0],
) {
  return {
    queryKey: computed(() => getMerchantsMerchantIdPaymentMethodSettingsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .merchants(toValue(params))
        .paymentMethodSettings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.merchants>['paymentMethodSettings']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.merchants>['paymentMethodSettings']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getMerchantsMerchantIdPaymentMethodSettingsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getMerchantsMerchantIdPaymentMethodSettingsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .merchants(toValue(params))
          .paymentMethodSettings.get({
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
>(params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>) {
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
        .merchants(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.merchants>['paymentMethodSettings']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.merchants>['paymentMethodSettings']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.merchants>['paymentMethodSettings']['post']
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.merchants>['paymentMethodSettings']>[0]
  >,
) {
  return [
    'merchants',
    '/merchants/{merchantId}/paymentMethodSettings/{paymentMethodId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getMerchantsMerchantIdPaymentMethodSettingsPaymentMethodIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.merchants>['paymentMethodSettings']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.merchants>['paymentMethodSettings']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getMerchantsMerchantIdPaymentMethodSettingsPaymentMethodIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .merchants(toValue(params))
        .paymentMethodSettings(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.merchants>['paymentMethodSettings']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.merchants>['paymentMethodSettings']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getMerchantsMerchantIdPaymentMethodSettingsPaymentMethodIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getMerchantsMerchantIdPaymentMethodSettingsPaymentMethodIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .merchants(toValue(params))
          .paymentMethodSettings(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.merchants>['paymentMethodSettings']>[0]
  >,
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
        .merchants(toValue(params))
        .paymentMethodSettings(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.merchants>['paymentMethodSettings']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.merchants>['paymentMethodSettings']>[0]
  >,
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
        .merchants(toValue(params))
        .paymentMethodSettings(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.merchants>['paymentMethodSettings']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.merchants>['paymentMethodSettings']>[0]
  >,
) {
  return [
    'merchants',
    '/merchants/{merchantId}/paymentMethodSettings/{paymentMethodId}/getApplePayDomains',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getMerchantsMerchantIdPaymentMethodSettingsPaymentMethodIdGetApplePayDomainsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.merchants>['paymentMethodSettings']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.merchants>['paymentMethodSettings']
    >['getApplePayDomains']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getMerchantsMerchantIdPaymentMethodSettingsPaymentMethodIdGetApplePayDomainsQueryKey(
        params,
        params2,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .merchants(toValue(params))
        .paymentMethodSettings(toValue(params2))
        .getApplePayDomains.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.merchants>['paymentMethodSettings']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getMerchantsMerchantIdPaymentMethodSettingsPaymentMethodIdGetApplePayDomainsQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getMerchantsMerchantIdPaymentMethodSettingsPaymentMethodIdGetApplePayDomainsQueryKey(
          params,
          params2,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .merchants(toValue(params))
          .paymentMethodSettings(toValue(params2))
          .getApplePayDomains.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMerchantsMerchantIdPayoutSettingsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
) {
  return ['merchants', '/merchants/{merchantId}/payoutSettings', toValue(params)] as const
}

export function getMerchantsMerchantIdPayoutSettingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  options?: Parameters<ReturnType<typeof client.merchants>['payoutSettings']['get']>[0],
) {
  return {
    queryKey: computed(() => getMerchantsMerchantIdPayoutSettingsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .merchants(toValue(params))
        .payoutSettings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.merchants>['payoutSettings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.merchants>['payoutSettings']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMerchantsMerchantIdPayoutSettingsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMerchantsMerchantIdPayoutSettingsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .merchants(toValue(params))
          .payoutSettings.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>) {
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
      const { data, error } = await client
        .merchants(toValue(params))
        .payoutSettings.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.merchants>['payoutSettings']>[0]>,
) {
  return [
    'merchants',
    '/merchants/{merchantId}/payoutSettings/{payoutSettingsId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getMerchantsMerchantIdPayoutSettingsPayoutSettingsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.merchants>['payoutSettings']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.merchants>['payoutSettings']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getMerchantsMerchantIdPayoutSettingsPayoutSettingsIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .merchants(toValue(params))
        .payoutSettings(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.merchants>['payoutSettings']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.merchants>['payoutSettings']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.merchants>['payoutSettings']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getMerchantsMerchantIdPayoutSettingsPayoutSettingsIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getMerchantsMerchantIdPayoutSettingsPayoutSettingsIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .merchants(toValue(params))
          .payoutSettings(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.merchants>['payoutSettings']>[0]>,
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
        .merchants(toValue(params))
        .payoutSettings(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.merchants>['payoutSettings']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.merchants>['payoutSettings']>['delete']
              >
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.merchants>['payoutSettings']>[0]>,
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
        .merchants(toValue(params))
        .payoutSettings(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.merchants>['payoutSettings']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  options?: Parameters<ReturnType<typeof client.merchants>['shippingLocations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'merchants',
    '/merchants/{merchantId}/shippingLocations',
    toValue(params),
    keyArgs,
  ] as const
}

export function getMerchantsMerchantIdShippingLocationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  options?: Parameters<ReturnType<typeof client.merchants>['shippingLocations']['get']>[0],
) {
  return {
    queryKey: computed(() => getMerchantsMerchantIdShippingLocationsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .merchants(toValue(params))
        .shippingLocations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.merchants>['shippingLocations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.merchants>['shippingLocations']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMerchantsMerchantIdShippingLocationsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getMerchantsMerchantIdShippingLocationsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .merchants(toValue(params))
          .shippingLocations.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>) {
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
      const { data, error } = await client
        .merchants(toValue(params))
        .shippingLocations.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.merchants>['shippingLocations']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.merchants>['shippingLocations']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.merchants>['shippingLocations']['post']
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
) {
  return ['merchants', '/merchants/{merchantId}/splitConfigurations', toValue(params)] as const
}

export function getMerchantsMerchantIdSplitConfigurationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  options?: Parameters<ReturnType<typeof client.merchants>['splitConfigurations']['get']>[0],
) {
  return {
    queryKey: computed(() => getMerchantsMerchantIdSplitConfigurationsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .merchants(toValue(params))
        .splitConfigurations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMerchantsMerchantIdSplitConfigurationsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMerchantsMerchantIdSplitConfigurationsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .merchants(toValue(params))
          .splitConfigurations.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>) {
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
      const { data, error } = await client
        .merchants(toValue(params))
        .splitConfigurations.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.merchants>['splitConfigurations']>[0]
  >,
) {
  return [
    'merchants',
    '/merchants/{merchantId}/splitConfigurations/{splitConfigurationId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.merchants>['splitConfigurations']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .merchants(toValue(params))
        .splitConfigurations(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.merchants>['splitConfigurations']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getMerchantsMerchantIdSplitConfigurationsSplitConfigurationIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .merchants(toValue(params))
          .splitConfigurations(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.merchants>['splitConfigurations']>[0]
  >,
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
        .merchants(toValue(params))
        .splitConfigurations(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.merchants>['splitConfigurations']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.merchants>['splitConfigurations']>[0]
  >,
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
        .merchants(toValue(params))
        .splitConfigurations(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.merchants>['splitConfigurations']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.merchants>['splitConfigurations']>[0]
  >,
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
        .merchants(toValue(params))
        .splitConfigurations(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.merchants>['splitConfigurations']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.merchants>['splitConfigurations']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['rules']>[0]
  >,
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
        .merchants(toValue(params))
        .splitConfigurations(toValue(params2))
        .rules(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.merchants>['splitConfigurations']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['rules']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.merchants>['splitConfigurations']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['rules']>[0]
  >,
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
        .merchants(toValue(params))
        .splitConfigurations(toValue(params2))
        .rules(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.merchants>['splitConfigurations']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['rules']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.merchants>['splitConfigurations']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['rules']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['rules']
      >['splitLogic']
    >[0]
  >,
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
        .merchants(toValue(params))
        .splitConfigurations(toValue(params2))
        .rules(toValue(params3))
        .splitLogic(toValue(params4))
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.merchants>['splitConfigurations']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['rules']>[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.merchants>['splitConfigurations']>['rules']
      >['splitLogic']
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  options?: Parameters<ReturnType<typeof client.merchants>['stores']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['merchants', '/merchants/{merchantId}/stores', toValue(params), keyArgs] as const
}

export function getMerchantsMerchantIdStoresQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  options?: Parameters<ReturnType<typeof client.merchants>['stores']['get']>[0],
) {
  return {
    queryKey: computed(() => getMerchantsMerchantIdStoresQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .merchants(toValue(params))
        .stores.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.merchants>['stores']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.merchants>['stores']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMerchantsMerchantIdStoresQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMerchantsMerchantIdStoresQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .merchants(toValue(params))
          .stores.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>) {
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
      const { data, error } = await client.merchants(toValue(params)).stores.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.merchants>['stores']>[0]>,
  options: Parameters<
    ReturnType<ReturnType<typeof client.merchants>['stores']>['terminalLogos']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'merchants',
    '/merchants/{merchantId}/stores/{reference}/terminalLogos',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getMerchantsMerchantIdStoresReferenceTerminalLogosQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.merchants>['stores']>[0]>,
  options: Parameters<
    ReturnType<ReturnType<typeof client.merchants>['stores']>['terminalLogos']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getMerchantsMerchantIdStoresReferenceTerminalLogosQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .merchants(toValue(params))
        .stores(toValue(params2))
        .terminalLogos.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.merchants>['stores']>[0]>,
  options: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.merchants>['stores']>['terminalLogos']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getMerchantsMerchantIdStoresReferenceTerminalLogosQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getMerchantsMerchantIdStoresReferenceTerminalLogosQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .merchants(toValue(params))
          .stores(toValue(params2))
          .terminalLogos.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.merchants>['stores']>[0]>,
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
        .merchants(toValue(params))
        .stores(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.merchants>['stores']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.merchants>['stores']>[0]>,
) {
  return [
    'merchants',
    '/merchants/{merchantId}/stores/{reference}/terminalSettings',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getMerchantsMerchantIdStoresReferenceTerminalSettingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.merchants>['stores']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.merchants>['stores']>['terminalSettings']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getMerchantsMerchantIdStoresReferenceTerminalSettingsQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .merchants(toValue(params))
        .stores(toValue(params2))
        .terminalSettings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.merchants>['stores']>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.merchants>['stores']>['terminalSettings']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getMerchantsMerchantIdStoresReferenceTerminalSettingsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getMerchantsMerchantIdStoresReferenceTerminalSettingsQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .merchants(toValue(params))
          .stores(toValue(params2))
          .terminalSettings.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.merchants>['stores']>[0]>,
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
        .merchants(toValue(params))
        .stores(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.merchants>['stores']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.merchants>['stores']
                >['terminalSettings']['patch']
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.merchants>['stores']>[0]>,
) {
  return [
    'merchants',
    '/merchants/{merchantId}/stores/{storeId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getMerchantsMerchantIdStoresStoreIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.merchants>['stores']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.merchants>['stores']>['get']>[0],
) {
  return {
    queryKey: computed(() => getMerchantsMerchantIdStoresStoreIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .merchants(toValue(params))
        .stores(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.merchants>['stores']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.merchants>['stores']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.merchants>['stores']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMerchantsMerchantIdStoresStoreIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMerchantsMerchantIdStoresStoreIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .merchants(toValue(params))
          .stores(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.merchants>['stores']>[0]>,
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
      const { data, error } = await client
        .merchants(toValue(params))
        .stores(toValue(params2))
        .patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.merchants>['stores']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  options: Parameters<ReturnType<typeof client.merchants>['terminalLogos']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['merchants', '/merchants/{merchantId}/terminalLogos', toValue(params), keyArgs] as const
}

export function getMerchantsMerchantIdTerminalLogosQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  options: Parameters<ReturnType<typeof client.merchants>['terminalLogos']['get']>[0],
) {
  return {
    queryKey: computed(() => getMerchantsMerchantIdTerminalLogosQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .merchants(toValue(params))
        .terminalLogos.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalLogos']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalLogos']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMerchantsMerchantIdTerminalLogosQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMerchantsMerchantIdTerminalLogosQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .merchants(toValue(params))
          .terminalLogos.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>) {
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
      const { data, error } = await client
        .merchants(toValue(params))
        .terminalLogos.patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
) {
  return ['merchants', '/merchants/{merchantId}/terminalModels', toValue(params)] as const
}

export function getMerchantsMerchantIdTerminalModelsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  options?: Parameters<ReturnType<typeof client.merchants>['terminalModels']['get']>[0],
) {
  return {
    queryKey: computed(() => getMerchantsMerchantIdTerminalModelsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .merchants(toValue(params))
        .terminalModels.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalModels']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalModels']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMerchantsMerchantIdTerminalModelsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMerchantsMerchantIdTerminalModelsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .merchants(toValue(params))
          .terminalModels.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMerchantsMerchantIdTerminalOrdersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  options?: Parameters<ReturnType<typeof client.merchants>['terminalOrders']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['merchants', '/merchants/{merchantId}/terminalOrders', toValue(params), keyArgs] as const
}

export function getMerchantsMerchantIdTerminalOrdersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  options?: Parameters<ReturnType<typeof client.merchants>['terminalOrders']['get']>[0],
) {
  return {
    queryKey: computed(() => getMerchantsMerchantIdTerminalOrdersQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .merchants(toValue(params))
        .terminalOrders.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalOrders']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalOrders']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMerchantsMerchantIdTerminalOrdersQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMerchantsMerchantIdTerminalOrdersQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .merchants(toValue(params))
          .terminalOrders.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>) {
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
      const { data, error } = await client
        .merchants(toValue(params))
        .terminalOrders.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.merchants>['terminalOrders']>[0]>,
) {
  return [
    'merchants',
    '/merchants/{merchantId}/terminalOrders/{orderId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getMerchantsMerchantIdTerminalOrdersOrderIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.merchants>['terminalOrders']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.merchants>['terminalOrders']>['get']>[0],
) {
  return {
    queryKey: computed(() => getMerchantsMerchantIdTerminalOrdersOrderIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .merchants(toValue(params))
        .terminalOrders(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.merchants>['terminalOrders']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.merchants>['terminalOrders']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.merchants>['terminalOrders']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getMerchantsMerchantIdTerminalOrdersOrderIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getMerchantsMerchantIdTerminalOrdersOrderIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .merchants(toValue(params))
          .terminalOrders(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.merchants>['terminalOrders']>[0]>,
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
        .merchants(toValue(params))
        .terminalOrders(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.merchants>['terminalOrders']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.merchants>['terminalOrders']>[0]>,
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
        .merchants(toValue(params))
        .terminalOrders(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.merchants>['terminalOrders']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  options: Parameters<ReturnType<typeof client.merchants>['terminalProducts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'merchants',
    '/merchants/{merchantId}/terminalProducts',
    toValue(params),
    keyArgs,
  ] as const
}

export function getMerchantsMerchantIdTerminalProductsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  options: Parameters<ReturnType<typeof client.merchants>['terminalProducts']['get']>[0],
) {
  return {
    queryKey: computed(() => getMerchantsMerchantIdTerminalProductsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .merchants(toValue(params))
        .terminalProducts.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalProducts']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalProducts']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMerchantsMerchantIdTerminalProductsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getMerchantsMerchantIdTerminalProductsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .merchants(toValue(params))
          .terminalProducts.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMerchantsMerchantIdTerminalSettingsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
) {
  return ['merchants', '/merchants/{merchantId}/terminalSettings', toValue(params)] as const
}

export function getMerchantsMerchantIdTerminalSettingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  options?: Parameters<ReturnType<typeof client.merchants>['terminalSettings']['get']>[0],
) {
  return {
    queryKey: computed(() => getMerchantsMerchantIdTerminalSettingsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .merchants(toValue(params))
        .terminalSettings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalSettings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalSettings']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMerchantsMerchantIdTerminalSettingsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMerchantsMerchantIdTerminalSettingsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .merchants(toValue(params))
          .terminalSettings.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>) {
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
      const { data, error } = await client
        .merchants(toValue(params))
        .terminalSettings.patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalSettings']['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.merchants>['terminalSettings']['patch']>[0]
            options?: Parameters<
              ReturnType<typeof client.merchants>['terminalSettings']['patch']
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  options?: Parameters<ReturnType<typeof client.merchants>['users']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['merchants', '/merchants/{merchantId}/users', toValue(params), keyArgs] as const
}

export function getMerchantsMerchantIdUsersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  options?: Parameters<ReturnType<typeof client.merchants>['users']['get']>[0],
) {
  return {
    queryKey: computed(() => getMerchantsMerchantIdUsersQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .merchants(toValue(params))
        .users.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.merchants>['users']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.merchants>['users']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMerchantsMerchantIdUsersQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMerchantsMerchantIdUsersQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .merchants(toValue(params))
          .users.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>) {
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
      const { data, error } = await client.merchants(toValue(params)).users.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.merchants>['users']>[0]>,
) {
  return [
    'merchants',
    '/merchants/{merchantId}/users/{userId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getMerchantsMerchantIdUsersUserIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.merchants>['users']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.merchants>['users']>['get']>[0],
) {
  return {
    queryKey: computed(() => getMerchantsMerchantIdUsersUserIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .merchants(toValue(params))
        .users(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.merchants>['users']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.merchants>['users']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.merchants>['users']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMerchantsMerchantIdUsersUserIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMerchantsMerchantIdUsersUserIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .merchants(toValue(params))
          .users(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.merchants>['users']>[0]>,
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
      const { data, error } = await client
        .merchants(toValue(params))
        .users(toValue(params2))
        .patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.merchants>['users']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.merchants>['users']>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.merchants>['users']>['patch']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.merchants>['users']>['patch']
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  options?: Parameters<ReturnType<typeof client.merchants>['webhooks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['merchants', '/merchants/{merchantId}/webhooks', toValue(params), keyArgs] as const
}

export function getMerchantsMerchantIdWebhooksQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  options?: Parameters<ReturnType<typeof client.merchants>['webhooks']['get']>[0],
) {
  return {
    queryKey: computed(() => getMerchantsMerchantIdWebhooksQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .merchants(toValue(params))
        .webhooks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.merchants>['webhooks']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.merchants>['webhooks']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMerchantsMerchantIdWebhooksQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMerchantsMerchantIdWebhooksQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .merchants(toValue(params))
          .webhooks.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>) {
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
      const { data, error } = await client.merchants(toValue(params)).webhooks.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.merchants>['webhooks']>[0]>,
) {
  return [
    'merchants',
    '/merchants/{merchantId}/webhooks/{webhookId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getMerchantsMerchantIdWebhooksWebhookIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.merchants>['webhooks']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.merchants>['webhooks']>['get']>[0],
) {
  return {
    queryKey: computed(() => getMerchantsMerchantIdWebhooksWebhookIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .merchants(toValue(params))
        .webhooks(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.merchants>['webhooks']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.merchants>['webhooks']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.merchants>['webhooks']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMerchantsMerchantIdWebhooksWebhookIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMerchantsMerchantIdWebhooksWebhookIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .merchants(toValue(params))
          .webhooks(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.merchants>['webhooks']>[0]>,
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
      const { data, error } = await client
        .merchants(toValue(params))
        .webhooks(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.merchants>['webhooks']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.merchants>['webhooks']>[0]>,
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
      const { data, error } = await client
        .merchants(toValue(params))
        .webhooks(toValue(params2))
        .patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.merchants>['webhooks']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.merchants>['webhooks']>['patch']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.merchants>['webhooks']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.merchants>['webhooks']>['patch']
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.merchants>['webhooks']>[0]>,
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
        .merchants(toValue(params))
        .webhooks(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.merchants>['webhooks']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.merchants>['webhooks']>[0]>,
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
        .merchants(toValue(params))
        .webhooks(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.merchants>['webhooks']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.merchants>['webhooks']>['test']['post']
              >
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
        { mutationFn?: unknown }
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

export function getStoresQueryOptions(options?: Parameters<typeof client.stores.get>[0]) {
  return {
    queryKey: getStoresQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.stores.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useStores<
  TData = Extract<Awaited<ReturnType<typeof client.stores.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.stores.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.stores.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.stores.get>>, { error: null }>['data'],
          ReturnType<typeof getStoresQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.stores.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStoresQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.stores.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.stores.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.stores.post>[0]
            options?: Parameters<typeof client.stores.post>[1]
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

export function getStoresStoreIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.stores>[0]>,
) {
  return ['stores', '/stores/{storeId}', toValue(params)] as const
}

export function getStoresStoreIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.stores>[0]>,
  options?: Parameters<ReturnType<typeof client.stores>['get']>[0],
) {
  return {
    queryKey: computed(() => getStoresStoreIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .stores(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useStoresStoreId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.stores>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.stores>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.stores>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.stores>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.stores>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStoresStoreIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.stores>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getStoresStoreIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .stores(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchStoresStoreIdMutationKey() {
  return ['stores', '/stores/{storeId}', 'PATCH'] as const
}

export function getPatchStoresStoreIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.stores>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.stores>[0]>) {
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
      const { data, error } = await client.stores(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchStoresStoreId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.stores>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.stores>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.stores>[0]>,
  options: Parameters<ReturnType<typeof client.stores>['terminalLogos']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['stores', '/stores/{storeId}/terminalLogos', toValue(params), keyArgs] as const
}

export function getStoresStoreIdTerminalLogosQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.stores>[0]>,
  options: Parameters<ReturnType<typeof client.stores>['terminalLogos']['get']>[0],
) {
  return {
    queryKey: computed(() => getStoresStoreIdTerminalLogosQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .stores(toValue(params))
        .terminalLogos.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.stores>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.stores>['terminalLogos']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.stores>['terminalLogos']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStoresStoreIdTerminalLogosQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getStoresStoreIdTerminalLogosQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .stores(toValue(params))
          .terminalLogos.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.stores>[0]>) {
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
      const { data, error } = await client
        .stores(toValue(params))
        .terminalLogos.patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.stores>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.stores>[0]>,
) {
  return ['stores', '/stores/{storeId}/terminalSettings', toValue(params)] as const
}

export function getStoresStoreIdTerminalSettingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.stores>[0]>,
  options?: Parameters<ReturnType<typeof client.stores>['terminalSettings']['get']>[0],
) {
  return {
    queryKey: computed(() => getStoresStoreIdTerminalSettingsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .stores(toValue(params))
        .terminalSettings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.stores>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.stores>['terminalSettings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.stores>['terminalSettings']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStoresStoreIdTerminalSettingsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getStoresStoreIdTerminalSettingsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .stores(toValue(params))
          .terminalSettings.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.stores>[0]>) {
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
      const { data, error } = await client
        .stores(toValue(params))
        .terminalSettings.patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.stores>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getTerminalsQueryOptions(options?: Parameters<typeof client.terminals.get>[0]) {
  return {
    queryKey: getTerminalsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.terminals.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTerminals<
  TData = Extract<Awaited<ReturnType<typeof client.terminals.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.terminals.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.terminals.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.terminals.get>>, { error: null }>['data'],
          ReturnType<typeof getTerminalsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.terminals.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTerminalsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.terminals.get({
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
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.terminals>[0]>) {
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
      const { data, error } = await client.terminals(toValue(params)).reassign.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.terminals>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.terminals>[0]>,
) {
  return ['terminals', '/terminals/{terminalId}/terminalLogos', toValue(params)] as const
}

export function getTerminalsTerminalIdTerminalLogosQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.terminals>[0]>,
  options?: Parameters<ReturnType<typeof client.terminals>['terminalLogos']['get']>[0],
) {
  return {
    queryKey: computed(() => getTerminalsTerminalIdTerminalLogosQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .terminals(toValue(params))
        .terminalLogos.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.terminals>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.terminals>['terminalLogos']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.terminals>['terminalLogos']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTerminalsTerminalIdTerminalLogosQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getTerminalsTerminalIdTerminalLogosQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .terminals(toValue(params))
          .terminalLogos.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.terminals>[0]>) {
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
      const { data, error } = await client
        .terminals(toValue(params))
        .terminalLogos.patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.terminals>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.terminals>[0]>,
) {
  return ['terminals', '/terminals/{terminalId}/terminalSettings', toValue(params)] as const
}

export function getTerminalsTerminalIdTerminalSettingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.terminals>[0]>,
  options?: Parameters<ReturnType<typeof client.terminals>['terminalSettings']['get']>[0],
) {
  return {
    queryKey: computed(() => getTerminalsTerminalIdTerminalSettingsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .terminals(toValue(params))
        .terminalSettings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.terminals>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.terminals>['terminalSettings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.terminals>['terminalSettings']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTerminalsTerminalIdTerminalSettingsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getTerminalsTerminalIdTerminalSettingsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .terminals(toValue(params))
          .terminalSettings.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.terminals>[0]>) {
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
      const { data, error } = await client
        .terminals(toValue(params))
        .terminalSettings.patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.terminals>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.terminals>['terminalSettings']['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.terminals>['terminalSettings']['patch']>[0]
            options?: Parameters<
              ReturnType<typeof client.terminals>['terminalSettings']['patch']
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
>(params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>) {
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
      const { data, error } = await client
        .companies(toValue(params))
        .campaignManagement.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.companies>['campaignManagement']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.companies>['campaignManagement']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.companies>['campaignManagement']['post']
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.companies>['campaignManagement']['accountHolders']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.companies>['campaignManagement']['accountHolders']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'companies',
    '/companies/{companyId}/campaignManagement/accountHolders/{accountHolderId}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getCompaniesCompanyIdCampaignManagementAccountHoldersAccountHolderIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.companies>['campaignManagement']['accountHolders']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.companies>['campaignManagement']['accountHolders']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCompaniesCompanyIdCampaignManagementAccountHoldersAccountHolderIdQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .campaignManagement.accountHolders(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.companies>['campaignManagement']['accountHolders']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getCompaniesCompanyIdCampaignManagementAccountHoldersAccountHolderIdQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getCompaniesCompanyIdCampaignManagementAccountHoldersAccountHolderIdQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .campaignManagement.accountHolders(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.companies>['campaignManagement']>[0]
  >,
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
        .companies(toValue(params))
        .campaignManagement(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.companies>['campaignManagement']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.companies>['campaignManagement']>[0]
  >,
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
        .companies(toValue(params))
        .campaignManagement(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.companies>['campaignManagement']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.companies>['campaignManagement']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.companies>['campaignManagement']>['status']>[0]
  >,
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
        .companies(toValue(params))
        .campaignManagement(toValue(params2))
        .status(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.companies>['campaignManagement']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.companies>['campaignManagement']>['status']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
) {
  return ['companies', '/companies/{companyId}/clientCertificates', toValue(params)] as const
}

export function getCompaniesCompanyIdClientCertificatesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options?: Parameters<ReturnType<typeof client.companies>['clientCertificates']['get']>[0],
) {
  return {
    queryKey: computed(() => getCompaniesCompanyIdClientCertificatesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .clientCertificates.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.companies>['clientCertificates']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.companies>['clientCertificates']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCompaniesCompanyIdClientCertificatesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getCompaniesCompanyIdClientCertificatesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .clientCertificates.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>) {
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
      const { data, error } = await client
        .companies(toValue(params))
        .clientCertificates.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.companies>['clientCertificates']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.companies>['clientCertificates']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.companies>['clientCertificates']['post']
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
>(params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>) {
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
      const { data, error } = await client.companies(toValue(params)).nonprofits.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options?: Parameters<ReturnType<typeof client.companies>['terminalThemes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['companies', '/companies/{companyId}/terminalThemes', toValue(params), keyArgs] as const
}

export function getCompaniesCompanyIdTerminalThemesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options?: Parameters<ReturnType<typeof client.companies>['terminalThemes']['get']>[0],
) {
  return {
    queryKey: computed(() => getCompaniesCompanyIdTerminalThemesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .terminalThemes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.companies>['terminalThemes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.companies>['terminalThemes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCompaniesCompanyIdTerminalThemesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getCompaniesCompanyIdTerminalThemesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .terminalThemes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>) {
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
      const { data, error } = await client
        .companies(toValue(params))
        .terminalThemes.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>) {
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
        .companies(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['terminalThemes']>[0]>,
) {
  return [
    'companies',
    '/companies/{companyId}/terminalThemes/{id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getCompaniesCompanyIdTerminalThemesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['terminalThemes']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.companies>['terminalThemes']>['get']>[0],
) {
  return {
    queryKey: computed(() => getCompaniesCompanyIdTerminalThemesIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .companies(toValue(params))
        .terminalThemes(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['terminalThemes']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.companies>['terminalThemes']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.companies>['terminalThemes']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCompaniesCompanyIdTerminalThemesIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getCompaniesCompanyIdTerminalThemesIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .companies(toValue(params))
          .terminalThemes(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['terminalThemes']>[0]>,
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
        .companies(toValue(params))
        .terminalThemes(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['terminalThemes']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.companies>['terminalThemes']>['delete']
              >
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['terminalThemes']>[0]>,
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
        .companies(toValue(params))
        .terminalThemes(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['terminalThemes']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['terminalThemes']>[0]>,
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
        .companies(toValue(params))
        .terminalThemes(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['terminalThemes']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['terminalThemes']>[0]>,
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
        .companies(toValue(params))
        .terminalThemes(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['terminalThemes']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['terminalThemes']>[0]>,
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
        .companies(toValue(params))
        .terminalThemes(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['terminalThemes']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.companies>['terminalThemes']
                >['assets']['delete']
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['terminalThemes']>[0]>,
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
        .companies(toValue(params))
        .terminalThemes(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.companies>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.companies>['terminalThemes']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  options?: Parameters<ReturnType<typeof client.merchants>['terminalThemes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['merchants', '/merchants/{merchantId}/terminalThemes', toValue(params), keyArgs] as const
}

export function getMerchantsMerchantIdTerminalThemesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  options?: Parameters<ReturnType<typeof client.merchants>['terminalThemes']['get']>[0],
) {
  return {
    queryKey: computed(() => getMerchantsMerchantIdTerminalThemesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .merchants(toValue(params))
        .terminalThemes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalThemes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.merchants>['terminalThemes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMerchantsMerchantIdTerminalThemesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMerchantsMerchantIdTerminalThemesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .merchants(toValue(params))
          .terminalThemes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>) {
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
      const { data, error } = await client
        .merchants(toValue(params))
        .terminalThemes.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>) {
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
        .merchants(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.merchants>['terminalThemes']>[0]>,
) {
  return [
    'merchants',
    '/merchants/{merchantId}/terminalThemes/{id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getMerchantsMerchantIdTerminalThemesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.merchants>['terminalThemes']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.merchants>['terminalThemes']>['get']>[0],
) {
  return {
    queryKey: computed(() => getMerchantsMerchantIdTerminalThemesIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .merchants(toValue(params))
        .terminalThemes(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.merchants>['terminalThemes']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.merchants>['terminalThemes']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.merchants>['terminalThemes']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getMerchantsMerchantIdTerminalThemesIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getMerchantsMerchantIdTerminalThemesIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .merchants(toValue(params))
          .terminalThemes(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.merchants>['terminalThemes']>[0]>,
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
        .merchants(toValue(params))
        .terminalThemes(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.merchants>['terminalThemes']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.merchants>['terminalThemes']>['delete']
              >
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.merchants>['terminalThemes']>[0]>,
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
        .merchants(toValue(params))
        .terminalThemes(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.merchants>['terminalThemes']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.merchants>['terminalThemes']>[0]>,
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
        .merchants(toValue(params))
        .terminalThemes(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.merchants>['terminalThemes']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.merchants>['terminalThemes']>[0]>,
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
        .merchants(toValue(params))
        .terminalThemes(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.merchants>['terminalThemes']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.merchants>['terminalThemes']>[0]>,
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
        .merchants(toValue(params))
        .terminalThemes(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.merchants>['terminalThemes']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.merchants>['terminalThemes']
                >['assets']['delete']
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.merchants>['terminalThemes']>[0]>,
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
        .merchants(toValue(params))
        .terminalThemes(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.merchants>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.merchants>['terminalThemes']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.stores>[0]>) {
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
      const { data, error } = await client
        .stores(toValue(params))
        .terminalThemes.unapply.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.stores>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.stores>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.stores>['terminalThemes']>[0]>,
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
        .stores(toValue(params))
        .terminalThemes(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.stores>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.stores>['terminalThemes']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.terminals>[0]>) {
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
        .terminals(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.terminals>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.terminals>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.terminals>['terminalThemes']>[0]>,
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
        .terminals(toValue(params))
        .terminalThemes(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.terminals>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.terminals>['terminalThemes']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
