import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getGetClientsClientIdConfigUiAccountsPlatformPlatformKeyKey(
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

export function useGetClientsClientIdConfigUiAccountsPlatformPlatformKey<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.clients>['config']['ui']['accounts']['platform']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetClientsClientIdConfigUiAccountsPlatformPlatformKeyKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .clients(params)
          .config.ui.accounts.platform(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetClientsClientIdConfigUiAccountsPlatformPlatformKey<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.clients>['config']['ui']['accounts']['platform']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetClientsClientIdConfigUiAccountsPlatformPlatformKeyKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .clients(params)
          .config.ui.accounts.platform(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCompaniesCompanyIdSyncCommerceLatestKey() {
  return ['companies', '/companies/{companyId}/sync/commerce/latest', 'POST'] as const
}

export function usePostCompaniesCompanyIdSyncCommerceLatest<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.companies>['sync']['commerce']['latest']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.companies>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.companies>['sync']['commerce']['latest']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.companies>['sync']['commerce']['latest']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.companies>['sync']['commerce']['latest']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCompaniesCompanyIdSyncCommerceLatestKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.companies>['sync']['commerce']['latest']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.companies>['sync']['commerce']['latest']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.companies>['sync']['commerce']['latest']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.companies>['sync']['commerce']['latest']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.companies>['sync']['commerce']['latest']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .companies(params)
          .sync.commerce.latest.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetConfigCompaniesCompanyIdSyncCommerceKey(
  params: Parameters<typeof client.config.companies>[0],
) {
  return ['config', '/config/companies/{companyId}/sync/commerce', params] as const
}

export function useGetConfigCompaniesCompanyIdSyncCommerce<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.config.companies>['sync']['commerce']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.config.companies>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.config.companies>['sync']['commerce']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.config.companies>['sync']['commerce']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConfigCompaniesCompanyIdSyncCommerceKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.config.companies>['sync']['commerce']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.config
          .companies(params)
          .sync.commerce.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConfigCompaniesCompanyIdSyncCommerce<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.config.companies>['sync']['commerce']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.config.companies>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.config.companies>['sync']['commerce']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.config.companies>['sync']['commerce']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConfigCompaniesCompanyIdSyncCommerceKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.config.companies>['sync']['commerce']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.config
          .companies(params)
          .sync.commerce.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostConfigCompaniesCompanyIdSyncCommerceKey() {
  return ['config', '/config/companies/{companyId}/sync/commerce', 'POST'] as const
}

export function usePostConfigCompaniesCompanyIdSyncCommerce<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.config.companies>['sync']['commerce']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.config.companies>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.config.companies>['sync']['commerce']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.config.companies>['sync']['commerce']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.config.companies>['sync']['commerce']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostConfigCompaniesCompanyIdSyncCommerceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.config.companies>['sync']['commerce']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.config.companies>['sync']['commerce']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.config.companies>['sync']['commerce']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<typeof client.config.companies>['sync']['commerce']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.config.companies>['sync']['commerce']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.config
          .companies(params)
          .sync.commerce.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetConfigIntegrationsKey() {
  return ['config', '/config/integrations'] as const
}

export function useGetConfigIntegrations<
  TError = Exclude<Awaited<ReturnType<typeof client.config.integrations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.config.integrations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.config.integrations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetConfigIntegrationsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.config.integrations.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.config.integrations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConfigIntegrations<
  TError = Exclude<Awaited<ReturnType<typeof client.config.integrations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.config.integrations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.config.integrations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetConfigIntegrationsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.config.integrations.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.config.integrations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetConfigIntegrationsPlatformKeyBrandingKey(
  params: Parameters<typeof client.config.integrations>[0],
) {
  return ['config', '/config/integrations/{platformKey}/branding', params] as const
}

export function useGetConfigIntegrationsPlatformKeyBranding<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.config.integrations>['branding']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.config.integrations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.config.integrations>['branding']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.config.integrations>['branding']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConfigIntegrationsPlatformKeyBrandingKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.config.integrations>['branding']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.config.integrations(params).branding.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConfigIntegrationsPlatformKeyBranding<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.config.integrations>['branding']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.config.integrations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.config.integrations>['branding']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.config.integrations>['branding']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConfigIntegrationsPlatformKeyBrandingKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.config.integrations>['branding']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.config.integrations(params).branding.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetConfigSyncCommerceCommerceKeyAccountingKeyStartKey(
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

export function useGetConfigSyncCommerceCommerceKeyAccountingKeyStart<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.config.sync.commerce>>['start']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.config.sync.commerce>>['start']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConfigSyncCommerceCommerceKeyAccountingKeyStartKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.config.sync.commerce>>['start']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.config.sync
          .commerce(params)(params2)
          .start.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConfigSyncCommerceCommerceKeyAccountingKeyStart<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.config.sync.commerce>>['start']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.config.sync.commerce>>['start']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConfigSyncCommerceCommerceKeyAccountingKeyStartKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.config.sync.commerce>>['start']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.config.sync
          .commerce(params)(params2)
          .start.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMetaCompaniesKey(options: Parameters<typeof client.meta.companies.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['meta', '/meta/companies', keyArgs] as const
}

export function useGetMetaCompanies<
  TError = Exclude<Awaited<ReturnType<typeof client.meta.companies.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.meta.companies.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.meta.companies.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMetaCompaniesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.meta.companies.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.meta.companies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMetaCompanies<
  TError = Exclude<Awaited<ReturnType<typeof client.meta.companies.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.meta.companies.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.meta.companies.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMetaCompaniesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.meta.companies.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.meta.companies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostMetaCompaniesSyncKey() {
  return ['meta', '/meta/companies/sync', 'POST'] as const
}

export function usePostMetaCompaniesSync<
  TError = Exclude<Awaited<ReturnType<typeof client.meta.companies.sync.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.meta.companies.sync.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.meta.companies.sync.post>[0]
      options?: Parameters<typeof client.meta.companies.sync.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMetaCompaniesSyncKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.meta.companies.sync.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.meta.companies.sync.post>[0]
        options?: Parameters<typeof client.meta.companies.sync.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.meta.companies.sync.post>[0]
            options?: Parameters<typeof client.meta.companies.sync.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.meta.companies.sync.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMetaCompaniesCompanyIdConnectionsKey(
  params: Parameters<typeof client.meta.companies>[0],
) {
  return ['meta', '/meta/companies/{companyId}/connections', params] as const
}

export function useGetMetaCompaniesCompanyIdConnections<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.meta.companies>['connections']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.meta.companies>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.meta.companies>['connections']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.meta.companies>['connections']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMetaCompaniesCompanyIdConnectionsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.meta.companies>['connections']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.meta.companies(params).connections.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMetaCompaniesCompanyIdConnections<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.meta.companies>['connections']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.meta.companies>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.meta.companies>['connections']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.meta.companies>['connections']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMetaCompaniesCompanyIdConnectionsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.meta.companies>['connections']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.meta.companies(params).connections.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostMetaCompaniesCompanyIdConnectionsKey() {
  return ['meta', '/meta/companies/{companyId}/connections', 'POST'] as const
}

export function usePostMetaCompaniesCompanyIdConnections<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.meta.companies>['connections']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.meta.companies>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.meta.companies>['connections']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.meta.companies>['connections']['post']>[0]
        options?: Parameters<ReturnType<typeof client.meta.companies>['connections']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMetaCompaniesCompanyIdConnectionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.meta.companies>['connections']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.meta.companies>['connections']['post']>[0]
        options?: Parameters<ReturnType<typeof client.meta.companies>['connections']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.meta.companies>['connections']['post']>[0]
            options?: Parameters<ReturnType<typeof client.meta.companies>['connections']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.meta
          .companies(params)
          .connections.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchMetaCompaniesCompanyIdConnectionsConnectionIdKey() {
  return ['meta', '/meta/companies/{companyId}/connections/{connectionId}', 'PATCH'] as const
}

export function usePatchMetaCompaniesCompanyIdConnectionsConnectionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.meta.companies>['connections']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.meta.companies>[0],
  params2: Parameters<ReturnType<typeof client.meta.companies>['connections']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.meta.companies>['connections']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.meta.companies>['connections']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.meta.companies>['connections']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchMetaCompaniesCompanyIdConnectionsConnectionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.meta.companies>['connections']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.meta.companies>['connections']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.meta.companies>['connections']>['patch']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<typeof client.meta.companies>['connections']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.meta.companies>['connections']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.meta
          .companies(params)
          .connections(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMetaCompaniesCompanyIdSyncCommerceHistoricKey() {
  return ['meta', '/meta/companies/{companyId}/sync/commerce/historic', 'POST'] as const
}

export function usePostMetaCompaniesCompanyIdSyncCommerceHistoric<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.meta.companies>['sync']['commerce']['historic']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.meta.companies>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.meta.companies>['sync']['commerce']['historic']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.meta.companies>['sync']['commerce']['historic']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.meta.companies>['sync']['commerce']['historic']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMetaCompaniesCompanyIdSyncCommerceHistoricKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.meta.companies>['sync']['commerce']['historic']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.meta.companies>['sync']['commerce']['historic']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.meta.companies>['sync']['commerce']['historic']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.meta.companies>['sync']['commerce']['historic']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.meta.companies>['sync']['commerce']['historic']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.meta
          .companies(params)
          .sync.commerce.historic.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMetaCompaniesCompanyIdSyncCommerceStatusKey(
  params: Parameters<typeof client.meta.companies>[0],
) {
  return ['meta', '/meta/companies/{companyId}/sync/commerce/status', params] as const
}

export function useGetMetaCompaniesCompanyIdSyncCommerceStatus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.meta.companies>['sync']['commerce']['status']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.meta.companies>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.meta.companies>['sync']['commerce']['status']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.meta.companies>['sync']['commerce']['status']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMetaCompaniesCompanyIdSyncCommerceStatusKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.meta.companies>['sync']['commerce']['status']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.meta
          .companies(params)
          .sync.commerce.status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMetaCompaniesCompanyIdSyncCommerceStatus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.meta.companies>['sync']['commerce']['status']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.meta.companies>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.meta.companies>['sync']['commerce']['status']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.meta.companies>['sync']['commerce']['status']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMetaCompaniesCompanyIdSyncCommerceStatusKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.meta.companies>['sync']['commerce']['status']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.meta
          .companies(params)
          .sync.commerce.status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchSyncCommerceConfigUiAccountsPlatformCommerceKeyKey() {
  return ['sync', '/sync/commerce/config/ui/accounts/platform/{commerceKey}', 'PATCH'] as const
}

export function usePatchSyncCommerceConfigUiAccountsPlatformCommerceKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.sync.commerce.config.ui.accounts.platform>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.sync.commerce.config.ui.accounts.platform>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.sync.commerce.config.ui.accounts.platform>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.sync.commerce.config.ui.accounts.platform>['patch']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.sync.commerce.config.ui.accounts.platform>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchSyncCommerceConfigUiAccountsPlatformCommerceKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.sync.commerce.config.ui.accounts.platform>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.sync.commerce.config.ui.accounts.platform>['patch']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.sync.commerce.config.ui.accounts.platform>['patch']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.sync.commerce.config.ui.accounts.platform>['patch']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.sync.commerce.config.ui.accounts.platform>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.sync.commerce.config.ui.accounts
          .platform(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSyncCommerceConfigUiTextKey() {
  return ['sync', '/sync/commerce/config/ui/text'] as const
}

export function useGetSyncCommerceConfigUiText<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sync.commerce.config.ui.text.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sync.commerce.config.ui.text.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.sync.commerce.config.ui.text.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSyncCommerceConfigUiTextKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.sync.commerce.config.ui.text.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sync.commerce.config.ui.text.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSyncCommerceConfigUiText<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sync.commerce.config.ui.text.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sync.commerce.config.ui.text.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.sync.commerce.config.ui.text.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSyncCommerceConfigUiTextKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.sync.commerce.config.ui.text.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sync.commerce.config.ui.text.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchSyncCommerceConfigUiTextKey() {
  return ['sync', '/sync/commerce/config/ui/text', 'PATCH'] as const
}

export function usePatchSyncCommerceConfigUiText<
  TError = Exclude<
    Awaited<ReturnType<typeof client.sync.commerce.config.ui.text.patch>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.sync.commerce.config.ui.text.patch>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.sync.commerce.config.ui.text.patch>[0]
      options?: Parameters<typeof client.sync.commerce.config.ui.text.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchSyncCommerceConfigUiTextKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.sync.commerce.config.ui.text.patch>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.sync.commerce.config.ui.text.patch>[0]
        options?: Parameters<typeof client.sync.commerce.config.ui.text.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.sync.commerce.config.ui.text.patch>[0]
            options?: Parameters<typeof client.sync.commerce.config.ui.text.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.sync.commerce.config.ui.text.patch(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
