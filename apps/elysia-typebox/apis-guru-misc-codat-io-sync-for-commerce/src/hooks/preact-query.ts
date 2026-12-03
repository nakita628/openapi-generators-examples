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

export function getClientsKey() {
  return ['clients'] as const
}

export function getCompaniesKey() {
  return ['companies'] as const
}

export function getConfigKey() {
  return ['config'] as const
}

export function getMetaKey() {
  return ['meta'] as const
}

export function getSyncKey() {
  return ['sync'] as const
}

export function getClientsClientIdConfigUiAccountsPlatformPlatformKeyQueryKey(
  params: Parameters<typeof client.clients>[0],
  params2: Parameters<ReturnType<typeof client.clients>['config']['ui']['accounts']['platform']>[0],
) {
  return [
    'clients',
    '/clients/{clientId}/config/ui/accounts/platform/{platformKey}',
    params,
    params2,
  ] as const
}

export function getClientsClientIdConfigUiAccountsPlatformPlatformKeyQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.clients>['config']['ui']['accounts']['platform']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.clients>['config']['ui']['accounts']['platform']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.clients>[0],
  params2: Parameters<ReturnType<typeof client.clients>['config']['ui']['accounts']['platform']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.clients>['config']['ui']['accounts']['platform']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.clients>['config']['ui']['accounts']['platform']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getClientsClientIdConfigUiAccountsPlatformPlatformKeyQueryKey>
  >({
    queryKey: getClientsClientIdConfigUiAccountsPlatformPlatformKeyQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .clients(params)
        .config.ui.accounts.platform(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useClientsClientIdConfigUiAccountsPlatformPlatformKey<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.clients>['config']['ui']['accounts']['platform']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.clients>['config']['ui']['accounts']['platform']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.clients>[0],
  params2: Parameters<ReturnType<typeof client.clients>['config']['ui']['accounts']['platform']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.clients>['config']['ui']['accounts']['platform']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClientsClientIdConfigUiAccountsPlatformPlatformKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.clients>['config']['ui']['accounts']['platform']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getClientsClientIdConfigUiAccountsPlatformPlatformKeyQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseClientsClientIdConfigUiAccountsPlatformPlatformKey<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.clients>['config']['ui']['accounts']['platform']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.clients>['config']['ui']['accounts']['platform']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.clients>[0],
  params2: Parameters<ReturnType<typeof client.clients>['config']['ui']['accounts']['platform']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.clients>['config']['ui']['accounts']['platform']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getClientsClientIdConfigUiAccountsPlatformPlatformKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.clients>['config']['ui']['accounts']['platform']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getClientsClientIdConfigUiAccountsPlatformPlatformKeyQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostCompaniesCompanyIdSyncCommerceLatestMutationKey() {
  return ['companies', '/companies/{companyId}/sync/commerce/latest', 'POST'] as const
}

export function getPostCompaniesCompanyIdSyncCommerceLatestMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.companies>['sync']['commerce']['latest']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.companies>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.companies>['sync']['commerce']['latest']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.companies>['sync']['commerce']['latest']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.companies>['sync']['commerce']['latest']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCompaniesCompanyIdSyncCommerceLatestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .companies(params)
        .sync.commerce.latest.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCompaniesCompanyIdSyncCommerceLatest<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.companies>['sync']['commerce']['latest']['post']>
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
            ReturnType<ReturnType<typeof client.companies>['sync']['commerce']['latest']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.companies>['sync']['commerce']['latest']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.companies>['sync']['commerce']['latest']['post']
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
  const mutationDefaults = getPostCompaniesCompanyIdSyncCommerceLatestMutationOptions<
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

export function getConfigCompaniesCompanyIdSyncCommerceQueryKey(
  params: Parameters<typeof client.config.companies>[0],
) {
  return ['config', '/config/companies/{companyId}/sync/commerce', params] as const
}

export function getConfigCompaniesCompanyIdSyncCommerceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.config.companies>['sync']['commerce']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.config.companies>['sync']['commerce']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.config.companies>[0],
  options?: Parameters<ReturnType<typeof client.config.companies>['sync']['commerce']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.config.companies>['sync']['commerce']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConfigCompaniesCompanyIdSyncCommerceQueryKey>
  >({
    queryKey: getConfigCompaniesCompanyIdSyncCommerceQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.config
        .companies(params)
        .sync.commerce.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useConfigCompaniesCompanyIdSyncCommerce<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.config.companies>['sync']['commerce']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.config.companies>['sync']['commerce']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.config.companies>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.config.companies>['sync']['commerce']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConfigCompaniesCompanyIdSyncCommerceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.config.companies>['sync']['commerce']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getConfigCompaniesCompanyIdSyncCommerceQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseConfigCompaniesCompanyIdSyncCommerce<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.config.companies>['sync']['commerce']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.config.companies>['sync']['commerce']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.config.companies>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.config.companies>['sync']['commerce']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConfigCompaniesCompanyIdSyncCommerceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.config.companies>['sync']['commerce']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getConfigCompaniesCompanyIdSyncCommerceQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostConfigCompaniesCompanyIdSyncCommerceMutationKey() {
  return ['config', '/config/companies/{companyId}/sync/commerce', 'POST'] as const
}

export function getPostConfigCompaniesCompanyIdSyncCommerceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.config.companies>['sync']['commerce']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.config.companies>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.config.companies>['sync']['commerce']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.config.companies>['sync']['commerce']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.config.companies>['sync']['commerce']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConfigCompaniesCompanyIdSyncCommerceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.config
        .companies(params)
        .sync.commerce.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostConfigCompaniesCompanyIdSyncCommerce<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.config.companies>['sync']['commerce']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.config.companies>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.config.companies>['sync']['commerce']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.config.companies>['sync']['commerce']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.config.companies>['sync']['commerce']['post']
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
  const mutationDefaults = getPostConfigCompaniesCompanyIdSyncCommerceMutationOptions<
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

export function getConfigIntegrationsQueryKey() {
  return ['config', '/config/integrations'] as const
}

export function getConfigIntegrationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.config.integrations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.config.integrations.get>>['error'], null>,
>(options?: Parameters<typeof client.config.integrations.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.config.integrations.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getConfigIntegrationsQueryKey>
  >({
    queryKey: getConfigIntegrationsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.config.integrations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useConfigIntegrations<
  TData = Extract<
    Awaited<ReturnType<typeof client.config.integrations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.config.integrations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.config.integrations.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConfigIntegrationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.config.integrations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getConfigIntegrationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseConfigIntegrations<
  TData = Extract<
    Awaited<ReturnType<typeof client.config.integrations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.config.integrations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.config.integrations.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConfigIntegrationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.config.integrations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getConfigIntegrationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getConfigIntegrationsPlatformKeyBrandingQueryKey(
  params: Parameters<typeof client.config.integrations>[0],
) {
  return ['config', '/config/integrations/{platformKey}/branding', params] as const
}

export function getConfigIntegrationsPlatformKeyBrandingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.config.integrations>['branding']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.config.integrations>['branding']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.config.integrations>[0],
  options?: Parameters<ReturnType<typeof client.config.integrations>['branding']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.config.integrations>['branding']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConfigIntegrationsPlatformKeyBrandingQueryKey>
  >({
    queryKey: getConfigIntegrationsPlatformKeyBrandingQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.config
        .integrations(params)
        .branding.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useConfigIntegrationsPlatformKeyBranding<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.config.integrations>['branding']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.config.integrations>['branding']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.config.integrations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.config.integrations>['branding']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConfigIntegrationsPlatformKeyBrandingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.config.integrations>['branding']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getConfigIntegrationsPlatformKeyBrandingQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseConfigIntegrationsPlatformKeyBranding<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.config.integrations>['branding']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.config.integrations>['branding']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.config.integrations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.config.integrations>['branding']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConfigIntegrationsPlatformKeyBrandingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.config.integrations>['branding']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getConfigIntegrationsPlatformKeyBrandingQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getConfigSyncCommerceCommerceKeyAccountingKeyStartQueryKey(
  params: Parameters<typeof client.config.sync.commerce>[0],
  params2: Parameters<ReturnType<typeof client.config.sync.commerce>>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.config.sync.commerce>>['start']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'config',
    '/config/sync/commerce/{commerceKey}/{accountingKey}/start',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getConfigSyncCommerceCommerceKeyAccountingKeyStartQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.config.sync.commerce>>['start']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.config.sync.commerce>>['start']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.config.sync.commerce>[0],
  params2: Parameters<ReturnType<typeof client.config.sync.commerce>>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.config.sync.commerce>>['start']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.config.sync.commerce>>['start']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConfigSyncCommerceCommerceKeyAccountingKeyStartQueryKey>
  >({
    queryKey: getConfigSyncCommerceCommerceKeyAccountingKeyStartQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.config.sync
        .commerce(params)(params2)
        .start.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useConfigSyncCommerceCommerceKeyAccountingKeyStart<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.config.sync.commerce>>['start']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.config.sync.commerce>>['start']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.config.sync.commerce>[0],
  params2: Parameters<ReturnType<typeof client.config.sync.commerce>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.config.sync.commerce>>['start']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConfigSyncCommerceCommerceKeyAccountingKeyStartQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.config.sync.commerce>>['start']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getConfigSyncCommerceCommerceKeyAccountingKeyStartQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseConfigSyncCommerceCommerceKeyAccountingKeyStart<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.config.sync.commerce>>['start']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.config.sync.commerce>>['start']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.config.sync.commerce>[0],
  params2: Parameters<ReturnType<typeof client.config.sync.commerce>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.config.sync.commerce>>['start']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getConfigSyncCommerceCommerceKeyAccountingKeyStartQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.config.sync.commerce>>['start']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getConfigSyncCommerceCommerceKeyAccountingKeyStartQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getMetaCompaniesQueryKey(options: Parameters<typeof client.meta.companies.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['meta', '/meta/companies', keyArgs] as const
}

export function getMetaCompaniesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.meta.companies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.meta.companies.get>>['error'], null>,
>(options: Parameters<typeof client.meta.companies.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.meta.companies.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMetaCompaniesQueryKey>
  >({
    queryKey: getMetaCompaniesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.meta.companies.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMetaCompanies<
  TData = Extract<Awaited<ReturnType<typeof client.meta.companies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.meta.companies.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.meta.companies.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMetaCompaniesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.meta.companies.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getMetaCompaniesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMetaCompanies<
  TData = Extract<Awaited<ReturnType<typeof client.meta.companies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.meta.companies.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.meta.companies.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMetaCompaniesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.meta.companies.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getMetaCompaniesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostMetaCompaniesSyncMutationKey() {
  return ['meta', '/meta/companies/sync', 'POST'] as const
}

export function getPostMetaCompaniesSyncMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.meta.companies.sync.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.meta.companies.sync.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.meta.companies.sync.post>[0]
      options?: Parameters<typeof client.meta.companies.sync.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMetaCompaniesSyncMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.meta.companies.sync.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMetaCompaniesSync<
  TError = Exclude<Awaited<ReturnType<typeof client.meta.companies.sync.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.meta.companies.sync.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.meta.companies.sync.post>[0]
          options?: Parameters<typeof client.meta.companies.sync.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMetaCompaniesSyncMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMetaCompaniesCompanyIdConnectionsQueryKey(
  params: Parameters<typeof client.meta.companies>[0],
) {
  return ['meta', '/meta/companies/{companyId}/connections', params] as const
}

export function getMetaCompaniesCompanyIdConnectionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.meta.companies>['connections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.meta.companies>['connections']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.meta.companies>[0],
  options?: Parameters<ReturnType<typeof client.meta.companies>['connections']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.meta.companies>['connections']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMetaCompaniesCompanyIdConnectionsQueryKey>
  >({
    queryKey: getMetaCompaniesCompanyIdConnectionsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.meta
        .companies(params)
        .connections.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMetaCompaniesCompanyIdConnections<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.meta.companies>['connections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.meta.companies>['connections']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.meta.companies>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.meta.companies>['connections']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMetaCompaniesCompanyIdConnectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.meta.companies>['connections']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMetaCompaniesCompanyIdConnectionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMetaCompaniesCompanyIdConnections<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.meta.companies>['connections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.meta.companies>['connections']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.meta.companies>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.meta.companies>['connections']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMetaCompaniesCompanyIdConnectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.meta.companies>['connections']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMetaCompaniesCompanyIdConnectionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostMetaCompaniesCompanyIdConnectionsMutationKey() {
  return ['meta', '/meta/companies/{companyId}/connections', 'POST'] as const
}

export function getPostMetaCompaniesCompanyIdConnectionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.meta.companies>['connections']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.meta.companies>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.meta.companies>['connections']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.meta.companies>['connections']['post']>[0]
      options?: Parameters<ReturnType<typeof client.meta.companies>['connections']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMetaCompaniesCompanyIdConnectionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.meta.companies(params).connections.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMetaCompaniesCompanyIdConnections<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.meta.companies>['connections']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.meta.companies>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.meta.companies>['connections']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.meta.companies>['connections']['post']>[0]
          options?: Parameters<ReturnType<typeof client.meta.companies>['connections']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMetaCompaniesCompanyIdConnectionsMutationOptions<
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

export function getPatchMetaCompaniesCompanyIdConnectionsConnectionIdMutationKey() {
  return ['meta', '/meta/companies/{companyId}/connections/{connectionId}', 'PATCH'] as const
}

export function getPatchMetaCompaniesCompanyIdConnectionsConnectionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.meta.companies>['connections']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.meta.companies>[0],
  params2: Parameters<ReturnType<typeof client.meta.companies>['connections']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.meta.companies>['connections']>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.meta.companies>['connections']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.meta.companies>['connections']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchMetaCompaniesCompanyIdConnectionsConnectionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.meta
        .companies(params)
        .connections(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchMetaCompaniesCompanyIdConnectionsConnectionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.meta.companies>['connections']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.meta.companies>[0],
  params2: Parameters<ReturnType<typeof client.meta.companies>['connections']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.meta.companies>['connections']>['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.meta.companies>['connections']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.meta.companies>['connections']>['patch']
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
  const mutationDefaults = getPatchMetaCompaniesCompanyIdConnectionsConnectionIdMutationOptions<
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

export function getPostMetaCompaniesCompanyIdSyncCommerceHistoricMutationKey() {
  return ['meta', '/meta/companies/{companyId}/sync/commerce/historic', 'POST'] as const
}

export function getPostMetaCompaniesCompanyIdSyncCommerceHistoricMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.meta.companies>['sync']['commerce']['historic']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.meta.companies>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.meta.companies>['sync']['commerce']['historic']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.meta.companies>['sync']['commerce']['historic']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.meta.companies>['sync']['commerce']['historic']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMetaCompaniesCompanyIdSyncCommerceHistoricMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.meta
        .companies(params)
        .sync.commerce.historic.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMetaCompaniesCompanyIdSyncCommerceHistoric<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.meta.companies>['sync']['commerce']['historic']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.meta.companies>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.meta.companies>['sync']['commerce']['historic']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.meta.companies>['sync']['commerce']['historic']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.meta.companies>['sync']['commerce']['historic']['post']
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
  const mutationDefaults = getPostMetaCompaniesCompanyIdSyncCommerceHistoricMutationOptions<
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

export function getMetaCompaniesCompanyIdSyncCommerceStatusQueryKey(
  params: Parameters<typeof client.meta.companies>[0],
) {
  return ['meta', '/meta/companies/{companyId}/sync/commerce/status', params] as const
}

export function getMetaCompaniesCompanyIdSyncCommerceStatusQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.meta.companies>['sync']['commerce']['status']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.meta.companies>['sync']['commerce']['status']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.meta.companies>[0],
  options?: Parameters<
    ReturnType<typeof client.meta.companies>['sync']['commerce']['status']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.meta.companies>['sync']['commerce']['status']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMetaCompaniesCompanyIdSyncCommerceStatusQueryKey>
  >({
    queryKey: getMetaCompaniesCompanyIdSyncCommerceStatusQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.meta
        .companies(params)
        .sync.commerce.status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useMetaCompaniesCompanyIdSyncCommerceStatus<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.meta.companies>['sync']['commerce']['status']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.meta.companies>['sync']['commerce']['status']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.meta.companies>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.meta.companies>['sync']['commerce']['status']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMetaCompaniesCompanyIdSyncCommerceStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.meta.companies>['sync']['commerce']['status']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getMetaCompaniesCompanyIdSyncCommerceStatusQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseMetaCompaniesCompanyIdSyncCommerceStatus<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.meta.companies>['sync']['commerce']['status']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.meta.companies>['sync']['commerce']['status']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.meta.companies>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.meta.companies>['sync']['commerce']['status']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMetaCompaniesCompanyIdSyncCommerceStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.meta.companies>['sync']['commerce']['status']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getMetaCompaniesCompanyIdSyncCommerceStatusQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchSyncCommerceConfigUiAccountsPlatformCommerceKeyMutationKey() {
  return ['sync', '/sync/commerce/config/ui/accounts/platform/{commerceKey}', 'PATCH'] as const
}

export function getPatchSyncCommerceConfigUiAccountsPlatformCommerceKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.sync.commerce.config.ui.accounts.platform>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sync.commerce.config.ui.accounts.platform>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.sync.commerce.config.ui.accounts.platform>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.sync.commerce.config.ui.accounts.platform>['patch']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.sync.commerce.config.ui.accounts.platform>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSyncCommerceConfigUiAccountsPlatformCommerceKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sync.commerce.config.ui.accounts
        .platform(params)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchSyncCommerceConfigUiAccountsPlatformCommerceKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.sync.commerce.config.ui.accounts.platform>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sync.commerce.config.ui.accounts.platform>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.sync.commerce.config.ui.accounts.platform>['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.sync.commerce.config.ui.accounts.platform>['patch']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.sync.commerce.config.ui.accounts.platform>['patch']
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
  const mutationDefaults = getPatchSyncCommerceConfigUiAccountsPlatformCommerceKeyMutationOptions<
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

export function getSyncCommerceConfigUiTextQueryKey() {
  return ['sync', '/sync/commerce/config/ui/text'] as const
}

export function getSyncCommerceConfigUiTextQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.sync.commerce.config.ui.text.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sync.commerce.config.ui.text.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.sync.commerce.config.ui.text.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.sync.commerce.config.ui.text.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSyncCommerceConfigUiTextQueryKey>
  >({
    queryKey: getSyncCommerceConfigUiTextQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sync.commerce.config.ui.text.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSyncCommerceConfigUiText<
  TData = Extract<
    Awaited<ReturnType<typeof client.sync.commerce.config.ui.text.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sync.commerce.config.ui.text.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sync.commerce.config.ui.text.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSyncCommerceConfigUiTextQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sync.commerce.config.ui.text.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSyncCommerceConfigUiTextQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSyncCommerceConfigUiText<
  TData = Extract<
    Awaited<ReturnType<typeof client.sync.commerce.config.ui.text.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sync.commerce.config.ui.text.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.sync.commerce.config.ui.text.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSyncCommerceConfigUiTextQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sync.commerce.config.ui.text.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSyncCommerceConfigUiTextQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPatchSyncCommerceConfigUiTextMutationKey() {
  return ['sync', '/sync/commerce/config/ui/text', 'PATCH'] as const
}

export function getPatchSyncCommerceConfigUiTextMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sync.commerce.config.ui.text.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.sync.commerce.config.ui.text.patch>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.sync.commerce.config.ui.text.patch>[0]
      options?: Parameters<typeof client.sync.commerce.config.ui.text.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSyncCommerceConfigUiTextMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sync.commerce.config.ui.text.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchSyncCommerceConfigUiText<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sync.commerce.config.ui.text.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.sync.commerce.config.ui.text.patch>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.sync.commerce.config.ui.text.patch>[0]
          options?: Parameters<typeof client.sync.commerce.config.ui.text.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchSyncCommerceConfigUiTextMutationOptions<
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
