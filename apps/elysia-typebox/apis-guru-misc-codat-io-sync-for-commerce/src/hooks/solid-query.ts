import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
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

export function createClientsClientIdConfigUiAccountsPlatformPlatformKey<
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
  params: () => Parameters<typeof client.clients>[0],
  params2: () => Parameters<
    ReturnType<typeof client.clients>['config']['ui']['accounts']['platform']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.clients>['config']['ui']['accounts']['platform']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getClientsClientIdConfigUiAccountsPlatformPlatformKeyQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPostCompaniesCompanyIdSyncCommerceLatest<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.companies>['sync']['commerce']['latest']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.companies>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCompaniesCompanyIdSyncCommerceLatestMutationOptions<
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

export function createConfigCompaniesCompanyIdSyncCommerce<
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
  params: () => Parameters<typeof client.config.companies>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.config.companies>['sync']['commerce']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getConfigCompaniesCompanyIdSyncCommerceQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.config.companies>['sync']['commerce']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getConfigCompaniesCompanyIdSyncCommerceQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPostConfigCompaniesCompanyIdSyncCommerce<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.config.companies>['sync']['commerce']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.config.companies>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostConfigCompaniesCompanyIdSyncCommerceMutationOptions<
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

export function createConfigIntegrations<
  TData = Extract<
    Awaited<ReturnType<typeof client.config.integrations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.config.integrations.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.config.integrations.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getConfigIntegrationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.config.integrations.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getConfigIntegrationsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createConfigIntegrationsPlatformKeyBranding<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.config.integrations>['branding']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.config.integrations>['branding']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.config.integrations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.config.integrations>['branding']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getConfigIntegrationsPlatformKeyBrandingQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.config.integrations>['branding']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getConfigIntegrationsPlatformKeyBrandingQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createConfigSyncCommerceCommerceKeyAccountingKeyStart<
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
  params: () => Parameters<typeof client.config.sync.commerce>[0],
  params2: () => Parameters<ReturnType<typeof client.config.sync.commerce>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.config.sync.commerce>>['start']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getConfigSyncCommerceCommerceKeyAccountingKeyStartQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.config.sync.commerce>>['start']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getConfigSyncCommerceCommerceKeyAccountingKeyStartQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createMetaCompanies<
  TData = Extract<Awaited<ReturnType<typeof client.meta.companies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.meta.companies.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.meta.companies.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getMetaCompaniesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.meta.companies.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getMetaCompaniesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostMetaCompaniesSync<
  TError = Exclude<Awaited<ReturnType<typeof client.meta.companies.sync.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostMetaCompaniesSyncMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createMetaCompaniesCompanyIdConnections<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.meta.companies>['connections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.meta.companies>['connections']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.meta.companies>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.meta.companies>['connections']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMetaCompaniesCompanyIdConnectionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.meta.companies>['connections']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMetaCompaniesCompanyIdConnectionsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostMetaCompaniesCompanyIdConnections<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.meta.companies>['connections']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.meta.companies>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostMetaCompaniesCompanyIdConnectionsMutationOptions<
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

export function createPatchMetaCompaniesCompanyIdConnectionsConnectionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.meta.companies>['connections']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.meta.companies>[0],
  params2: () => Parameters<ReturnType<typeof client.meta.companies>['connections']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.meta.companies>['connections']>['patch']
              >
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchMetaCompaniesCompanyIdConnectionsConnectionIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostMetaCompaniesCompanyIdSyncCommerceHistoric<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.meta.companies>['sync']['commerce']['historic']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.meta.companies>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostMetaCompaniesCompanyIdSyncCommerceHistoricMutationOptions<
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

export function createMetaCompaniesCompanyIdSyncCommerceStatus<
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
  params: () => Parameters<typeof client.meta.companies>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.meta.companies>['sync']['commerce']['status']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMetaCompaniesCompanyIdSyncCommerceStatusQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPatchSyncCommerceConfigUiAccountsPlatformCommerceKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.sync.commerce.config.ui.accounts.platform>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.sync.commerce.config.ui.accounts.platform>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.sync.commerce.config.ui.accounts.platform>['patch']
              >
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchSyncCommerceConfigUiAccountsPlatformCommerceKeyMutationOptions<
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

export function createSyncCommerceConfigUiText<
  TData = Extract<
    Awaited<ReturnType<typeof client.sync.commerce.config.ui.text.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.sync.commerce.config.ui.text.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.sync.commerce.config.ui.text.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSyncCommerceConfigUiTextQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sync.commerce.config.ui.text.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSyncCommerceConfigUiTextQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPatchSyncCommerceConfigUiText<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sync.commerce.config.ui.text.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchSyncCommerceConfigUiTextMutationOptions<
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
