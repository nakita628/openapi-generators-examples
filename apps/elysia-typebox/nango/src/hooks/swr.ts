import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getActionKey() {
  return ['action'] as const
}

export function getCatalogKey() {
  return ['catalog'] as const
}

export function getConnectKey() {
  return ['connect'] as const
}

export function getConnectionKey() {
  return ['connection'] as const
}

export function getConnectionsKey() {
  return ['connections'] as const
}

export function getEnvironmentKey() {
  return ['environment'] as const
}

export function getEnvironmentVariablesKey() {
  return ['environment-variables'] as const
}

export function getEnvironmentsKey() {
  return ['environments'] as const
}

export function getFunctionsKey() {
  return ['functions'] as const
}

export function getIntegrationsKey() {
  return ['integrations'] as const
}

export function getProvidersKey() {
  return ['providers'] as const
}

export function getProxyKey() {
  return ['proxy'] as const
}

export function getRecordsKey() {
  return ['records'] as const
}

export function getScriptsKey() {
  return ['scripts'] as const
}

export function getSyncKey() {
  return ['sync'] as const
}

export function getGetCatalogProvidersKey(
  options?: Parameters<typeof client.catalog.providers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['catalog', '/catalog/providers', keyArgs] as const
}

export function useGetCatalogProviders<
  TError = Exclude<Awaited<ReturnType<typeof client.catalog.providers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.catalog.providers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.catalog.providers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCatalogProvidersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.catalog.providers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.catalog.providers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCatalogProviders<
  TError = Exclude<Awaited<ReturnType<typeof client.catalog.providers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.catalog.providers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.catalog.providers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCatalogProvidersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.catalog.providers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.catalog.providers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCatalogProvidersProviderKey(
  params: Parameters<typeof client.catalog.providers>[0],
) {
  return ['catalog', '/catalog/providers/{provider}', params] as const
}

export function useGetCatalogProvidersProvider<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.catalog.providers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalog.providers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.catalog.providers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.catalog.providers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCatalogProvidersProviderKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.catalog.providers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.catalog.providers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCatalogProvidersProvider<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.catalog.providers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalog.providers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.catalog.providers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.catalog.providers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCatalogProvidersProviderKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.catalog.providers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.catalog.providers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCatalogProvidersProviderFunctionsKey(
  params: Parameters<typeof client.catalog.providers>[0],
  options?: Parameters<ReturnType<typeof client.catalog.providers>['functions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['catalog', '/catalog/providers/{provider}/functions', params, keyArgs] as const
}

export function useGetCatalogProvidersProviderFunctions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.catalog.providers>['functions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalog.providers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.catalog.providers>['functions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.catalog.providers>['functions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCatalogProvidersProviderFunctionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.catalog.providers>['functions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.catalog.providers(params).functions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCatalogProvidersProviderFunctions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.catalog.providers>['functions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalog.providers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.catalog.providers>['functions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.catalog.providers>['functions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCatalogProvidersProviderFunctionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.catalog.providers>['functions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.catalog.providers(params).functions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCatalogProvidersProviderFunctionsNameKey(
  params: Parameters<typeof client.catalog.providers>[0],
  params2: Parameters<ReturnType<typeof client.catalog.providers>['functions']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.catalog.providers>['functions']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'catalog',
    '/catalog/providers/{provider}/functions/{name}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetCatalogProvidersProviderFunctionsName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.catalog.providers>['functions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalog.providers>[0],
  params2: Parameters<ReturnType<typeof client.catalog.providers>['functions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.catalog.providers>['functions']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.catalog.providers>['functions']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCatalogProvidersProviderFunctionsNameKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.catalog.providers>['functions']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.catalog
          .providers(params)
          .functions(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCatalogProvidersProviderFunctionsName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.catalog.providers>['functions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.catalog.providers>[0],
  params2: Parameters<ReturnType<typeof client.catalog.providers>['functions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.catalog.providers>['functions']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.catalog.providers>['functions']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCatalogProvidersProviderFunctionsNameKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.catalog.providers>['functions']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.catalog
          .providers(params)
          .functions(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetProvidersKey() {
  return ['providers', '/providers'] as const
}

export function useGetProviders<
  TError = Exclude<Awaited<ReturnType<typeof client.providers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.providers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.providers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetProvidersKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.providers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.providers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProviders<
  TError = Exclude<Awaited<ReturnType<typeof client.providers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.providers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.providers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetProvidersKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.providers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.providers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetProvidersProviderKey(params: Parameters<typeof client.providers>[0]) {
  return ['providers', '/providers/{provider}', params] as const
}

export function useGetProvidersProvider<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.providers>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.providers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.providers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.providers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProvidersProviderKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.providers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.providers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProvidersProvider<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.providers>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.providers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.providers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.providers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProvidersProviderKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.providers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.providers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetProvidersProviderTemplatesKey(
  params: Parameters<typeof client.providers>[0],
) {
  return ['providers', '/providers/{provider}/templates', params] as const
}

export function useGetProvidersProviderTemplates<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.providers>['templates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.providers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.providers>['templates']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.providers>['templates']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProvidersProviderTemplatesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.providers>['templates']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.providers(params).templates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProvidersProviderTemplates<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.providers>['templates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.providers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.providers>['templates']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.providers>['templates']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProvidersProviderTemplatesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.providers>['templates']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.providers(params).templates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetIntegrationsKey() {
  return ['integrations', '/integrations'] as const
}

export function useGetIntegrations<
  TError = Exclude<Awaited<ReturnType<typeof client.integrations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.integrations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.integrations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetIntegrationsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.integrations.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.integrations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIntegrations<
  TError = Exclude<Awaited<ReturnType<typeof client.integrations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.integrations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.integrations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetIntegrationsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.integrations.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.integrations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostIntegrationsKey() {
  return ['integrations', '/integrations', 'POST'] as const
}

export function usePostIntegrations<
  TError = Exclude<Awaited<ReturnType<typeof client.integrations.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.integrations.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.integrations.post>[0]
      options?: Parameters<typeof client.integrations.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIntegrationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.integrations.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.integrations.post>[0]
        options?: Parameters<typeof client.integrations.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.integrations.post>[0]
            options?: Parameters<typeof client.integrations.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.integrations.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostIntegrationsQuickstartKey() {
  return ['integrations', '/integrations/quickstart', 'POST'] as const
}

export function usePostIntegrationsQuickstart<
  TError = Exclude<Awaited<ReturnType<typeof client.integrations.quickstart.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.integrations.quickstart.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.integrations.quickstart.post>[0]
      options?: Parameters<typeof client.integrations.quickstart.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIntegrationsQuickstartKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.integrations.quickstart.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.integrations.quickstart.post>[0]
        options?: Parameters<typeof client.integrations.quickstart.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.integrations.quickstart.post>[0]
            options?: Parameters<typeof client.integrations.quickstart.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.integrations.quickstart.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetIntegrationsUniqueKeyKey(
  params: Parameters<typeof client.integrations>[0],
  options?: Parameters<ReturnType<typeof client.integrations>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['integrations', '/integrations/{uniqueKey}', params, keyArgs] as const
}

export function useGetIntegrationsUniqueKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.integrations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.integrations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.integrations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.integrations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIntegrationsUniqueKeyKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.integrations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.integrations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIntegrationsUniqueKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.integrations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.integrations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.integrations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.integrations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIntegrationsUniqueKeyKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.integrations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.integrations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteIntegrationsUniqueKeyKey() {
  return ['integrations', '/integrations/{uniqueKey}', 'DELETE'] as const
}

export function useDeleteIntegrationsUniqueKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.integrations>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.integrations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.integrations>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.integrations>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.integrations>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteIntegrationsUniqueKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.integrations>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.integrations>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.integrations>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.integrations>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.integrations>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.integrations(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchIntegrationsUniqueKeyKey() {
  return ['integrations', '/integrations/{uniqueKey}', 'PATCH'] as const
}

export function usePatchIntegrationsUniqueKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.integrations>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.integrations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.integrations>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.integrations>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.integrations>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchIntegrationsUniqueKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.integrations>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.integrations>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.integrations>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.integrations>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.integrations>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.integrations(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetIntegrationsUniqueKeyFunctionsKey(
  params: Parameters<typeof client.integrations>[0],
  options?: Parameters<ReturnType<typeof client.integrations>['functions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['integrations', '/integrations/{uniqueKey}/functions', params, keyArgs] as const
}

export function useGetIntegrationsUniqueKeyFunctions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.integrations>['functions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.integrations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.integrations>['functions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.integrations>['functions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIntegrationsUniqueKeyFunctionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.integrations>['functions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.integrations(params).functions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIntegrationsUniqueKeyFunctions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.integrations>['functions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.integrations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.integrations>['functions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.integrations>['functions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIntegrationsUniqueKeyFunctionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.integrations>['functions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.integrations(params).functions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetIntegrationsUniqueKeyFunctionsNameKey(
  params: Parameters<typeof client.integrations>[0],
  params2: Parameters<ReturnType<typeof client.integrations>['functions']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.integrations>['functions']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'integrations',
    '/integrations/{uniqueKey}/functions/{name}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetIntegrationsUniqueKeyFunctionsName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.integrations>['functions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.integrations>[0],
  params2: Parameters<ReturnType<typeof client.integrations>['functions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.integrations>['functions']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.integrations>['functions']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIntegrationsUniqueKeyFunctionsNameKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.integrations>['functions']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .integrations(params)
          .functions(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIntegrationsUniqueKeyFunctionsName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.integrations>['functions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.integrations>[0],
  params2: Parameters<ReturnType<typeof client.integrations>['functions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.integrations>['functions']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.integrations>['functions']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIntegrationsUniqueKeyFunctionsNameKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.integrations>['functions']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .integrations(params)
          .functions(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteIntegrationsUniqueKeyFunctionsNameKey() {
  return ['integrations', '/integrations/{uniqueKey}/functions/{name}', 'DELETE'] as const
}

export function useDeleteIntegrationsUniqueKeyFunctionsName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.integrations>['functions']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.integrations>[0],
  params2: Parameters<ReturnType<typeof client.integrations>['functions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.integrations>['functions']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.integrations>['functions']>['delete']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.integrations>['functions']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteIntegrationsUniqueKeyFunctionsNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.integrations>['functions']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.integrations>['functions']>['delete']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.integrations>['functions']>['delete']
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
              ReturnType<ReturnType<typeof client.integrations>['functions']>['delete']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.integrations>['functions']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .integrations(params)
          .functions(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetIntegrationsUniqueKeyFunctionsNameCodeKey(
  params: Parameters<typeof client.integrations>[0],
  params2: Parameters<ReturnType<typeof client.integrations>['functions']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.integrations>['functions']>['code']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'integrations',
    '/integrations/{uniqueKey}/functions/{name}/code',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetIntegrationsUniqueKeyFunctionsNameCode<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.integrations>['functions']>['code']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.integrations>[0],
  params2: Parameters<ReturnType<typeof client.integrations>['functions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.integrations>['functions']>['code']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.integrations>['functions']>['code']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIntegrationsUniqueKeyFunctionsNameCodeKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.integrations>['functions']>['code']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .integrations(params)
          .functions(params2)
          .code.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIntegrationsUniqueKeyFunctionsNameCode<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.integrations>['functions']>['code']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.integrations>[0],
  params2: Parameters<ReturnType<typeof client.integrations>['functions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.integrations>['functions']>['code']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.integrations>['functions']>['code']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIntegrationsUniqueKeyFunctionsNameCodeKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.integrations>['functions']>['code']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .integrations(params)
          .functions(params2)
          .code.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetConnectionKey(options?: Parameters<typeof client.connection.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['connection', '/connection', keyArgs] as const
}

export function useGetConnection<
  TError = Exclude<Awaited<ReturnType<typeof client.connection.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.connection.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.connection.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConnectionKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.connection.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.connection.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConnection<
  TError = Exclude<Awaited<ReturnType<typeof client.connection.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.connection.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.connection.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConnectionKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.connection.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.connection.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostConnectionKey() {
  return ['connection', '/connection', 'POST'] as const
}

export function usePostConnection<
  TError = Exclude<Awaited<ReturnType<typeof client.connection.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.connection.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.connection.post>[0]
      options?: Parameters<typeof client.connection.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostConnectionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.connection.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.connection.post>[0]
        options?: Parameters<typeof client.connection.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.connection.post>[0]
            options?: Parameters<typeof client.connection.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.connection.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetConnectionConnectionIdKey(
  params: Parameters<typeof client.connection>[0],
  options: Parameters<ReturnType<typeof client.connection>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['connection', '/connection/{connectionId}', params, keyArgs] as const
}

export function useGetConnectionConnectionId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.connection>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.connection>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.connection>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.connection>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConnectionConnectionIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.connection>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.connection(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConnectionConnectionId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.connection>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.connection>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.connection>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.connection>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConnectionConnectionIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.connection>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.connection(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteConnectionConnectionIdKey() {
  return ['connection', '/connection/{connectionId}', 'DELETE'] as const
}

export function useDeleteConnectionConnectionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connection>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.connection>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.connection>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.connection>['delete']>[0]
        options: Parameters<ReturnType<typeof client.connection>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteConnectionConnectionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.connection>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.connection>['delete']>[0]
        options: Parameters<ReturnType<typeof client.connection>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.connection>['delete']>[0]
            options: Parameters<ReturnType<typeof client.connection>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.connection(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostConnectionMetadataKey() {
  return ['connection', '/connection/metadata', 'POST'] as const
}

export function usePostConnectionMetadata<
  TError = Exclude<Awaited<ReturnType<typeof client.connection.metadata.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.connection.metadata.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.connection.metadata.post>[0]
      options?: Parameters<typeof client.connection.metadata.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostConnectionMetadataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.connection.metadata.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.connection.metadata.post>[0]
        options?: Parameters<typeof client.connection.metadata.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.connection.metadata.post>[0]
            options?: Parameters<typeof client.connection.metadata.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.connection.metadata.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchConnectionMetadataKey() {
  return ['connection', '/connection/metadata', 'PATCH'] as const
}

export function usePatchConnectionMetadata<
  TError = Exclude<Awaited<ReturnType<typeof client.connection.metadata.patch>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.connection.metadata.patch>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.connection.metadata.patch>[0]
      options?: Parameters<typeof client.connection.metadata.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchConnectionMetadataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.connection.metadata.patch>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.connection.metadata.patch>[0]
        options?: Parameters<typeof client.connection.metadata.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.connection.metadata.patch>[0]
            options?: Parameters<typeof client.connection.metadata.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.connection.metadata.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostConnectionConnectionIdMetadataKey() {
  return ['connection', '/connection/{connectionId}/metadata', 'POST'] as const
}

export function usePostConnectionConnectionIdMetadata<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connection>['metadata']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.connection>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.connection>['metadata']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.connection>['metadata']['post']>[0]
        options: Parameters<ReturnType<typeof client.connection>['metadata']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostConnectionConnectionIdMetadataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.connection>['metadata']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.connection>['metadata']['post']>[0]
        options: Parameters<ReturnType<typeof client.connection>['metadata']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.connection>['metadata']['post']>[0]
            options: Parameters<ReturnType<typeof client.connection>['metadata']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.connection(params).metadata.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchConnectionConnectionIdMetadataKey() {
  return ['connection', '/connection/{connectionId}/metadata', 'PATCH'] as const
}

export function usePatchConnectionConnectionIdMetadata<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connection>['metadata']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.connection>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.connection>['metadata']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.connection>['metadata']['patch']>[0]
        options: Parameters<ReturnType<typeof client.connection>['metadata']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchConnectionConnectionIdMetadataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.connection>['metadata']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.connection>['metadata']['patch']>[0]
        options: Parameters<ReturnType<typeof client.connection>['metadata']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.connection>['metadata']['patch']>[0]
            options: Parameters<ReturnType<typeof client.connection>['metadata']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .connection(params)
          .metadata.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetConnectionsKey(options?: Parameters<typeof client.connections.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['connections', '/connections', keyArgs] as const
}

export function useGetConnections<
  TError = Exclude<Awaited<ReturnType<typeof client.connections.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.connections.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.connections.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConnectionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.connections.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.connections.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConnections<
  TError = Exclude<Awaited<ReturnType<typeof client.connections.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.connections.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.connections.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConnectionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.connections.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.connections.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostConnectionsKey() {
  return ['connections', '/connections', 'POST'] as const
}

export function usePostConnections<
  TError = Exclude<Awaited<ReturnType<typeof client.connections.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.connections.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.connections.post>[0]
      options?: Parameters<typeof client.connections.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostConnectionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.connections.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.connections.post>[0]
        options?: Parameters<typeof client.connections.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.connections.post>[0]
            options?: Parameters<typeof client.connections.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.connections.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetConnectionsConnectionIdKey(
  params: Parameters<typeof client.connections>[0],
  options: Parameters<ReturnType<typeof client.connections>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['connections', '/connections/{connectionId}', params, keyArgs] as const
}

export function useGetConnectionsConnectionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.connections>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.connections>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.connections>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConnectionsConnectionIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.connections>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.connections(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConnectionsConnectionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.connections>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.connections>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.connections>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConnectionsConnectionIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.connections>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.connections(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteConnectionsConnectionIdKey() {
  return ['connections', '/connections/{connectionId}', 'DELETE'] as const
}

export function useDeleteConnectionsConnectionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connections>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.connections>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.connections>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.connections>['delete']>[0]
        options: Parameters<ReturnType<typeof client.connections>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteConnectionsConnectionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.connections>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.connections>['delete']>[0]
        options: Parameters<ReturnType<typeof client.connections>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.connections>['delete']>[0]
            options: Parameters<ReturnType<typeof client.connections>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.connections(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchConnectionsConnectionIdKey() {
  return ['connections', '/connections/{connectionId}', 'PATCH'] as const
}

export function usePatchConnectionsConnectionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.connections>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.connections>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.connections>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.connections>['patch']>[0]
        options: Parameters<ReturnType<typeof client.connections>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchConnectionsConnectionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.connections>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.connections>['patch']>[0]
        options: Parameters<ReturnType<typeof client.connections>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.connections>['patch']>[0]
            options: Parameters<ReturnType<typeof client.connections>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.connections(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostConnectionsMetadataKey() {
  return ['connections', '/connections/metadata', 'POST'] as const
}

export function usePostConnectionsMetadata<
  TError = Exclude<Awaited<ReturnType<typeof client.connections.metadata.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.connections.metadata.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.connections.metadata.post>[0]
      options?: Parameters<typeof client.connections.metadata.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostConnectionsMetadataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.connections.metadata.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.connections.metadata.post>[0]
        options?: Parameters<typeof client.connections.metadata.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.connections.metadata.post>[0]
            options?: Parameters<typeof client.connections.metadata.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.connections.metadata.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchConnectionsMetadataKey() {
  return ['connections', '/connections/metadata', 'PATCH'] as const
}

export function usePatchConnectionsMetadata<
  TError = Exclude<Awaited<ReturnType<typeof client.connections.metadata.patch>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.connections.metadata.patch>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.connections.metadata.patch>[0]
      options?: Parameters<typeof client.connections.metadata.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchConnectionsMetadataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.connections.metadata.patch>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.connections.metadata.patch>[0]
        options?: Parameters<typeof client.connections.metadata.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.connections.metadata.patch>[0]
            options?: Parameters<typeof client.connections.metadata.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.connections.metadata.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetScriptsConfigKey(options?: Parameters<typeof client.scripts.config.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['scripts', '/scripts/config', keyArgs] as const
}

export function useGetScriptsConfig<
  TError = Exclude<Awaited<ReturnType<typeof client.scripts.config.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.scripts.config.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.scripts.config.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetScriptsConfigKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.scripts.config.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.scripts.config.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetScriptsConfig<
  TError = Exclude<Awaited<ReturnType<typeof client.scripts.config.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.scripts.config.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.scripts.config.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetScriptsConfigKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.scripts.config.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.scripts.config.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostFunctionsCompileKey() {
  return ['functions', '/functions/compile', 'POST'] as const
}

export function usePostFunctionsCompile<
  TError = Exclude<Awaited<ReturnType<typeof client.functions.compile.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.functions.compile.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.functions.compile.post>[0]
      options?: Parameters<typeof client.functions.compile.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostFunctionsCompileKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.functions.compile.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.functions.compile.post>[0]
        options?: Parameters<typeof client.functions.compile.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.functions.compile.post>[0]
            options?: Parameters<typeof client.functions.compile.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.functions.compile.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostFunctionsDryrunsKey() {
  return ['functions', '/functions/dryruns', 'POST'] as const
}

export function usePostFunctionsDryruns<
  TError = Exclude<Awaited<ReturnType<typeof client.functions.dryruns.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.functions.dryruns.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.functions.dryruns.post>[0]
      options?: Parameters<typeof client.functions.dryruns.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostFunctionsDryrunsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.functions.dryruns.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.functions.dryruns.post>[0]
        options?: Parameters<typeof client.functions.dryruns.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.functions.dryruns.post>[0]
            options?: Parameters<typeof client.functions.dryruns.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.functions.dryruns.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetFunctionsDryrunsIdKey(
  params: Parameters<typeof client.functions.dryruns>[0],
) {
  return ['functions', '/functions/dryruns/{id}', params] as const
}

export function useGetFunctionsDryrunsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.functions.dryruns>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.functions.dryruns>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.functions.dryruns>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.functions.dryruns>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFunctionsDryrunsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.functions.dryruns>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.functions.dryruns(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFunctionsDryrunsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.functions.dryruns>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.functions.dryruns>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.functions.dryruns>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.functions.dryruns>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFunctionsDryrunsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.functions.dryruns>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.functions.dryruns(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostFunctionsDeploymentsKey() {
  return ['functions', '/functions/deployments', 'POST'] as const
}

export function usePostFunctionsDeployments<
  TError = Exclude<Awaited<ReturnType<typeof client.functions.deployments.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.functions.deployments.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.functions.deployments.post>[0]
      options?: Parameters<typeof client.functions.deployments.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostFunctionsDeploymentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.functions.deployments.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.functions.deployments.post>[0]
        options?: Parameters<typeof client.functions.deployments.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.functions.deployments.post>[0]
            options?: Parameters<typeof client.functions.deployments.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.functions.deployments.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetFunctionsDeploymentsIdKey(
  params: Parameters<typeof client.functions.deployments>[0],
) {
  return ['functions', '/functions/deployments/{id}', params] as const
}

export function useGetFunctionsDeploymentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.functions.deployments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.functions.deployments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.functions.deployments>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.functions.deployments>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFunctionsDeploymentsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.functions.deployments>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.functions.deployments(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFunctionsDeploymentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.functions.deployments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.functions.deployments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.functions.deployments>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.functions.deployments>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFunctionsDeploymentsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.functions.deployments>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.functions.deployments(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRecordsKey(options: Parameters<typeof client.records.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['records', '/records', keyArgs] as const
}

export function useGetRecords<
  TError = Exclude<Awaited<ReturnType<typeof client.records.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.records.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.records.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRecordsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.records.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.records.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRecords<
  TError = Exclude<Awaited<ReturnType<typeof client.records.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.records.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.records.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRecordsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.records.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.records.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchRecordsPruneKey() {
  return ['records', '/records/prune', 'PATCH'] as const
}

export function usePatchRecordsPrune<
  TError = Exclude<Awaited<ReturnType<typeof client.records.prune.patch>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.records.prune.patch>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.records.prune.patch>[0]
      options: Parameters<typeof client.records.prune.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchRecordsPruneKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.records.prune.patch>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.records.prune.patch>[0]
        options: Parameters<typeof client.records.prune.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.records.prune.patch>[0]
            options: Parameters<typeof client.records.prune.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.records.prune.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSyncTriggerKey() {
  return ['sync', '/sync/trigger', 'POST'] as const
}

export function usePostSyncTrigger<
  TError = Exclude<Awaited<ReturnType<typeof client.sync.trigger.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.sync.trigger.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.sync.trigger.post>[0]
      options?: Parameters<typeof client.sync.trigger.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSyncTriggerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.sync.trigger.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.sync.trigger.post>[0]
        options?: Parameters<typeof client.sync.trigger.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.sync.trigger.post>[0]
            options?: Parameters<typeof client.sync.trigger.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sync.trigger.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSyncStartKey() {
  return ['sync', '/sync/start', 'POST'] as const
}

export function usePostSyncStart<
  TError = Exclude<Awaited<ReturnType<typeof client.sync.start.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.sync.start.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.sync.start.post>[0]
      options?: Parameters<typeof client.sync.start.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSyncStartKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.sync.start.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.sync.start.post>[0]
        options?: Parameters<typeof client.sync.start.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.sync.start.post>[0]
            options?: Parameters<typeof client.sync.start.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sync.start.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSyncPauseKey() {
  return ['sync', '/sync/pause', 'POST'] as const
}

export function usePostSyncPause<
  TError = Exclude<Awaited<ReturnType<typeof client.sync.pause.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.sync.pause.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.sync.pause.post>[0]
      options?: Parameters<typeof client.sync.pause.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSyncPauseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.sync.pause.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.sync.pause.post>[0]
        options?: Parameters<typeof client.sync.pause.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.sync.pause.post>[0]
            options?: Parameters<typeof client.sync.pause.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sync.pause.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSyncStatusKey(options: Parameters<typeof client.sync.status.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sync', '/sync/status', keyArgs] as const
}

export function useGetSyncStatus<
  TError = Exclude<Awaited<ReturnType<typeof client.sync.status.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.sync.status.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sync.status.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSyncStatusKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.sync.status.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sync.status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSyncStatus<
  TError = Exclude<Awaited<ReturnType<typeof client.sync.status.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.sync.status.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.sync.status.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSyncStatusKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.sync.status.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sync.status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSyncNameVariantVariantKey() {
  return ['sync', '/sync/{name}/variant/{variant}', 'POST'] as const
}

export function usePostSyncNameVariantVariant<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sync>['variant']>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sync>[0],
  params2: Parameters<ReturnType<typeof client.sync>['variant']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.sync>['variant']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.sync>['variant']>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.sync>['variant']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSyncNameVariantVariantKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.sync>['variant']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.sync>['variant']>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.sync>['variant']>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.sync>['variant']>['post']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.sync>['variant']>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .sync(params)
          .variant(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSyncNameVariantVariantKey() {
  return ['sync', '/sync/{name}/variant/{variant}', 'DELETE'] as const
}

export function useDeleteSyncNameVariantVariant<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.sync>['variant']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sync>[0],
  params2: Parameters<ReturnType<typeof client.sync>['variant']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.sync>['variant']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.sync>['variant']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.sync>['variant']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSyncNameVariantVariantKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.sync>['variant']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.sync>['variant']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.sync>['variant']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.sync>['variant']>['delete']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.sync>['variant']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .sync(params)
          .variant(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetActionActionIdKey(params: Parameters<typeof client.action>[0]) {
  return ['action', '/action/{actionId}', params] as const
}

export function useGetActionActionId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.action>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.action>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.action>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.action>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionActionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.action>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.action(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetActionActionId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.action>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.action>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.action>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.action>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetActionActionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.action>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.action(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutSyncUpdateConnectionFrequencyKey() {
  return ['sync', '/sync/update-connection-frequency', 'PUT'] as const
}

export function usePutSyncUpdateConnectionFrequency<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.sync)['update-connection-frequency']['put']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.sync)['update-connection-frequency']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.sync)['update-connection-frequency']['put']>[0]
      options?: Parameters<(typeof client.sync)['update-connection-frequency']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSyncUpdateConnectionFrequencyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.sync)['update-connection-frequency']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.sync)['update-connection-frequency']['put']>[0]
        options?: Parameters<(typeof client.sync)['update-connection-frequency']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.sync)['update-connection-frequency']['put']>[0]
            options?: Parameters<(typeof client.sync)['update-connection-frequency']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.sync['update-connection-frequency'].put(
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

export function getPostConnectionsConnectionIdToolsNameCallsKey() {
  return ['connections', '/connections/{connectionId}/tools/{name}/calls', 'POST'] as const
}

export function usePostConnectionsConnectionIdToolsNameCalls<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.connections>['tools']>['calls']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.connections>[0],
  params2: Parameters<ReturnType<typeof client.connections>['tools']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.connections>['tools']>['calls']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.connections>['tools']>['calls']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.connections>['tools']>['calls']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostConnectionsConnectionIdToolsNameCallsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.connections>['tools']>['calls']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.connections>['tools']>['calls']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.connections>['tools']>['calls']['post']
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
              ReturnType<ReturnType<typeof client.connections>['tools']>['calls']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.connections>['tools']>['calls']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .connections(params)
          .tools(params2)
          .calls.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostActionTriggerKey() {
  return ['action', '/action/trigger', 'POST'] as const
}

export function usePostActionTrigger<
  TError = Exclude<Awaited<ReturnType<typeof client.action.trigger.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.action.trigger.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.action.trigger.post>[0]
      options: Parameters<typeof client.action.trigger.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostActionTriggerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.action.trigger.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.action.trigger.post>[0]
        options: Parameters<typeof client.action.trigger.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.action.trigger.post>[0]
            options: Parameters<typeof client.action.trigger.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.action.trigger.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetEnvironmentsKey(options?: Parameters<typeof client.environments.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['environments', '/environments', keyArgs] as const
}

export function useGetEnvironments<
  TError = Exclude<Awaited<ReturnType<typeof client.environments.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.environments.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.environments.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEnvironmentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.environments.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.environments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEnvironments<
  TError = Exclude<Awaited<ReturnType<typeof client.environments.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.environments.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.environments.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEnvironmentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.environments.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.environments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostEnvironmentsKey() {
  return ['environments', '/environments', 'POST'] as const
}

export function usePostEnvironments<
  TError = Exclude<Awaited<ReturnType<typeof client.environments.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.environments.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.environments.post>[0]
      options?: Parameters<typeof client.environments.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEnvironmentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.environments.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.environments.post>[0]
        options?: Parameters<typeof client.environments.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.environments.post>[0]
            options?: Parameters<typeof client.environments.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.environments.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetEnvironmentsEnvironmentUuidKey(
  params: Parameters<typeof client.environments>[0],
  options?: Parameters<ReturnType<typeof client.environments>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['environments', '/environments/{environmentUuid}', params, keyArgs] as const
}

export function useGetEnvironmentsEnvironmentUuid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.environments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.environments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.environments>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.environments>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEnvironmentsEnvironmentUuidKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.environments>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.environments(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEnvironmentsEnvironmentUuid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.environments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.environments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.environments>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.environments>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEnvironmentsEnvironmentUuidKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.environments>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.environments(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteEnvironmentsEnvironmentUuidKey() {
  return ['environments', '/environments/{environmentUuid}', 'DELETE'] as const
}

export function useDeleteEnvironmentsEnvironmentUuid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.environments>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.environments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.environments>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.environments>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.environments>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteEnvironmentsEnvironmentUuidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.environments>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.environments>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.environments>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.environments>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.environments>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.environments(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchEnvironmentsEnvironmentUuidKey() {
  return ['environments', '/environments/{environmentUuid}', 'PATCH'] as const
}

export function usePatchEnvironmentsEnvironmentUuid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.environments>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.environments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.environments>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.environments>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.environments>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchEnvironmentsEnvironmentUuidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.environments>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.environments>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.environments>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.environments>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.environments>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.environments(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetEnvironmentsEnvironmentUuidApiKeysKey(
  params: Parameters<typeof client.environments>[0],
  options?: Parameters<ReturnType<typeof client.environments>['api-keys']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['environments', '/environments/{environmentUuid}/api-keys', params, keyArgs] as const
}

export function useGetEnvironmentsEnvironmentUuidApiKeys<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.environments>['api-keys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.environments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.environments>['api-keys']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.environments>['api-keys']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEnvironmentsEnvironmentUuidApiKeysKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.environments>['api-keys']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.environments(params)['api-keys'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEnvironmentsEnvironmentUuidApiKeys<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.environments>['api-keys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.environments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.environments>['api-keys']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.environments>['api-keys']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEnvironmentsEnvironmentUuidApiKeysKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.environments>['api-keys']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.environments(params)['api-keys'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostEnvironmentsEnvironmentUuidApiKeysKey() {
  return ['environments', '/environments/{environmentUuid}/api-keys', 'POST'] as const
}

export function usePostEnvironmentsEnvironmentUuidApiKeys<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.environments>['api-keys']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.environments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.environments>['api-keys']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.environments>['api-keys']['post']>[0]
        options?: Parameters<ReturnType<typeof client.environments>['api-keys']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEnvironmentsEnvironmentUuidApiKeysKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.environments>['api-keys']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.environments>['api-keys']['post']>[0]
        options?: Parameters<ReturnType<typeof client.environments>['api-keys']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.environments>['api-keys']['post']>[0]
            options?: Parameters<ReturnType<typeof client.environments>['api-keys']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .environments(params)
          ['api-keys'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetEnvironmentsEnvironmentUuidApiKeysKeyUuidKey(
  params: Parameters<typeof client.environments>[0],
  params2: Parameters<ReturnType<typeof client.environments>['api-keys']>[0],
) {
  return [
    'environments',
    '/environments/{environmentUuid}/api-keys/{keyUuid}',
    params,
    params2,
  ] as const
}

export function useGetEnvironmentsEnvironmentUuidApiKeysKeyUuid<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.environments>['api-keys']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.environments>[0],
  params2: Parameters<ReturnType<typeof client.environments>['api-keys']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.environments>['api-keys']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.environments>['api-keys']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEnvironmentsEnvironmentUuidApiKeysKeyUuidKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.environments>['api-keys']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .environments(params)
          ['api-keys'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEnvironmentsEnvironmentUuidApiKeysKeyUuid<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.environments>['api-keys']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.environments>[0],
  params2: Parameters<ReturnType<typeof client.environments>['api-keys']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.environments>['api-keys']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.environments>['api-keys']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEnvironmentsEnvironmentUuidApiKeysKeyUuidKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.environments>['api-keys']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .environments(params)
          ['api-keys'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteEnvironmentsEnvironmentUuidApiKeysKeyUuidKey() {
  return ['environments', '/environments/{environmentUuid}/api-keys/{keyUuid}', 'DELETE'] as const
}

export function useDeleteEnvironmentsEnvironmentUuidApiKeysKeyUuid<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.environments>['api-keys']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.environments>[0],
  params2: Parameters<ReturnType<typeof client.environments>['api-keys']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.environments>['api-keys']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.environments>['api-keys']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.environments>['api-keys']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteEnvironmentsEnvironmentUuidApiKeysKeyUuidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.environments>['api-keys']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.environments>['api-keys']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.environments>['api-keys']>['delete']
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
              ReturnType<ReturnType<typeof client.environments>['api-keys']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.environments>['api-keys']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .environments(params)
          ['api-keys'](params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchEnvironmentsEnvironmentUuidApiKeysKeyUuidKey() {
  return ['environments', '/environments/{environmentUuid}/api-keys/{keyUuid}', 'PATCH'] as const
}

export function usePatchEnvironmentsEnvironmentUuidApiKeysKeyUuid<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.environments>['api-keys']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.environments>[0],
  params2: Parameters<ReturnType<typeof client.environments>['api-keys']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.environments>['api-keys']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.environments>['api-keys']>['patch']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.environments>['api-keys']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchEnvironmentsEnvironmentUuidApiKeysKeyUuidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.environments>['api-keys']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.environments>['api-keys']>['patch']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.environments>['api-keys']>['patch']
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
              ReturnType<ReturnType<typeof client.environments>['api-keys']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.environments>['api-keys']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .environments(params)
          ['api-keys'](params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetEnvironmentVariablesKey() {
  return ['environment-variables', '/environment-variables'] as const
}

export function useGetEnvironmentVariables<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['environment-variables']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['environment-variables']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['environment-variables']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEnvironmentVariablesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['environment-variables']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['environment-variables'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEnvironmentVariables<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['environment-variables']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['environment-variables']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['environment-variables']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEnvironmentVariablesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['environment-variables']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['environment-variables'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostEnvironmentWebhookSigningKeyRotateKey() {
  return ['environment', '/environment/webhook-signing-key/rotate', 'POST'] as const
}

export function usePostEnvironmentWebhookSigningKeyRotate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.environment)['webhook-signing-key']['rotate']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.environment)['webhook-signing-key']['rotate']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.environment)['webhook-signing-key']['rotate']['post']>[0]
      options?: Parameters<(typeof client.environment)['webhook-signing-key']['rotate']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEnvironmentWebhookSigningKeyRotateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.environment)['webhook-signing-key']['rotate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.environment)['webhook-signing-key']['rotate']['post']>[0]
        options?: Parameters<
          (typeof client.environment)['webhook-signing-key']['rotate']['post']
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
              (typeof client.environment)['webhook-signing-key']['rotate']['post']
            >[0]
            options?: Parameters<
              (typeof client.environment)['webhook-signing-key']['rotate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.environment['webhook-signing-key'].rotate.post(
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

export function getGetProxyAnyPathKey(
  params: Parameters<typeof client.proxy>[0],
  options: Parameters<ReturnType<typeof client.proxy>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['proxy', '/proxy/{anyPath}', params, keyArgs] as const
}

export function useGetProxyAnyPath<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.proxy>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.proxy>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.proxy>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.proxy>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProxyAnyPathKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.proxy>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.proxy(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProxyAnyPath<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.proxy>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.proxy>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.proxy>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.proxy>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProxyAnyPathKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.proxy>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.proxy(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutProxyAnyPathKey() {
  return ['proxy', '/proxy/{anyPath}', 'PUT'] as const
}

export function usePutProxyAnyPath<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.proxy>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.proxy>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.proxy>['put']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.proxy>['put']>[0]
        options: Parameters<ReturnType<typeof client.proxy>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutProxyAnyPathKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<ReturnType<typeof client.proxy>['put']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.proxy>['put']>[0]
        options: Parameters<ReturnType<typeof client.proxy>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.proxy>['put']>[0]
            options: Parameters<ReturnType<typeof client.proxy>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.proxy(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostProxyAnyPathKey() {
  return ['proxy', '/proxy/{anyPath}', 'POST'] as const
}

export function usePostProxyAnyPath<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.proxy>['post']>>['error'], null>,
>(
  params: Parameters<typeof client.proxy>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.proxy>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.proxy>['post']>[0]
        options: Parameters<ReturnType<typeof client.proxy>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProxyAnyPathKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.proxy>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.proxy>['post']>[0]
        options: Parameters<ReturnType<typeof client.proxy>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.proxy>['post']>[0]
            options: Parameters<ReturnType<typeof client.proxy>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.proxy(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteProxyAnyPathKey() {
  return ['proxy', '/proxy/{anyPath}', 'DELETE'] as const
}

export function useDeleteProxyAnyPath<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.proxy>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.proxy>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.proxy>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.proxy>['delete']>[0]
        options: Parameters<ReturnType<typeof client.proxy>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteProxyAnyPathKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.proxy>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.proxy>['delete']>[0]
        options: Parameters<ReturnType<typeof client.proxy>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.proxy>['delete']>[0]
            options: Parameters<ReturnType<typeof client.proxy>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.proxy(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchProxyAnyPathKey() {
  return ['proxy', '/proxy/{anyPath}', 'PATCH'] as const
}

export function usePatchProxyAnyPath<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.proxy>['patch']>>['error'], null>,
>(
  params: Parameters<typeof client.proxy>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.proxy>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.proxy>['patch']>[0]
        options: Parameters<ReturnType<typeof client.proxy>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchProxyAnyPathKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.proxy>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.proxy>['patch']>[0]
        options: Parameters<ReturnType<typeof client.proxy>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.proxy>['patch']>[0]
            options: Parameters<ReturnType<typeof client.proxy>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.proxy(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostConnectSessionsKey() {
  return ['connect', '/connect/sessions', 'POST'] as const
}

export function usePostConnectSessions<
  TError = Exclude<Awaited<ReturnType<typeof client.connect.sessions.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.connect.sessions.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.connect.sessions.post>[0]
      options?: Parameters<typeof client.connect.sessions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostConnectSessionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.connect.sessions.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.connect.sessions.post>[0]
        options?: Parameters<typeof client.connect.sessions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.connect.sessions.post>[0]
            options?: Parameters<typeof client.connect.sessions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.connect.sessions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostConnectSessionsReconnectKey() {
  return ['connect', '/connect/sessions/reconnect', 'POST'] as const
}

export function usePostConnectSessionsReconnect<
  TError = Exclude<
    Awaited<ReturnType<typeof client.connect.sessions.reconnect.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.connect.sessions.reconnect.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.connect.sessions.reconnect.post>[0]
      options?: Parameters<typeof client.connect.sessions.reconnect.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostConnectSessionsReconnectKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.connect.sessions.reconnect.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.connect.sessions.reconnect.post>[0]
        options?: Parameters<typeof client.connect.sessions.reconnect.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.connect.sessions.reconnect.post>[0]
            options?: Parameters<typeof client.connect.sessions.reconnect.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.connect.sessions.reconnect.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetConnectSessionKey() {
  return ['connect', '/connect/session'] as const
}

export function useGetConnectSession<
  TError = Exclude<Awaited<ReturnType<typeof client.connect.session.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.connect.session.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.connect.session.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetConnectSessionKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.connect.session.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.connect.session.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConnectSession<
  TError = Exclude<Awaited<ReturnType<typeof client.connect.session.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.connect.session.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.connect.session.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetConnectSessionKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.connect.session.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.connect.session.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteConnectSessionKey() {
  return ['connect', '/connect/session', 'DELETE'] as const
}

export function useDeleteConnectSession<
  TError = Exclude<Awaited<ReturnType<typeof client.connect.session.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.connect.session.delete>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.connect.session.delete>[0]
      options?: Parameters<typeof client.connect.session.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteConnectSessionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.connect.session.delete>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.connect.session.delete>[0]
        options?: Parameters<typeof client.connect.session.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.connect.session.delete>[0]
            options?: Parameters<typeof client.connect.session.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.connect.session.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
